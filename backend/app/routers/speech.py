from typing import Literal
from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, Request, UploadFile, status

from app.config import Settings
from app.models.schemas import EvaluateSpeechResponse, PlayerProgressResponse
from app.services.agent_tools import (
    update_learner_memory_tool,
    verify_dictionary_headword_tool,
)
from app.services.daily_service import get_today_date_str, record_daily_question_attempt
from app.services.gemini_evaluator import GeminiEvaluationError, evaluate_with_gemini
from app.services.normalizer import is_likely_abbreviation, normalize_language_key, normalize_word
from app.services.rate_limiter import SlidingWindowRateLimiter
from app.services.rarity_engine import (
    get_player_progress,
    reset_player_progress,
    score_and_persist_round,
)

router = APIRouter(prefix="/api", tags=["speech"])


# @purpose: Dependency provider retrieving the shared `Settings` instance attached to `app.state`.
# @inputs_outputs: Takes FastAPI `Request`; returns `Settings`.
# @why_built_this_way: Reading settings from `app.state` lets tests override configuration cleanly with `app.dependency_overrides` without mutating process-wide environment variables.
# @failure_modes: Raises `RuntimeError` if called outside an initialized `create_app()` FastAPI instance.
def get_settings(request: Request) -> Settings:
    return request.app.state.settings


# @purpose: Dependency provider returning the app-wide per-connection voice limiter.
# @inputs_outputs: Takes FastAPI `Request`; returns `SlidingWindowRateLimiter`.
# @why_built_this_way: Keeping the limiter on `app.state` (instead of a module global) lets tests swap in a permissive limiter and gives every request on this instance the same counters.
# @failure_modes: Raises `AttributeError` only if called outside an app built by `create_app()`.
def get_voice_rate_limiter(request: Request) -> SlidingWindowRateLimiter:
    return request.app.state.voice_rate_limiter


# @purpose: Resolves the caller's address for rate-limit accounting behind a reverse proxy.
# @inputs_outputs: Takes FastAPI `Request`; returns an IP string (or `"unknown"`).
# @why_built_this_way: Cloud Run terminates TLS in front of the container, so `request.client.host` is the proxy. The last `X-Forwarded-For` entry is the one the trusted proxy appended; taking the last (not the first, which the client can forge) keeps a spoofed header from resetting the bucket.
# @failure_modes: Falls back to the socket address when the header is absent, and to `"unknown"` if the ASGI server reports no client.
def client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        hops = [hop.strip() for hop in forwarded.split(",") if hop.strip()]
        if hops:
            return hops[-1]
    return request.client.host if request.client else "unknown"


# @purpose: Orchestrates the 3-Tool Multimodal Voice Referee & Coach Agent (`Gemini Audio/Text` + `Dictionary Tool` + `Model-Judged Rarity Scorer` + `Learner Memory Tool`).
# @inputs_outputs: Expects multipart form fields (`target_language`, `prompt_id`, `prompt_text`, `input_mode`, optional `category`, `player_id`, `display_name`, `is_daily`, `challenge_date`, `question_index`, `text_answer`, `audio_file`); returns `EvaluateSpeechResponse` including `agent_trace`.
# @why_built_this_way: Exposing each tool's execution step in `agent_trace` proves real agentic work (live dictionary lookup, rarity scoring, adaptive curriculum memory) without sacrificing sub-2s voice responsiveness. The rarity step is labelled as a model estimate because no search API is invoked.
# @failure_modes: Returns HTTP 400 for empty audio/text, HTTP 413 for audio exceeding 5 MB, HTTP 429 when one connection exceeds its voice allowance, HTTP 503 if `GEMINI_API_KEY` is missing, and HTTP 502 if Gemini fails.
@router.post("/evaluate-speech", response_model=EvaluateSpeechResponse)
async def evaluate_speech(
    request: Request,
    target_language: str = Form(...),
    prompt_id: str = Form(...),
    prompt_text: str = Form(...),
    input_mode: Literal["voice", "text"] = Form(...),
    category: str = Form(default="General"),
    player_id: str = Form(default="default-player"),
    display_name: str = Form(default="Explorer"),
    is_daily: bool = Form(default=False),
    challenge_date: str | None = Form(default=None),
    question_index: int = Form(default=0),
    text_answer: str | None = Form(default=None),
    audio_file: UploadFile | None = File(default=None),
    settings: Settings = Depends(get_settings),
    rate_limiter: SlidingWindowRateLimiter = Depends(get_voice_rate_limiter),
) -> EvaluateSpeechResponse:
    if not settings.gemini_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Backend GEMINI_API_KEY is not set. Add it to backend/.env and restart uvicorn.",
        )

    canonical_lang = normalize_language_key(target_language)
    audio_bytes: bytes | None = None
    audio_mime_type: str | None = None
    cleaned_text: str | None = None

    if input_mode == "voice":
        # Every voice answer costs one billed Gemini call, so cap how many a
        # single connection may send inside the configured window.
        retry_after = rate_limiter.hit(client_ip(request))
        if retry_after is not None:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many voice answers from this connection. Wait a moment and try again.",
                headers={"Retry-After": str(int(retry_after) + 1)},
            )
        if audio_file is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="audio_file is required when input_mode is 'voice'.",
            )
        audio_bytes = await audio_file.read()
        if not audio_bytes:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded audio file was empty.",
            )
        if len(audio_bytes) > settings.max_audio_bytes:
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail="Audio clip exceeds the 5 MB limit. Keep answers under 15 seconds.",
            )
        audio_mime_type = audio_file.content_type
    else:
        cleaned_text = (text_answer or "").strip()
        if not cleaned_text:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="text_answer is required when input_mode is 'text'.",
            )

    try:
        evaluation = evaluate_with_gemini(
            settings=settings,
            target_language=canonical_lang,
            prompt_text=prompt_text,
            input_mode=input_mode,
            audio_bytes=audio_bytes,
            audio_mime_type=audio_mime_type,
            text_answer=cleaned_text,
        )
    except GeminiEvaluationError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(exc),
        ) from exc

    abbrev_flag = bool(
        evaluation.is_abbreviation
        or is_likely_abbreviation(cleaned_text or evaluation.transcript, evaluation.normalized_word)
    )
    dict_flag = bool(evaluation.is_dictionary_word) and not abbrev_flag
    final_is_valid = bool(evaluation.is_valid and dict_flag)

    canonical_word = (
        normalize_word(evaluation.normalized_word, canonical_lang)
        if final_is_valid
        else ""
    )

    # Agent Tool 1: External Dictionary API + SQLite Cache Verification
    dict_tool_res = verify_dictionary_headword_tool(
        db_path=settings.database_path,
        normalized_word=canonical_word,
        lang_key=canonical_lang,
    )
    resolved_definition = evaluation.dictionary_definition or dict_tool_res.definition_snippet

    reason_text = evaluation.reason
    if abbrev_flag and "abbreviation" not in reason_text.lower():
        reason_text = "Rejected: Abbreviations and acronyms are banned—use the full dictionary word."
    elif not evaluation.is_dictionary_word and "dictionary" not in reason_text.lower():
        reason_text = "Rejected: Word must be a real standard dictionary entry in the target language."

    # Agent Tool 2: Google-Search Rarity & Crowd Scoring Engine
    score_outcome = score_and_persist_round(
        db_path=settings.database_path,
        player_id=player_id,
        prompt_id=prompt_id,
        target_language=canonical_lang,
        normalized_word=canonical_word,
        is_valid=final_is_valid,
        is_dictionary_word=dict_flag,
        is_abbreviation=abbrev_flag,
        in_google_search=evaluation.in_google_search,
        google_search_rarity=evaluation.google_search_rarity,
    )

    # Agent Tool 3: Adaptive Coach Learner Memory Update
    memory_trace = update_learner_memory_tool(
        db_path=settings.database_path,
        player_id=player_id,
        category=category,
        normalized_word=canonical_word,
        rarity_score=score_outcome.rarity_score,
        is_valid=final_is_valid,
    )

    ingest_step = (
        f"Voice Perception: Transcribed {len(audio_bytes or b'')}B audio -> '{evaluation.transcript}'."
        if input_mode == "voice"
        else f"Text Input: Parsed learner entry -> '{evaluation.transcript}'."
    )
    if abbrev_flag:
        rarity_step = "Anti-Abbreviation Guard: Blocked shorthand/acronym (0 XP)."
    elif not final_is_valid:
        rarity_step = "Referee Gate: Answer rejected before rarity scoring (0 XP)."
    elif not evaluation.in_google_search:
        rarity_step = (
            "Rarity Scorer (model estimate, no live search): model judged this word absent "
            "from search associations -> floor 10/100 (10 XP)."
        )
    else:
        rarity_step = (
            "Rarity Scorer (model estimate, no live search): "
            f"judged {score_outcome.rarity_score}/100 "
            f"({score_outcome.rarity_tier}) -> +{score_outcome.xp_earned} XP."
        )

    agent_trace = [
        ingest_step,
        dict_tool_res.trace_step,
        rarity_step,
        memory_trace,
    ]

    daily_rank: int | None = None
    daily_total_xp = 0
    if is_daily:
        active_date = (challenge_date or "").strip() or get_today_date_str()
        daily_rank, daily_total_xp = record_daily_question_attempt(
            db_path=settings.database_path,
            challenge_date=active_date,
            question_index=question_index,
            player_id=player_id,
            display_name=display_name,
            target_language=canonical_lang,
            normalized_word=canonical_word,
            rarity_score=score_outcome.rarity_score,
            rarity_tier=score_outcome.rarity_tier,
            xp_earned=score_outcome.xp_earned,
        )

    return EvaluateSpeechResponse(
        transcript=evaluation.transcript,
        is_valid=final_is_valid,
        is_dictionary_word=dict_flag,
        is_abbreviation=abbrev_flag,
        in_google_search=evaluation.in_google_search,
        dictionary_definition=resolved_definition,
        normalized_word=canonical_word,
        pronunciation_feedback=evaluation.pronunciation_feedback,
        word_fun_fact=evaluation.word_fun_fact,
        reason=reason_text,
        input_mode=input_mode,
        target_language=canonical_lang,
        prompt_id=prompt_id,
        rarity_score=score_outcome.rarity_score,
        rarity_tier=score_outcome.rarity_tier,
        crowd_count=score_outcome.crowd_count,
        total_crowd_answers=score_outcome.total_crowd_answers,
        xp_earned=score_outcome.xp_earned,
        total_xp=score_outcome.total_xp,
        streak=score_outcome.streak,
        best_streak=score_outcome.best_streak,
        rounds_played=score_outcome.rounds_played,
        top_crowd_answers=score_outcome.top_crowd_answers,
        daily_rank=daily_rank,
        daily_total_xp=daily_total_xp,
        agent_trace=agent_trace,
    )


# @purpose: Returns the player's persisted XP, active streak, best streak, and rounds played from SQLite.
# @inputs_outputs: Takes optional query param `player_id` (default `"default-player"`); returns `PlayerProgressResponse`.
# @why_built_this_way: Hydrating the HUD on initial mount preserves Duolingo-style streak and XP across browser refreshes.
# @failure_modes: Creates a clean `0 XP / 0 Streak` row automatically if `player_id` has not played yet.
@router.get("/progress", response_model=PlayerProgressResponse)
def read_progress(
    player_id: str = Query(default="default-player"),
    settings: Settings = Depends(get_settings),
) -> PlayerProgressResponse:
    return get_player_progress(settings.database_path, player_id)


# @purpose: Resets a player's XP and streak counters back to zero without clearing crowd frequency data.
# @inputs_outputs: Takes optional form/query `player_id` (default `"default-player"`); returns zeroed `PlayerProgressResponse`.
# @why_built_this_way: Lets presenters restart a clean game run during live buildathon judging while keeping the seeded and crowd-learned frequency database intact.
# @failure_modes: Safely initializes and zeroes missing players without throwing 404.
@router.post("/progress/reset", response_model=PlayerProgressResponse)
def reset_progress(
    player_id: str = Query(default="default-player"),
    settings: Settings = Depends(get_settings),
) -> PlayerProgressResponse:
    return reset_player_progress(settings.database_path, player_id)
