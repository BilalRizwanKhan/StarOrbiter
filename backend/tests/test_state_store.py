from datetime import datetime, timedelta, timezone
from pathlib import Path

from app.config import Settings
from app.db.state_store import (
    StateMirror,
    StateStoreConfig,
    build_state_mirror,
)


# @purpose: Minimal in-memory stand-in for a `google.cloud.storage.Bucket`.
# @inputs_outputs: `blob(name)` returns a `FakeBlob` sharing this bucket's `objects` dict.
# @why_built_this_way: Lets restore/persist logic be tested deterministically with zero network, credentials, or SDK installation.
# @failure_modes: Raises KeyError when a test inspects an object that was never uploaded.
class FakeBucket:
    def __init__(self) -> None:
        self.objects: dict[str, dict] = {}

    def blob(self, name: str) -> "FakeBlob":
        return FakeBlob(self, name)


class FakeBlob:
    def __init__(self, bucket: FakeBucket, name: str) -> None:
        self._bucket = bucket
        self.name = name
        self.updated: datetime | None = None

    def exists(self) -> bool:
        return self.name in self._bucket.objects

    def reload(self) -> None:
        self.updated = self._bucket.objects[self.name]["updated"]

    def download_to_filename(self, path: str) -> None:
        Path(path).write_bytes(self._bucket.objects[self.name]["data"])

    def upload_from_filename(self, path: str) -> None:
        self._bucket.objects[self.name] = {
            "data": Path(path).read_bytes(),
            "updated": datetime.now(timezone.utc),
        }


def _settings(tmp_path: Path, **overrides) -> Settings:
    return Settings(
        gemini_api_key="test-key",
        gemini_model="gemini-3.5-flash-lite",
        allowed_origins=("http://localhost:5173",),
        database_path=tmp_path / "test.db",
        **overrides,
    )


# @purpose: Verifies no mirror is built unless the deployment opts in.
# @inputs_outputs: Asserts `build_state_mirror` returns `None` for a blank bucket and a configured mirror otherwise.
# @why_built_this_way: Local dev and Render (persistent disk) must never require Google Cloud credentials.
# @failure_modes: Fails if mirroring silently activates without `STATE_BUCKET`.
def test_state_mirror_requires_bucket(tmp_path: Path) -> None:
    assert build_state_mirror(_settings(tmp_path)) is None

    configured = build_state_mirror(_settings(tmp_path, state_bucket="starorbiter-state"))
    assert configured is not None
    assert configured.location == "gs://starorbiter-state/starorbiter.db"


# @purpose: Verifies a fresh instance restores persisted state from the bucket.
# @inputs_outputs: Seeds a fake object, calls `restore()`, asserts `True` and matching file bytes.
# @why_built_this_way: This is the exact cold-start path that previously wiped `learner_memory` and the daily leaderboard.
# @failure_modes: Fails if restore skips the download or writes different bytes.
def test_restore_downloads_when_local_database_is_missing(tmp_path: Path) -> None:
    db_path = tmp_path / "test.db"
    bucket = FakeBucket()
    bucket.objects["starorbiter.db"] = {
        "data": b"restored-state",
        "updated": datetime.now(timezone.utc),
    }

    mirror = StateMirror(
        StateStoreConfig(bucket="b", object_name="starorbiter.db"),
        db_path,
        bucket=bucket,
    )

    assert mirror.restore() is True
    assert db_path.read_bytes() == b"restored-state"


# @purpose: Verifies restore does not overwrite fresher local state with a stale object.
# @inputs_outputs: Writes a local file, seeds an older remote object, asserts `False` and unchanged bytes.
# @why_built_this_way: Prevents an out-of-date instance from resurrecting an old leaderboard over newer local writes.
# @failure_modes: Fails if the timestamp guard is bypassed.
def test_restore_keeps_newer_local_state(tmp_path: Path) -> None:
    db_path = tmp_path / "test.db"
    db_path.write_bytes(b"local-newer")

    bucket = FakeBucket()
    bucket.objects["starorbiter.db"] = {
        "data": b"remote-older",
        "updated": datetime.now(timezone.utc) - timedelta(hours=1),
    }

    mirror = StateMirror(
        StateStoreConfig(bucket="b", object_name="starorbiter.db"),
        db_path,
        bucket=bucket,
    )

    assert mirror.restore() is False
    assert db_path.read_bytes() == b"local-newer"


# @purpose: Verifies a mutating request uploads state once and throttles repeats.
# @inputs_outputs: Writes a file, calls `request_save()` twice with a controllable clock, asserts one upload and the uploaded bytes.
# @why_built_this_way: A 10-question run produces ten writes in ~4 minutes; each must not pay a blocking upload while still landing in storage.
# @failure_modes: Fails if the throttle uploads every call or never uploads at all.
def test_request_save_uploads_then_throttles(tmp_path: Path) -> None:
    db_path = tmp_path / "test.db"
    db_path.write_bytes(b"round-1")

    bucket = FakeBucket()
    ticks = {"now": 100.0}
    mirror = StateMirror(
        StateStoreConfig(bucket="b", object_name="starorbiter.db", flush_seconds=3.0),
        db_path,
        bucket=bucket,
        clock=lambda: ticks["now"],
    )

    mirror.request_save()
    assert bucket.objects["starorbiter.db"]["data"] == b"round-1"

    db_path.write_bytes(b"round-2")
    mirror.request_save()
    assert bucket.objects["starorbiter.db"]["data"] == b"round-1"

    ticks["now"] += 5.0
    mirror.request_save()
    assert bucket.objects["starorbiter.db"]["data"] == b"round-2"


# @purpose: Verifies `flush()` uploads immediately even inside the throttle window.
# @inputs_outputs: Uploads once, changes the file, flushes at the same clock value, asserts the new bytes landed.
# @why_built_this_way: Shutdown must capture the final answer and the learner-memory update it produced.
# @failure_modes: Fails if shutdown would lose the last write.
def test_flush_ignores_throttle(tmp_path: Path) -> None:
    db_path = tmp_path / "test.db"
    db_path.write_bytes(b"before")

    bucket = FakeBucket()
    mirror = StateMirror(
        StateStoreConfig(bucket="b", object_name="starorbiter.db", flush_seconds=60.0),
        db_path,
        bucket=bucket,
        clock=lambda: 100.0,
    )

    assert mirror.flush() is True
    db_path.write_bytes(b"after")
    assert mirror.flush() is True
    assert bucket.objects["starorbiter.db"]["data"] == b"after"


# @purpose: Verifies a Cloud Storage failure never breaks a request or boot.
# @inputs_outputs: Injects a bucket whose calls raise, asserts `restore()`/`persist()` return `False`.
# @why_built_this_way: A permissions or network error during a live demo must degrade to local-only play, not a 500.
# @failure_modes: Fails if mirror errors propagate.
def test_storage_errors_are_swallowed(tmp_path: Path) -> None:
    class ExplodingBlob:
        def exists(self) -> bool:
            raise RuntimeError("403 forbidden")

        def upload_from_filename(self, path: str) -> None:
            raise RuntimeError("403 forbidden")

    class ExplodingBucket:
        def blob(self, name: str) -> ExplodingBlob:
            return ExplodingBlob()

    db_path = tmp_path / "test.db"
    db_path.write_bytes(b"data")

    mirror = StateMirror(
        StateStoreConfig(bucket="b", object_name="starorbiter.db"),
        db_path,
        bucket=ExplodingBucket(),
    )

    assert mirror.restore() is False
    assert mirror.persist() is False
