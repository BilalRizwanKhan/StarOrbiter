from __future__ import annotations

import logging
import os
import threading
import time
from dataclasses import dataclass
from pathlib import Path
from typing import TYPE_CHECKING, Any, Callable

if TYPE_CHECKING:  # pragma: no cover - typing only
    from app.config import Settings

logger = logging.getLogger(__name__)

DEFAULT_STATE_OBJECT = "starorbiter.db"
DEFAULT_FLUSH_SECONDS = 3.0


# @purpose: Holds the Cloud Storage coordinates used to mirror the SQLite state file.
# @inputs_outputs: Carries `bucket`, `object_name`, and `flush_seconds`.
# @why_built_this_way: Keeping the target in one frozen value object lets `StateMirror` stay free of environment lookups and makes the mirror trivially testable with a fake bucket.
# @failure_modes: Blank or malformed values are rejected by `build_state_mirror` before a mirror is ever constructed.
@dataclass(frozen=True)
class StateStoreConfig:
    bucket: str
    object_name: str = DEFAULT_STATE_OBJECT
    flush_seconds: float = DEFAULT_FLUSH_SECONDS


# @purpose: Creates the default Cloud Storage bucket handle using ambient Google Cloud credentials.
# @inputs_outputs: Takes `config` (`StateStoreConfig`); returns a `google.cloud.storage.Bucket`.
# @why_built_this_way: Importing the SDK lazily keeps local development, pytest, and Docker image checks working even when `google-cloud-storage` is absent, since the mirror is only built when `STATE_BUCKET` is set.
# @failure_modes: Raises ImportError (surfaced by `StateMirror` as a logged warning) if the SDK is not installed on a host that sets `STATE_BUCKET`.
def _default_bucket(config: StateStoreConfig) -> Any:
    from google.cloud import storage

    return storage.Client().bucket(config.bucket)


# @purpose: Mirrors the SQLite state file to a Cloud Storage object so data survives container restarts.
# @inputs_outputs: `restore()` returns `bool` after downloading newer remote state; `request_save()`/`flush()` return `None`/`bool` after uploading; `start()`/`stop()` manage the background flusher.
# @why_built_this_way: Cloud Run's container filesystem is an in-memory overlay that is discarded when an instance stops, and Cloud Storage FUSE (the tempting "mount a bucket" fix) explicitly provides no file locking, so SQLite on a mounted bucket can silently lose writes. Instead SQLite keeps writing to a fast local path and only the finished file is copied to object storage — the same shape as a snapshot-style Litestream setup, and the reason this app must run with a single writer (`--max-instances=1`).
# @failure_modes: Every Cloud Storage call is wrapped: a restore or upload failure is logged and swallowed so a network hiccup can never take the game down. At most `flush_seconds` of writes can be lost in a hard crash; a graceful shutdown flushes in full. WAL mode is deliberately NOT enabled anywhere, because only the single `.db` file is mirrored.
class StateMirror:
    def __init__(
        self,
        config: StateStoreConfig,
        db_path: Path,
        *,
        bucket: Any | None = None,
        clock: Callable[[], float] = time.monotonic,
    ) -> None:
        self._config = config
        self._db_path = Path(db_path)
        self._bucket = bucket
        self._clock = clock
        self._lock = threading.Lock()
        self._last_upload = 0.0
        self._dirty = threading.Event()
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    # @purpose: Exposes the Cloud Storage object URI for health output and logs.
    # @inputs_outputs: Takes no inputs; returns `gs://bucket/object`.
    # @why_built_this_way: Surfacing the exact object makes deployment misconfiguration obvious during a live demo.
    # @failure_modes: Never throws.
    @property
    def location(self) -> str:
        return f"gs://{self._config.bucket}/{self._config.object_name}"

    def _get_bucket(self) -> Any:
        if self._bucket is None:
            self._bucket = _default_bucket(self._config)
        return self._bucket

    # @purpose: Downloads persisted state from Cloud Storage when it is missing locally or newer than the local file.
    # @inputs_outputs: Takes no inputs; returns `True` if a download replaced the local database.
    # @why_built_this_way: A fresh Cloud Run instance starts with an empty writable layer, so restoring before `init_db` is what keeps `learner_memory` and the daily leaderboard continuous across cold starts. Comparing timestamps prevents an old instance's last flush from clobbering fresher local state.
    # @failure_modes: Returns `False` and logs a warning on any network, auth, or parse failure, leaving local state untouched.
    def restore(self) -> bool:
        try:
            blob = self._get_bucket().blob(self._config.object_name)
            if not blob.exists():
                return False

            blob.reload()
            remote_updated = getattr(blob, "updated", None)
            if self._db_path.exists() and remote_updated is not None:
                remote_epoch = remote_updated.timestamp()
                if self._db_path.stat().st_mtime >= remote_epoch:
                    return False

            self._db_path.parent.mkdir(parents=True, exist_ok=True)
            temp_path = self._db_path.with_name(self._db_path.name + ".restore")
            blob.download_to_filename(str(temp_path))
            os.replace(temp_path, self._db_path)
            logger.info("Restored SQLite state from %s", self.location)
            return True
        except Exception as exc:  # noqa: BLE001 - never fail boot on a mirror error
            logger.warning("Could not restore state from %s: %s", self.location, exc)
            return False

    # @purpose: Uploads the current SQLite file to Cloud Storage, replacing the mirrored object.
    # @inputs_outputs: Takes no inputs; returns `True` when the upload succeeded.
    # @why_built_this_way: Uploading the whole file (rather than patching objects) is the only option Cloud Storage supports — it explicitly does not implement file patching — and matches the size of this dataset (a few hundred KB).
    # @failure_modes: Returns `False` and logs a warning if the local file is missing or the upload fails, leaving `_dirty` set so the flusher retries.
    def persist(self) -> bool:
        if not self._db_path.is_file():
            return False
        try:
            blob = self._get_bucket().blob(self._config.object_name)
            blob.upload_from_filename(str(self._db_path))
            self._last_upload = self._clock()
            logger.info("Persisted SQLite state to %s", self.location)
            return True
        except Exception as exc:  # noqa: BLE001 - never fail a request on a mirror error
            logger.warning("Could not persist state to %s: %s", self.location, exc)
            return False

    # @purpose: Marks state dirty and uploads immediately when the throttle window has elapsed.
    # @inputs_outputs: Takes no inputs; returns `None`.
    # @why_built_this_way: Called after every mutating API request, so throttling to one upload per `flush_seconds` keeps a 25-second game loop from paying an upload round trip on every answer while still bounding data loss.
    # @failure_modes: Concurrent callers either upload once or leave the dirty flag for the background flusher.
    def request_save(self) -> None:
        self._dirty.set()
        with self._lock:
            if self._clock() - self._last_upload < self._config.flush_seconds:
                return
        if self.persist():
            self._dirty.clear()

    # @purpose: Forces an immediate upload regardless of the throttle window.
    # @inputs_outputs: Takes no inputs; returns `True` when the upload succeeded.
    # @why_built_this_way: Shutdown must not wait for the throttle, otherwise the last few answers of a 10-question run (and the learner-memory update they produced) are exactly what gets lost.
    # @failure_modes: Returns `False` on upload failure; callers treat that as best-effort during shutdown.
    def flush(self) -> bool:
        uploaded = self.persist()
        if uploaded:
            self._dirty.clear()
        return uploaded

    # @purpose: Starts the daemon thread that retries pending uploads.
    # @inputs_outputs: Takes no inputs; returns `None`.
    # @why_built_this_way: Traffic can stop right after a write (the last question of a run); a timer-driven flush means the mirrored copy still catches up without waiting for another request or a clean shutdown.
    # @failure_modes: Idempotent — calling twice does not start a second thread.
    def start(self) -> None:
        if self._thread is not None:
            return
        self._thread = threading.Thread(
            target=self._flush_loop,
            name="starorbiter-state-flush",
            daemon=True,
        )
        self._thread.start()

    def _flush_loop(self) -> None:
        interval = max(1.0, self._config.flush_seconds)
        while not self._stop.wait(interval):
            if self._dirty.is_set() and self.persist():
                self._dirty.clear()

    # @purpose: Stops the background flusher and clears the stop flag.
    # @inputs_outputs: Takes no inputs; returns `None`.
    # @why_built_this_way: Uvicorn receives SIGTERM on Cloud Run scale-in and runs FastAPI shutdown handlers, which is the documented moment to flush local data to durable storage.
    # @failure_modes: Bounded `join` (5s) so a stuck thread cannot hang process shutdown.
    def stop(self) -> None:
        self._stop.set()
        thread = self._thread
        if thread is not None:
            thread.join(timeout=5.0)
        self._thread = None
        self._stop.clear()


# @purpose: Builds a `StateMirror` only when the deployment opts in with `STATE_BUCKET`.
# @inputs_outputs: Takes `settings` (`Settings`); returns `StateMirror | None`.
# @why_built_this_way: Local development and Render (which mounts a real persistent disk at `/data`) need no mirroring and no Google Cloud credentials, so absence of `STATE_BUCKET` must stay a first-class, zero-cost configuration.
# @failure_modes: Returns `None` for a blank bucket rather than guessing a bucket name.
def build_state_mirror(settings: "Settings") -> StateMirror | None:
    bucket = (getattr(settings, "state_bucket", "") or "").strip()
    if not bucket:
        return None

    raw_object = (getattr(settings, "state_object", "") or "").strip().lstrip("/")
    object_name = raw_object or DEFAULT_STATE_OBJECT

    raw_flush = getattr(settings, "state_flush_seconds", DEFAULT_FLUSH_SECONDS)
    try:
        flush_seconds = max(1.0, float(raw_flush))
    except (TypeError, ValueError):
        flush_seconds = DEFAULT_FLUSH_SECONDS

    config = StateStoreConfig(
        bucket=bucket,
        object_name=object_name,
        flush_seconds=flush_seconds,
    )
    logger.info(
        "State mirroring enabled: %s -> gs://%s/%s (flush %.1fs)",
        settings.database_path,
        config.bucket,
        config.object_name,
        config.flush_seconds,
    )
    return StateMirror(config, settings.database_path)


# @purpose: Reports whether mirroring is configured in the current process environment.
# @inputs_outputs: Takes no inputs; returns `bool`.
# @why_built_this_way: Gives `/api/health` and deploy scripts a cheap way to confirm the durability wiring without exposing bucket contents.
# @failure_modes: Read-only environment check.
def state_mirroring_enabled() -> bool:
    return bool((os.getenv("STATE_BUCKET") or "").strip())
