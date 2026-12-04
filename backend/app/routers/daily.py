from fastapi import APIRouter, Depends, Query, Request

from app.config import Settings
from app.models.schemas import (
    DailyChallengeResponse,
    DailyLeaderboardResponse,
    RoundTimeoutRequest,
    RoundTimeoutResponse,
)
from app.services.daily_service import (
    get_daily_leaderboard,
    get_or_create_daily_challenge,
    get_today_date_str,
    record_daily_question_attempt,
)
from app.services.rarity_engine import record_timeout_progress

router = APIRouter(prefix="/api", tags=["daily"])


# @purpose: Dependency provider retrieving the shared `Settings` instance attached to `app.state`.
# @inputs_outputs: Takes FastAPI `Request`; returns `Settings`.
# @why_built_this_way: Reading settings from `app.state` keeps database paths isolated per app instance in unit tests and production.
# @failure_modes: Raises `RuntimeError` only if invoked outside a `create_app()` FastAPI instance.
def get_settings(request: Request) -> Settings:
    return request.app.state.settings


# @purpose: Returns an adaptive + personalized 10-question Daily Challenge set for `(date, player_id, run_seed, track)`.
# @inputs_outputs: Takes optional query params `date`, `player_id`, `run_seed`, and `track`; returns `DailyChallengeResponse`.
# @why_built_this_way: Combining `track` (`classic`, `pk_career`, `pk_heritage`) with Coach Agent memory (`adaptive_focus_categories`) lets players practise the local career or heritage track while targeting weak categories.
# @failure_modes: Invalid `date` or `track` values safely fall back to today's UTC date and `'classic'`.
@router.get("/daily", response_model=DailyChallengeResponse)
def read_daily_challenge(
    date: str | None = Query(default=None, description="Optional YYYY-MM-DD date override"),
    player_id: str = Query(default="default-player"),
    run_seed: str = Query(default="default"),
    track: str = Query(default="classic"),
    settings: Settings = Depends(get_settings),
) -> DailyChallengeResponse:
    return get_or_create_daily_challenge(
        db_path=settings.database_path,
        challenge_date=date,
        player_id=player_id,
        run_seed=run_seed,
        track=track,
    )


# @purpose: Returns the cumulative Total-XP Daily Ranking Leaderboard for today (or a requested `YYYY-MM-DD` date).
# @inputs_outputs: Takes optional query params `date`, `player_id`, and `limit`; returns `DailyLeaderboardResponse`.
# @why_built_this_way: Separating leaderboard reads into a lightweight GET endpoint lets the right-hand leaderboard panel refresh smoothly after every round.
# @failure_modes: Clamps `limit` to `[1, 50]` and returns `player_rank: null` before the player earns positive XP today.
@router.get("/leaderboard", response_model=DailyLeaderboardResponse)
def read_daily_leaderboard(
    date: str | None = Query(default=None),
    player_id: str | None = Query(default=None),
    limit: int = Query(default=10, ge=1, le=50),
    settings: Settings = Depends(get_settings),
) -> DailyLeaderboardResponse:
    return get_daily_leaderboard(
        db_path=settings.database_path,
        challenge_date=date,
        player_id=player_id,
        limit=limit,
    )


# @purpose: Records a 25-second timer expiration (`0 XP` for the question and active streak reset to `0`).
# @inputs_outputs: Takes JSON `RoundTimeoutRequest`; returns `RoundTimeoutResponse`.
# @why_built_this_way: Persisting timeouts server-side keeps streaks honest under the 25-second clock while logging the question slot in `daily_question_attempts`.
# @failure_modes: Never subtracts already-earned XP or overwrites a previously positive score on that question slot.
@router.post("/daily/timeout", response_model=RoundTimeoutResponse)
def report_round_timeout(
    body: RoundTimeoutRequest,
    settings: Settings = Depends(get_settings),
) -> RoundTimeoutResponse:
    prog = record_timeout_progress(settings.database_path, body.player_id)
    daily_rank: int | None = None

    if body.is_daily:
        active_date = (body.challenge_date or "").strip() or get_today_date_str()
        daily_rank, _ = record_daily_question_attempt(
            db_path=settings.database_path,
            challenge_date=active_date,
            question_index=body.question_index,
            player_id=body.player_id,
            display_name=body.display_name,
            target_language="—",
            normalized_word="—",
            rarity_score=0,
            rarity_tier="None",
            xp_earned=0,
        )

    return RoundTimeoutResponse(
        xp=prog.xp,
        streak=prog.streak,
        best_streak=prog.best_streak,
        rounds_played=prog.rounds_played,
        daily_rank=daily_rank,
    )
