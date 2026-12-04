from collections import deque
from threading import Lock
import time


# @purpose: Bounds how many requests one key (here: one client connection) may make inside a rolling time window.
# @inputs_outputs: Constructed with `max_requests`, `window_seconds`, and an optional `max_tracked_keys`; `hit(key)` returns `None` when the call is allowed, or the number of seconds the caller should wait before retrying.
# @why_built_this_way: Every voice submission costs a paid Gemini call, so a single scripted client could otherwise burn a project's quota and budget in seconds. A sliding window (rather than a fixed bucket) is fair to real players, because it never allows a burst at a window boundary, and keeping it in-process avoids adding Redis or a hosted limiter to a single-instance deployment.
# @failure_modes: State lives in memory, so it resets when the process restarts and is per-instance — with `--max-instances=1` on Cloud Run that is the whole deployment. Expired keys are pruned so the table cannot grow without bound.
class SlidingWindowRateLimiter:
    def __init__(
        self,
        max_requests: int,
        window_seconds: float,
        max_tracked_keys: int = 4096,
    ) -> None:
        self._max_requests = max(1, int(max_requests))
        self._window_seconds = max(1.0, float(window_seconds))
        self._max_tracked_keys = max(64, int(max_tracked_keys))
        self._hits: dict[str, deque[float]] = {}
        self._lock = Lock()

    @property
    def max_requests(self) -> int:
        return self._max_requests

    @property
    def window_seconds(self) -> float:
        return self._window_seconds

    # @purpose: Records one attempt for `key` and reports whether it fits inside the allowance.
    # @inputs_outputs: Takes `key` (str); returns `None` if allowed, else `retry_after_seconds` (float).
    # @why_built_this_way: Pruning before counting means a key that went quiet is automatically forgiven, so honest players never carry a stale penalty into their next round.
    # @failure_modes: Never raises for blank or oversized keys; a missing client address simply shares one bucket under the caller-supplied fallback key.
    def hit(self, key: str) -> float | None:
        now = time.monotonic()
        cutoff = now - self._window_seconds
        safe_key = key or "unknown"

        with self._lock:
            bucket = self._hits.get(safe_key)
            if bucket is None:
                bucket = deque()
                self._hits[safe_key] = bucket

            while bucket and bucket[0] <= cutoff:
                bucket.popleft()

            if len(bucket) >= self._max_requests:
                return max(0.0, bucket[0] + self._window_seconds - now)

            bucket.append(now)
            if len(self._hits) > self._max_tracked_keys:
                self._prune_stale_keys(cutoff)
            return None

    # @purpose: Clears all counters, mainly for tests that reuse one limiter across cases.
    # @inputs_outputs: Takes no arguments; returns `None`.
    # @why_built_this_way: A shared limiter attached to `app.state` should not leak state between assertions.
    # @failure_modes: Read-only call under the lock; cannot fail.
    def reset(self) -> None:
        with self._lock:
            self._hits.clear()

    # @purpose: Drops keys whose entire window has expired once the tracking table grows too large.
    # @inputs_outputs: Takes `cutoff` (monotonic seconds); mutates `_hits` in place.
    # @why_built_this_way: Without pruning, a rotating-IP flood would itself become a memory leak in a long-lived container.
    # @failure_modes: If nothing is stale it does nothing, so the table is allowed to exceed the cap briefly rather than evicting live counters.
    def _prune_stale_keys(self, cutoff: float) -> None:
        stale = [key for key, bucket in self._hits.items() if not bucket or bucket[-1] <= cutoff]
        for key in stale:
            self._hits.pop(key, None)
