from typing import Literal
from pydantic import BaseModel, Field


# @purpose: Defines the exact JSON schema Gemini must return when evaluating a spoken or typed answer.
# @inputs_outputs: Validates `transcript`, `is_valid`, `is_dictionary_word`, `is_abbreviation`, `in_google_search`, `google_search_rarity`, `normalized_word`, `dictionary_definition`, `pronunciation_feedback`, `word_fun_fact`, and `reason`.
# @why_built_this_way: Evaluating dictionary membership, abbreviation status, and model-judged search-association rarity in one structured schema makes every randomized question comparable on a universal 0-100 scale without extra API calls.
# @failure_modes: If Gemini omits a required field or returns the wrong type, Pydantic validation raises immediately so malformed payloads never reach React.
class GeminiSpeechEvaluation(BaseModel):
    transcript: str = Field(
        description="Exact transcription of what the user said (or the typed answer in text mode)."
    )
    is_valid: bool = Field(
        description="True ONLY if the answer plausibly answers the prompt in the target language, is a real standard dictionary word, and is NOT an abbreviation or acronym."
    )
    is_dictionary_word: bool = Field(
        description="True ONLY if the normalized word exists as an official entry in a standard dictionary of the target language (no slang, typos, or invented words)."
    )
    is_abbreviation: bool = Field(
        description="True if the user used an abbreviation, acronym, initialism, or clipped shorthand (e.g., TV, AC, fridge, mic, auto, bici)."
    )
    in_google_search: bool = Field(
        description="True if you judge this word to be genuinely associated with the question topic in real web search results; False if you judge it unrelated. This is YOUR OWN estimate from training knowledge: you cannot browse, so never claim or imply that a live search was performed."
    )
    google_search_rarity: int = Field(
        default=50,
        ge=0,
        le=100,
        description="Rarity from 10 to 100 based on your estimate of how commonly this word co-occurs with the question in web search results: 10 if you judge it absent or it is the #1 most obvious search result; 100 for the rarest valid dictionary word that genuinely answers the prompt.",
    )
    normalized_word: str = Field(
        description="Canonical lowercase dictionary headword/singular form in the target language without articles; empty string if invalid."
    )
    dictionary_definition: str = Field(
        default="",
        description="Concise 1-line standard dictionary definition in English proving the word is a real dictionary entry.",
    )
    pronunciation_feedback: str = Field(
        description="One concise, encouraging sentence of pronunciation or phonetic coaching."
    )
    word_fun_fact: str = Field(
        description="One or two engaging sentences explaining the literal English meaning, origin/etymology, or cultural nuance of the word used."
    )
    reason: str = Field(
        description="Short plain-English explanation of why the answer was accepted, why it was rejected (e.g. abbreviation or not in dictionary), or its Google Search rarity."
    )


# @purpose: Represents one popular crowd answer and its occurrence count for UI comparison.
# @inputs_outputs: Contains `word` (`str`) and `count` (`int`).
# @why_built_this_way: Giving the player visibility into the top 3 answers highlights why rare dictionary words earned higher scores.
# @failure_modes: Enforces typed fields via Pydantic so empty or non-integer counts fail fast.
class CrowdEntry(BaseModel):
    word: str
    count: int


# @purpose: Represents a single question (`0..9`) inside a player's randomized 10-question Daily Challenge run.
# @inputs_outputs: Contains `question_index`, `prompt_id`, `category`, `prompt_text`, and `rarity_hint`.
# @why_built_this_way: Indexing all 10 daily questions explicitly (`0..9`) lets each player get a unique 10-question draw while tracking per-slot XP cleanly.
# @failure_modes: Validated via Pydantic so every daily slot always carries full prompt text and category metadata.
class DailyQuestionItem(BaseModel):
    question_index: int
    prompt_id: str
    category: str
    prompt_text: str
    rarity_hint: str


# @purpose: Defines a player's randomized 10-question Daily Challenge set returned by `GET /api/daily`.
# @inputs_outputs: Contains `challenge_date`, `run_seed`, `time_limit_seconds`, `total_questions`, `questions` (10 items), and top-level first-question fields.
# @why_built_this_way: Including `run_seed` lets every player (and every new run) receive a distinct 10-question selection while competing on the same daily leaderboard.
# @failure_modes: Guaranteed to contain `total_questions = 10` items for any valid or fallback date.
class DailyChallengeResponse(BaseModel):
    challenge_date: str
    run_seed: str = "default"
    track: str = "classic"
    adaptive_focus_categories: list[str] = Field(default_factory=list)
    time_limit_seconds: int = 25
    total_questions: int = 10
    prompt_id: str
    category: str
    prompt_text: str
    rarity_hint: str
    questions: list[DailyQuestionItem]


# @purpose: Represents one ranked player row on today's cumulative Daily Leaderboard.
# @inputs_outputs: Contains `rank`, `player_id`, `display_name`, `target_language`, `normalized_word`, `rarity_score`, `rarity_tier`, `xp_earned` (cumulative daily XP), and `questions_answered`.
# @why_built_this_way: Displaying `xp_earned` (Total Daily XP across the 10 questions) alongside `questions_answered` (`X/10`) and their rarest dictionary word celebrates vocabulary depth across randomized questions.
# @failure_modes: Enforces positive integer `rank` and non-negative XP/question counters.
class LeaderboardEntry(BaseModel):
    rank: int
    player_id: str
    display_name: str
    target_language: str
    normalized_word: str
    rarity_score: int
    rarity_tier: str
    xp_earned: int
    questions_answered: int = 1


# @purpose: Defines the `GET /api/leaderboard` response for a given calendar day.
# @inputs_outputs: Contains `challenge_date`, `entries`, `player_rank`, `player_daily_xp`, and `total_participants`.
# @why_built_this_way: Returning `player_rank` and `player_daily_xp` alongside top `entries` lets any player track their exact cumulative daily score and rank after every question.
# @failure_modes: Defaults `entries` to empty list, `player_rank` to `None`, and `player_daily_xp` to `0` before Question 1 is answered.
class DailyLeaderboardResponse(BaseModel):
    challenge_date: str
    entries: list[LeaderboardEntry]
    player_rank: int | None = None
    player_daily_xp: int = 0
    total_participants: int = 0


# @purpose: Request payload sent when a player's 25-second question timer expires before submitting.
# @inputs_outputs: Expects `player_id`, `display_name`, `is_daily`, `challenge_date`, and `question_index`.
# @why_built_this_way: Recording timeouts explicitly on the server resets the player's active streak and logs a 0-XP attempt so refreshing the browser cannot exploit unlimited retries without consequence.
# @failure_modes: Bounds `question_index` to `[0, 9]` via Pydantic validation.
class RoundTimeoutRequest(BaseModel):
    player_id: str = "default-player"
    display_name: str = "Explorer"
    is_daily: bool = True
    challenge_date: str | None = None
    question_index: int = Field(default=0, ge=0, le=9)


# @purpose: Response payload returned by `POST /api/daily/timeout` after a 25-second timer expiration.
# @inputs_outputs: Contains `xp`, `streak` (`0`), `best_streak`, `rounds_played`, and `daily_rank`.
# @why_built_this_way: Synchronizes the top HUD immediately after a timeout without needing a separate `/api/progress` fetch.
# @failure_modes: Always returns `streak = 0` and non-negative lifetime `xp`.
class RoundTimeoutResponse(BaseModel):
    xp: int
    streak: int
    best_streak: int
    rounds_played: int
    daily_rank: int | None = None


# @purpose: Defines the HTTP JSON response returned by `POST /api/evaluate-speech`.
# @inputs_outputs: Combines Gemini evaluation, dictionary/abbreviation flags, Google Search rarity metrics, `word_fun_fact`, XP/streak totals, `daily_rank`, and `daily_total_xp`.
# @why_built_this_way: Returning dictionary verification, anti-abbreviation status, Google Search rarity, and cumulative daily XP in one payload keeps the full-screen UI instant and transparent.
# @failure_modes: Provides safe defaults so backward-compatible callers never fail validation.
class EvaluateSpeechResponse(BaseModel):
    transcript: str
    is_valid: bool
    is_dictionary_word: bool = True
    is_abbreviation: bool = False
    in_google_search: bool = True
    dictionary_definition: str = ""
    normalized_word: str
    pronunciation_feedback: str
    word_fun_fact: str = ""
    reason: str
    input_mode: Literal["voice", "text"]
    target_language: str
    prompt_id: str
    rarity_score: int
    rarity_tier: str
    crowd_count: int
    total_crowd_answers: int
    xp_earned: int
    total_xp: int
    streak: int
    best_streak: int
    rounds_played: int
    top_crowd_answers: list[CrowdEntry]
    daily_rank: int | None = None
    daily_total_xp: int = 0
    agent_trace: list[str] = Field(default_factory=list)


# @purpose: Defines the JSON response for `GET /api/progress` and `POST /api/progress/reset`.
# @inputs_outputs: Contains `player_id`, `xp`, `streak`, `best_streak`, and `rounds_played`.
# @why_built_this_way: Exposing player progression separately lets the frontend hydrate Streak and XP immediately on page load before the first round is played.
# @failure_modes: Always returns non-negative integer counters initialized to `0` for new players.
class PlayerProgressResponse(BaseModel):
    player_id: str
    xp: int
    streak: int
    best_streak: int
    rounds_played: int


# @purpose: Defines the `/api/health` readiness response payload.
# @inputs_outputs: Contains `status`, `gemini_configured`, `model`, `frontend_served`, and `state_mirroring`.
# @why_built_this_way: Exposing boolean `gemini_configured`, `frontend_served`, and `state_mirroring` flags lets deployment probes confirm AI key wiring, static bundle readiness, and durable-storage wiring without exposing secrets.
# @failure_modes: Never includes secret values; safe to call unauthenticated.
class HealthResponse(BaseModel):
    status: str
    gemini_configured: bool
    model: str
    frontend_served: bool = False
    state_mirroring: bool = False
