from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

from app.db.database import get_connection
from app.models.schemas import CrowdEntry, PlayerProgressResponse

LOWEST_GOOGLE_MISS_RARITY = 10
LOWEST_GOOGLE_MISS_XP = 10


# @purpose: Holds calculated rarity and XP outcomes for a single evaluated round.
# @inputs_outputs: Stores `rarity_score`, `rarity_tier`, `crowd_count`, `total_crowd_answers`, `xp_earned`, `total_xp`, `streak`, `best_streak`, `rounds_played`, and `top_crowd_answers`.
# @why_built_this_way: Separating pure scoring math and DB persistence results into a structured dataclass keeps the FastAPI router thin and easy to unit-test.
# @failure_modes: Defaults invalid rounds to `0` rarity and `0` XP so partial scoring data can never leak to the client.
@dataclass(frozen=True)
class RoundScoreOutcome:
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


# @purpose: Maps a `0–100` rarity score to a human-readable tier badge.
# @inputs_outputs: Takes `rarity_score` (`int`) and `in_google_search` (`bool`); returns tier label (`"Unique"`, `"Ultra Rare"`, `"Rare"`, `"Uncommon"`, `"Common"`, `"No Search Match"`, or `"None"`).
# @why_built_this_way: Distinguishing `"No Search Match"` (lowest XP) from `"Unique"` (`100` rarity) makes the scoring rule transparent on the result card, and the label avoids implying that a live search was performed.
# @failure_modes: Non-positive scores map cleanly to `"None"` for rejected answers.
def classify_rarity_tier(rarity_score: int, in_google_search: bool = True) -> str:
    if rarity_score <= 0:
        return "None"
    if not in_google_search:
        return "No Search Match"
    if rarity_score >= 100:
        return "Unique"
    if rarity_score >= 85:
        return "Ultra Rare"
    if rarity_score >= 65:
        return "Rare"
    if rarity_score >= 35:
        return "Uncommon"
    return "Common"


# @purpose: Computes a `10–100` rarity score blending model-judged search-association rarity with local crowd history.
# @inputs_outputs: Takes `prior_word_count` (`int`), `max_word_count` (`int`), `google_search_rarity` (`int | None`), and `in_google_search` (`bool`); returns integer score in `[10, 100]`.
# @why_built_this_way: When players receive different randomized questions, local crowd counts alone vary by question; anchoring on the model's `google_search_rarity` estimate (`10` when judged absent; up to `100` for the rarest valid dictionary word) keeps scoring fair across all questions while still penalizing words already repeated in the local crowd DB.
# @failure_modes: Always returns `LOWEST_GOOGLE_MISS_RARITY` (`10`) when `in_google_search` is `False`, and clamps valid Google Search hits to `[10, 100]`.
def compute_rarity_score(
    prior_word_count: int,
    max_word_count: int,
    google_search_rarity: int | None = None,
    in_google_search: bool = True,
) -> int:
    if not in_google_search:
        return LOWEST_GOOGLE_MISS_RARITY

    crowd_score = (
        100
        if (prior_word_count <= 0 or max_word_count <= 0)
        else max(10, min(99, round(100.0 * (1.0 - (prior_word_count / (max_word_count + 2.0))))))
    )

    if google_search_rarity is None:
        return crowd_score

    clamped_google = max(10, min(100, int(google_search_rarity)))
    if prior_word_count <= 0:
        return clamped_google
    return max(10, min(100, round(0.7 * clamped_google + 0.3 * crowd_score)))


# @purpose: Computes XP earned from a valid dictionary word's rarity score, Google Search presence, and active streak.
# @inputs_outputs: Takes `rarity_score` (`int`), `new_streak` (`int`), and `in_google_search` (`bool`); returns `xp_earned` (`int`).
# @why_built_this_way: If an answer is not found in Google Search for the prompt (`in_google_search=False`), it receives the lowest valid XP (`10 XP`, zero rarity/streak bonus); verified Google Search dictionary words earn `10 base + round(rarity * 0.4) + streak bonus` (up to `50+ XP` for a `100` rarity answer).
# @failure_modes: Clamps negative inputs to `0` so malformed arguments cannot subtract XP.
def compute_xp_earned(
    rarity_score: int,
    new_streak: int,
    in_google_search: bool = True,
) -> int:
    if not in_google_search:
        return LOWEST_GOOGLE_MISS_XP
    safe_rarity = max(0, rarity_score)
    safe_streak = max(1, new_streak)
    base_xp = 10
    rarity_bonus = round(safe_rarity * 0.4)
    streak_bonus = min(safe_streak - 1, 5) * 5
    return base_xp + rarity_bonus + streak_bonus


# @purpose: Reads (or initializes) a player's persisted XP and streak record from SQLite.
# @inputs_outputs: Takes `db_path` (`Path`) and `player_id` (`str`); returns `PlayerProgressResponse`.
# @why_built_this_way: Ensuring `GET /api/progress` creates a default row if missing means new browsers immediately get a valid `{ xp: 0, streak: 0 }` state without 404 handling.
# @failure_modes: Normalizes blank `player_id` values to `"default-player"`.
def get_player_progress(db_path: Path, player_id: str) -> PlayerProgressResponse:
    safe_player = (player_id or "").strip() or "default-player"
    with get_connection(db_path) as conn:
        row = conn.execute(
            """
            SELECT player_id, xp, streak, best_streak, rounds_played
            FROM player_progress
            WHERE player_id = ?;
            """,
            (safe_player,),
        ).fetchone()

        if row is None:
            conn.execute(
                """
                INSERT INTO player_progress (player_id, xp, streak, best_streak, rounds_played)
                VALUES (?, 0, 0, 0, 0);
                """,
                (safe_player,),
            )
            conn.commit()
            return PlayerProgressResponse(
                player_id=safe_player,
                xp=0,
                streak=0,
                best_streak=0,
                rounds_played=0,
            )

        return PlayerProgressResponse(
            player_id=row["player_id"],
            xp=row["xp"],
            streak=row["streak"],
            best_streak=row["best_streak"],
            rounds_played=row["rounds_played"],
        )


# @purpose: Resets a player's XP, active streak, best streak, and rounds played back to zero.
# @inputs_outputs: Takes `db_path` (`Path`) and `player_id` (`str`); returns `PlayerProgressResponse` with zeroed stats.
# @why_built_this_way: Gives presenters a clean 1-click way to restart from 0 XP/streak during live demos without deleting the seeded crowd-frequency table.
# @failure_modes: Upserts the row cleanly even if the player had no prior record.
def reset_player_progress(db_path: Path, player_id: str) -> PlayerProgressResponse:
    safe_player = (player_id or "").strip() or "default-player"
    with get_connection(db_path) as conn:
        conn.execute(
            """
            INSERT INTO player_progress (player_id, xp, streak, best_streak, rounds_played, last_played_at)
            VALUES (?, 0, 0, 0, 0, NULL)
            ON CONFLICT(player_id) DO UPDATE SET
                xp = 0,
                streak = 0,
                best_streak = 0,
                rounds_played = 0,
                last_played_at = NULL;
            """,
            (safe_player,),
        )
        conn.commit()
    return PlayerProgressResponse(
        player_id=safe_player,
        xp=0,
        streak=0,
        best_streak=0,
        rounds_played=0,
    )


# @purpose: Resets a player's active streak to `0` and increments `rounds_played` when the 25-second timer expires.
# @inputs_outputs: Takes `db_path` (`Path`) and `player_id` (`str`); returns updated `PlayerProgressResponse`.
# @why_built_this_way: Expiring the 25-second timer should break an active streak just like an invalid answer while preserving lifetime `xp` and `best_streak`.
# @failure_modes: Safely initializes a new player row if the timeout occurs on their very first game round.
def record_timeout_progress(db_path: Path, player_id: str) -> PlayerProgressResponse:
    safe_player = (player_id or "").strip() or "default-player"
    now_iso = datetime.now(timezone.utc).isoformat()

    with get_connection(db_path) as conn:
        row = conn.execute(
            "SELECT xp, best_streak, rounds_played FROM player_progress WHERE player_id = ?;",
            (safe_player,),
        ).fetchone()
        current_xp = int(row["xp"]) if row else 0
        best_streak = int(row["best_streak"]) if row else 0
        rounds_played = (int(row["rounds_played"]) if row else 0) + 1

        conn.execute(
            """
            INSERT INTO player_progress (player_id, xp, streak, best_streak, rounds_played, last_played_at)
            VALUES (?, ?, 0, ?, ?, ?)
            ON CONFLICT(player_id) DO UPDATE SET
                streak = 0,
                rounds_played = excluded.rounds_played,
                last_played_at = excluded.last_played_at;
            """,
            (safe_player, current_xp, best_streak, rounds_played, now_iso),
        )
        conn.commit()

    return PlayerProgressResponse(
        player_id=safe_player,
        xp=current_xp,
        streak=0,
        best_streak=best_streak,
        rounds_played=rounds_played,
    )


# @purpose: Scores an evaluated submission using Google Search rarity + dictionary/no-abbreviation enforcement and updates SQLite.
# @inputs_outputs: Takes `db_path`, `player_id`, `prompt_id`, `target_language`, `normalized_word`, `is_valid`, `is_dictionary_word`, `is_abbreviation`, `in_google_search`, and `google_search_rarity`; returns `RoundScoreOutcome`.
# @why_built_this_way: Enforcing `is_dictionary_word and not is_abbreviation` at the scoring layer guarantees abbreviations and non-dictionary words always score `0 XP`, while answers not in Google Search receive the lowest XP (`10 XP`) and rare dictionary words score up to `100` rarity.
# @failure_modes: Invalid, abbreviated, or non-dictionary words never pollute `crowd_answers`, earn `0` XP, and reset `streak` to `0`.
def score_and_persist_round(
    *,
    db_path: Path,
    player_id: str,
    prompt_id: str,
    target_language: str,
    normalized_word: str,
    is_valid: bool,
    is_dictionary_word: bool = True,
    is_abbreviation: bool = False,
    in_google_search: bool = True,
    google_search_rarity: int | None = None,
) -> RoundScoreOutcome:
    safe_player = (player_id or "").strip() or "default-player"
    now_iso = datetime.now(timezone.utc).isoformat()
    eligible = bool(is_valid and normalized_word and is_dictionary_word and not is_abbreviation)

    with get_connection(db_path) as conn:
        progress_row = conn.execute(
            """
            SELECT xp, streak, best_streak, rounds_played
            FROM player_progress
            WHERE player_id = ?;
            """,
            (safe_player,),
        ).fetchone()

        current_xp = progress_row["xp"] if progress_row else 0
        current_streak = progress_row["streak"] if progress_row else 0
        best_streak = progress_row["best_streak"] if progress_row else 0
        rounds_played = progress_row["rounds_played"] if progress_row else 0

        stats_row = conn.execute(
            """
            SELECT COALESCE(SUM(count), 0) AS total_count,
                   COALESCE(MAX(count), 0) AS max_count
            FROM crowd_answers
            WHERE prompt_id = ? AND target_language = ?;
            """,
            (prompt_id, target_language),
        ).fetchone()
        total_before = int(stats_row["total_count"])
        max_before = int(stats_row["max_count"])

        if eligible:
            word_row = conn.execute(
                """
                SELECT count
                FROM crowd_answers
                WHERE prompt_id = ? AND target_language = ? AND normalized_word = ?;
                """,
                (prompt_id, target_language, normalized_word),
            ).fetchone()
            prior_word_count = int(word_row["count"]) if word_row else 0

            rarity_score = compute_rarity_score(
                prior_word_count=prior_word_count,
                max_word_count=max_before,
                google_search_rarity=google_search_rarity,
                in_google_search=in_google_search,
            )
            rarity_tier = classify_rarity_tier(rarity_score, in_google_search=in_google_search)
            new_streak = current_streak + 1
            new_best_streak = max(best_streak, new_streak)
            xp_earned = compute_xp_earned(
                rarity_score=rarity_score,
                new_streak=new_streak,
                in_google_search=in_google_search,
            )
            new_xp = current_xp + xp_earned

            conn.execute(
                """
                INSERT INTO crowd_answers (prompt_id, target_language, normalized_word, count)
                VALUES (?, ?, ?, 1)
                ON CONFLICT(prompt_id, target_language, normalized_word)
                DO UPDATE SET count = count + 1;
                """,
                (prompt_id, target_language, normalized_word),
            )
            total_after = total_before + 1
        else:
            prior_word_count = 0
            rarity_score = 0
            rarity_tier = "None"
            xp_earned = 0
            new_streak = 0
            new_best_streak = best_streak
            new_xp = current_xp
            total_after = total_before

        new_rounds = rounds_played + 1
        conn.execute(
            """
            INSERT INTO player_progress (player_id, xp, streak, best_streak, rounds_played, last_played_at)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(player_id) DO UPDATE SET
                xp = excluded.xp,
                streak = excluded.streak,
                best_streak = excluded.best_streak,
                rounds_played = excluded.rounds_played,
                last_played_at = excluded.last_played_at;
            """,
            (safe_player, new_xp, new_streak, new_best_streak, new_rounds, now_iso),
        )

        top_rows = conn.execute(
            """
            SELECT normalized_word, count
            FROM crowd_answers
            WHERE prompt_id = ? AND target_language = ?
            ORDER BY count DESC, normalized_word ASC
            LIMIT 3;
            """,
            (prompt_id, target_language),
        ).fetchall()
        conn.commit()

    top_crowd = [
        CrowdEntry(word=row["normalized_word"], count=int(row["count"]))
        for row in top_rows
    ]

    return RoundScoreOutcome(
        rarity_score=rarity_score,
        rarity_tier=rarity_tier,
        crowd_count=prior_word_count,
        total_crowd_answers=total_after,
        xp_earned=xp_earned,
        total_xp=new_xp,
        streak=new_streak,
        best_streak=new_best_streak,
        rounds_played=new_rounds,
        top_crowd_answers=top_crowd,
    )
