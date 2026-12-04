from dataclasses import dataclass
import os
from pathlib import Path

from dotenv import load_dotenv

BACKEND_ROOT = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_ROOT.parent


# @purpose: Immutable configuration container holding runtime secrets, model choices, DB/static paths, and safety limits.
# @inputs_outputs: Stores `gemini_api_key`, `gemini_model`, `gemini_fallback_model`, `allowed_origins`, `database_path`, `frontend_dist_dir`, `max_audio_bytes`, `request_timeout_seconds`, the per-connection voice cap (`voice_rate_limit_max`, `voice_rate_limit_window_seconds`), and the durable-state mirror settings (`state_bucket`, `state_object`, `state_flush_seconds`).
# @why_built_this_way: Using a frozen dataclass instead of scattered `os.getenv` calls gives every route and service one predictable configuration contract that is trivial to override in tests and Docker deployments.
# @failure_modes: If `GEMINI_API_KEY` is blank, `gemini_api_key` defaults to `""` so `/api/health` still boots and `/api/evaluate-speech` returns an actionable 503 error instead of crashing startup.
@dataclass(frozen=True)
class Settings:
    gemini_api_key: str
    gemini_model: str
    allowed_origins: tuple[str, ...]
    database_path: Path = BACKEND_ROOT / "starorbiter.db"
    frontend_dist_dir: Path = PROJECT_ROOT / "frontend" / "dist"
    gemini_fallback_model: str = "gemini-flash-lite-latest"
    max_audio_bytes: int = 5 * 1024 * 1024
    request_timeout_seconds: float = 12.0
    voice_rate_limit_max: int = 20
    voice_rate_limit_window_seconds: float = 60.0
    state_bucket: str = ""
    state_object: str = "starorbiter.db"
    state_flush_seconds: float = 3.0


# @purpose: Loads environment variables from `backend/.env` and constructs a validated `Settings` instance.
# @inputs_outputs: Takes optional `env_path` (defaults to `backend/.env`); returns a `Settings` instance.
# @why_built_this_way: Loading `.env` explicitly from `BACKEND_ROOT` works reliably regardless of which directory `uvicorn` is launched from on Windows, Linux, or inside Docker.
# @failure_modes: Missing `.env` files do not crash; missing values fall back to low-latency `gemini-3.5-flash-lite`, local `starorbiter.db`, and `frontend/dist`.
def load_settings(env_path: Path | None = None) -> Settings:
    target_env = env_path if env_path is not None else BACKEND_ROOT / ".env"
    load_dotenv(dotenv_path=target_env, override=False)

    raw_origins = os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    )
    origins = tuple(item.strip() for item in raw_origins.split(",") if item.strip())

    raw_db_path = os.getenv("DATABASE_PATH", "").strip()
    db_path = Path(raw_db_path) if raw_db_path else BACKEND_ROOT / "starorbiter.db"

    raw_dist_dir = os.getenv("FRONTEND_DIST_DIR", "").strip()
    dist_dir = Path(raw_dist_dir) if raw_dist_dir else PROJECT_ROOT / "frontend" / "dist"

    raw_flush = os.getenv("STATE_FLUSH_SECONDS", "").strip()
    try:
        flush_seconds = max(1.0, float(raw_flush)) if raw_flush else 3.0
    except ValueError:
        flush_seconds = 3.0

    raw_rate_max = os.getenv("VOICE_RATE_LIMIT_MAX", "").strip()
    try:
        rate_limit_max = max(1, int(raw_rate_max)) if raw_rate_max else 20
    except ValueError:
        rate_limit_max = 20

    raw_rate_window = os.getenv("VOICE_RATE_LIMIT_WINDOW_SECONDS", "").strip()
    try:
        rate_limit_window = max(1.0, float(raw_rate_window)) if raw_rate_window else 60.0
    except ValueError:
        rate_limit_window = 60.0

    return Settings(
        gemini_api_key=os.getenv("GEMINI_API_KEY", "").strip(),
        gemini_model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip()
        or "gemini-3.5-flash-lite",
        gemini_fallback_model=os.getenv("GEMINI_FALLBACK_MODEL", "gemini-flash-lite-latest").strip()
        or "gemini-flash-lite-latest",
        allowed_origins=origins or ("http://localhost:5173",),
        database_path=db_path,
        frontend_dist_dir=dist_dir,
        voice_rate_limit_max=rate_limit_max,
        voice_rate_limit_window_seconds=rate_limit_window,
        state_bucket=os.getenv("STATE_BUCKET", "").strip(),
        state_object=os.getenv("STATE_OBJECT", "starorbiter.db").strip() or "starorbiter.db",
        state_flush_seconds=flush_seconds,
    )
