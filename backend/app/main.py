from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.config import Settings, load_settings
from app.db.database import init_db
from app.db.seed import seed_database_if_empty
from app.db.state_store import build_state_mirror
from app.models.schemas import HealthResponse
from app.routers.daily import router as daily_router
from app.routers.speech import router as speech_router
from app.services.rate_limiter import SlidingWindowRateLimiter


# @purpose: Mounts the compiled Vite `frontend/dist` bundle onto FastAPI for single-origin production serving.
# @inputs_outputs: Takes `fastapi_app` (`FastAPI`) and `dist_dir` (`Path`); returns `True` if mounted, `False` if `index.html` is absent.
# @why_built_this_way: Serving the built React bundle from the same HTTPS origin as `/api/*` eliminates CORS configuration drift in production and simplifies hosting to a single service with persistent SQLite.
# @failure_modes: Skips mounting cleanly during Vite dev mode or backend-only tests when `dist/index.html` does not exist, and explicitly raises HTTP 404 for unknown `/api/*` paths so API misses never return HTML.
def mount_frontend_bundle(fastapi_app: FastAPI, dist_dir: Path) -> bool:
    index_file = dist_dir / "index.html"
    if not dist_dir.is_dir() or not index_file.is_file():
        return False

    assets_dir = dist_dir / "assets"
    if assets_dir.is_dir():
        fastapi_app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="frontend-assets")

    # @purpose: Serves static files from `dist/` or falls back to `index.html` for client-side routes.
    # @inputs_outputs: Takes URL path `full_path` (str); returns `FileResponse` or raises HTTP 404 for `/api/*`.
    # @why_built_this_way: Registering this catch-all AFTER `/api/health` and `include_router(speech_router)` ensures `/api/*` routes always match first while browser refreshes resolve cleanly to `index.html`.
    # @failure_modes: Blocks path traversal by resolving relative paths strictly inside `dist_dir` and rejects unknown `api/...` paths with 404 JSON.
    @fastapi_app.get("/{full_path:path}", include_in_schema=False)
    def serve_spa(full_path: str) -> FileResponse:
        if full_path == "api" or full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="API endpoint not found.")

        resolved_dist = dist_dir.resolve()
        if full_path:
            candidate = (resolved_dist / full_path).resolve()
            if candidate.is_file() and resolved_dist in candidate.parents:
                return FileResponse(str(candidate))
        return FileResponse(str(index_file))

    return True


# @purpose: Creates and configures the FastAPI application with SQLite initialization, seeding, CORS, health checks, API routes, and optional production UI serving.
# @inputs_outputs: Takes optional `settings` (defaults to `load_settings()`); restores mirrored state when configured and returns a configured `FastAPI` instance.
# @why_built_this_way: Running `init_db`, `seed_database_if_empty`, and `mount_frontend_bundle` inside `create_app` ensures local dev, automated tests, and single-container production boots behave consistently.
# @failure_modes: Always binds `/api/health` and `/api/*` BEFORE the SPA catch-all so health probes and API endpoints are never shadowed when `frontend/dist` is present.
def create_app(settings: Settings | None = None) -> FastAPI:
    active_settings = settings if settings is not None else load_settings()

    # Restore the mirrored SQLite file BEFORE opening it, so a fresh container
    # starts from the persisted leaderboard and learner_memory instead of an empty DB.
    state_mirror = build_state_mirror(active_settings)
    if state_mirror is not None:
        state_mirror.restore()

    init_db(active_settings.database_path)
    seed_database_if_empty(active_settings.database_path)

    # @purpose: Starts the background state flusher on boot and flushes the SQLite mirror on shutdown.
    # @inputs_outputs: Async context manager wrapping the app lifespan; yields once, then flushes.
    # @why_built_this_way: Cloud Run sends SIGTERM on scale-in and the container filesystem is then discarded, so the shutdown hook is the guaranteed last chance to copy the final answer and its learner-memory update to Cloud Storage.
    # @failure_modes: Mirror errors are swallowed inside `StateMirror`, so a storage outage never blocks startup or shutdown.
    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        if state_mirror is not None:
            state_mirror.start()
        try:
            yield
        finally:
            if state_mirror is not None:
                state_mirror.stop()
                state_mirror.flush()

    fastapi_app = FastAPI(
        title="StarOrbiter Speech Evaluation API",
        version="0.5.0",
        lifespan=lifespan,
    )
    fastapi_app.state.settings = active_settings
    fastapi_app.state.frontend_served = False
    # One limiter per app instance so tests can override it and every request
    # on this host shares the same per-connection voice allowance.
    fastapi_app.state.voice_rate_limiter = SlidingWindowRateLimiter(
        max_requests=active_settings.voice_rate_limit_max,
        window_seconds=active_settings.voice_rate_limit_window_seconds,
    )

    fastapi_app.add_middleware(
        CORSMiddleware,
        allow_origins=list(active_settings.allowed_origins),
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # @purpose: Mirrors the SQLite state file to Cloud Storage after every mutating API request.
    # @inputs_outputs: Takes incoming `request` and `call_next`; returns the downstream response unchanged.
    # @why_built_this_way: One choke point covers every write path (evaluate-speech, timeout, reset) so a future endpoint cannot silently forget to persist; throttling lives inside `StateMirror` so the 25-second game loop stays responsive.
    # @failure_modes: Upload failures are logged and swallowed by `StateMirror`, so gameplay degrades to local-only instead of returning an error.
    @fastapi_app.middleware("http")
    async def mirror_state_after_mutation(request: Request, call_next):
        response = await call_next(request)
        if state_mirror is not None and request.method in {"POST", "PUT", "PATCH", "DELETE"}:
            state_mirror.request_save()
        return response

    # @purpose: Reports backend liveness, Gemini key configuration, and production frontend serving state.
    # @inputs_outputs: Takes no inputs; returns `HealthResponse` JSON.
    # @why_built_this_way: Allows developers and cloud health checks to verify readiness without consuming Gemini quota or exposing secrets.
    # @failure_modes: Read-only check; cannot fail unless the FastAPI process itself is unreachable.
    @fastapi_app.get("/api/health", response_model=HealthResponse, tags=["health"])
    def health_check() -> HealthResponse:
        return HealthResponse(
            status="ok",
            gemini_configured=bool(active_settings.gemini_api_key),
            model=active_settings.gemini_model,
            frontend_served=bool(fastapi_app.state.frontend_served),
            state_mirroring=state_mirror is not None,
        )

    fastapi_app.include_router(speech_router)
    fastapi_app.include_router(daily_router)
    fastapi_app.state.frontend_served = mount_frontend_bundle(
        fastapi_app, active_settings.frontend_dist_dir
    )

    return fastapi_app


app = create_app()
