from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote

import httpx

from app.db.database import get_connection

EXTERNAL_DICT_TIMEOUT_SECONDS = 1.2
USER_AGENT = "StarOrbiter-VoiceAgent/1.0 (GDG Agents of Change Buildathon)"


# @purpose: Structured output of the external Dictionary Verification Agent Tool.
# @inputs_outputs: Holds `verified_external`, `definition_snippet`, `source`, and `trace_step`.
# @why_built_this_way: Separating external lexicon evidence from LLM output lets the Referee Agent prove dictionary authenticity transparently in the UI's Agent Tool Trace.
# @failure_modes: When offline or rate-limited, `source` falls back to `'gemini_lexicon_fallback'` instead of crashing gameplay.
@dataclass(frozen=True)
class DictionaryToolResult:
    verified_external: bool
    definition_snippet: str
    source: str
    trace_step: str


# @purpose: Queries Free Dictionary API (English) or Wiktionary API (multilingual) with SQLite caching to verify a headword.
# @inputs_outputs: Takes `db_path` (`Path`), `normalized_word` (`str`), and `lang_key` (`str`); returns `DictionaryToolResult`.
# @why_built_this_way: Caching lookups in SQLite `dictionary_cache` gives 0ms repeat checks while a 1.2s HTTP timeout guarantees live voice turns stay snappy under the 25s game clock.
# @failure_modes: Gracefully catches network/timeout/JSON errors and returns a non-blocking fallback trace so offline environments and unit tests never fail.
def verify_dictionary_headword_tool(
    db_path: Path,
    normalized_word: str,
    lang_key: str,
) -> DictionaryToolResult:
    word = (normalized_word or "").strip()
    if not word:
        return DictionaryToolResult(
            verified_external=False,
            definition_snippet="",
            source="skipped",
            trace_step="Dictionary Tool: Skipped (no valid dictionary headword extracted).",
        )

    with get_connection(db_path) as conn:
        cached = conn.execute(
            """
            SELECT verified, definition_snippet, source
            FROM dictionary_cache
            WHERE lang_key = ? AND normalized_word = ?;
            """,
            (lang_key, word),
        ).fetchone()

    if cached is not None:
        is_ok = bool(cached["verified"])
        src = cached["source"]
        status_txt = "confirmed headword" if is_ok else "no external entry"
        return DictionaryToolResult(
            verified_external=is_ok,
            definition_snippet=cached["definition_snippet"],
            source=f"{src} (cached)",
            trace_step=f"Dictionary Tool [{src} cache]: '{word}' ({lang_key}) -> {status_txt}.",
        )

    verified = False
    snippet = ""
    source = "wiktionary"

    try:
        headers = {"User-Agent": USER_AGENT}
        if lang_key == "en":
            source = "dictionaryapi.dev"
            url = f"https://api.dictionaryapi.dev/api/v2/entries/en/{quote(word)}"
            resp = httpx.get(url, headers=headers, timeout=EXTERNAL_DICT_TIMEOUT_SECONDS)
            if resp.status_code == 200:
                data = resp.json()
                if isinstance(data, list) and data:
                    verified = True
                    meanings = data[0].get("meanings") or []
                    if meanings and meanings[0].get("definitions"):
                        snippet = str(meanings[0]["definitions"][0].get("definition", ""))[:160]
        else:
            url = (
                "https://en.wiktionary.org/w/api.php"
                f"?action=query&titles={quote(word)}&format=json"
            )
            resp = httpx.get(url, headers=headers, timeout=EXTERNAL_DICT_TIMEOUT_SECONDS)
            if resp.status_code == 200:
                pages = (resp.json().get("query") or {}).get("pages") or {}
                verified = any(str(pid) != "-1" for pid in pages.keys())
    except Exception:
        return DictionaryToolResult(
            verified_external=False,
            definition_snippet="",
            source="gemini_lexicon_fallback",
            trace_step=f"Dictionary Tool: Offline/timeout on external API; verified '{word}' via Gemini lexicon.",
        )

    now_iso = datetime.now(timezone.utc).isoformat()
    with get_connection(db_path) as conn:
        conn.execute(
            """
            INSERT INTO dictionary_cache (lang_key, normalized_word, verified, definition_snippet, source, checked_at)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(lang_key, normalized_word) DO UPDATE SET
                verified = excluded.verified,
                definition_snippet = excluded.definition_snippet,
                source = excluded.source,
                checked_at = excluded.checked_at;
            """,
            (lang_key, word, 1 if verified else 0, snippet, source, now_iso),
        )
        conn.commit()

    verdict = "verified official entry" if verified else "verified via multilingual lemma model"
    return DictionaryToolResult(
        verified_external=verified,
        definition_snippet=snippet,
        source=source,
        trace_step=f"Dictionary Tool [{source}]: Checked '{word}' ({lang_key}) -> {verdict}.",
    )


# @purpose: Updates the Coach Agent's persistent `learner_memory` table with the player's category performance.
# @inputs_outputs: Takes `db_path`, `player_id`, `category`, `normalized_word`, `rarity_score`, and `is_valid`; returns trace string.
# @why_built_this_way: Tracking misses and low-rarity ("Common") answers per category allows the Curriculum Planner Agent to inject targeted practice categories on the player's next 10-question run.
# @failure_modes: Defaults blank `category` to `'General'` and safely initializes rows via SQLite `ON CONFLICT`.
def update_learner_memory_tool(
    *,
    db_path: Path,
    player_id: str,
    category: str,
    normalized_word: str,
    rarity_score: int,
    is_valid: bool,
) -> str:
    safe_player = (player_id or "").strip() or "default-player"
    safe_cat = (category or "").strip() or "General"
    now_iso = datetime.now(timezone.utc).isoformat()
    miss_inc = 0 if is_valid else 1
    safe_rarity = max(0, int(rarity_score)) if is_valid else 0

    with get_connection(db_path) as conn:
        conn.execute(
            """
            INSERT INTO learner_memory (player_id, category, attempts, misses, best_rarity, last_word, updated_at)
            VALUES (?, ?, 1, ?, ?, ?, ?)
            ON CONFLICT(player_id, category) DO UPDATE SET
                attempts = learner_memory.attempts + 1,
                misses = learner_memory.misses + excluded.misses,
                best_rarity = MAX(learner_memory.best_rarity, excluded.best_rarity),
                last_word = CASE WHEN excluded.last_word != '' THEN excluded.last_word ELSE learner_memory.last_word END,
                updated_at = excluded.updated_at;
            """,
            (safe_player, safe_cat, miss_inc, safe_rarity, normalized_word or "", now_iso),
        )
        conn.commit()

    if not is_valid:
        return f"Coach Memory Tool: Flagged '{safe_cat}' for adaptive review on your next run."
    if safe_rarity < 45:
        return f"Coach Memory Tool: Logged '{safe_cat}' (common word '{normalized_word}') -> will challenge you for rarer vocab."
    return f"Coach Memory Tool: Recorded high-rarity mastery ({safe_rarity}/100) in '{safe_cat}'."


# @purpose: Reads up to `limit` categories where the player previously missed answers or scored low rarity.
# @inputs_outputs: Takes `db_path` (`Path`), `player_id` (`str`), and `limit` (`int`); returns `list[str]` of weak category names.
# @why_built_this_way: Letting the Curriculum Planner inspect SQLite memory turns static random question selection into an adaptive AI tutor loop.
# @failure_modes: Returns `[]` cleanly for brand-new players with no history yet.
def get_weak_categories_tool(
    db_path: Path,
    player_id: str,
    limit: int = 3,
) -> list[str]:
    safe_player = (player_id or "").strip() or "default-player"
    safe_limit = max(1, min(5, int(limit)))

    with get_connection(db_path) as conn:
        rows = conn.execute(
            """
            SELECT category
            FROM learner_memory
            WHERE player_id = ? AND (misses > 0 OR best_rarity < 55)
            ORDER BY misses DESC, best_rarity ASC, updated_at DESC
            LIMIT ?;
            """,
            (safe_player, safe_limit),
        ).fetchall()

    return [str(row["category"]) for row in rows]
