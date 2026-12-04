from pathlib import Path
import sqlite3


# @purpose: Opens a configured SQLite connection with dictionary-like `sqlite3.Row` access.
# @inputs_outputs: Takes `db_path` (`Path`); returns an open `sqlite3.Connection`.
# @why_built_this_way: Setting `row_factory = sqlite3.Row` makes column access explicit by name (`row["count"]`) instead of brittle tuple indices, and keeping connections short-lived avoids cross-thread SQLite locking issues under FastAPI.
# @failure_modes: Creates parent directories if missing and raises `sqlite3.Error` if the filesystem path is unwritable.
def get_connection(db_path: Path) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


# @purpose: Ensures an existing SQLite table contains a required column, adding it via `ALTER TABLE` if absent.
# @inputs_outputs: Takes open `conn`, `table_name` (`str`), `column_name` (`str`), and `column_ddl` (`str`); returns `None`.
# @why_built_this_way: Local `starorbiter.db` files created in earlier phases may lack newer columns; inspecting `PRAGMA table_info` keeps upgrades non-destructive without wiping crowd data.
# @failure_modes: No-ops cleanly if the column already exists.
def _ensure_column(
    conn: sqlite3.Connection,
    table_name: str,
    column_name: str,
    column_ddl: str,
) -> None:
    cols = conn.execute(f"PRAGMA table_info({table_name});").fetchall()
    existing_names = {row["name"] for row in cols}
    if column_name not in existing_names:
        conn.execute(f"ALTER TABLE {table_name} ADD COLUMN {column_name} {column_ddl};")


# @purpose: Initializes all SQLite tables for crowd counts, player streaks, daily leaderboards, external dictionary cache, and adaptive agent learner memory.
# @inputs_outputs: Takes `db_path` (`Path`); returns `None` after committing DDL and safe column migrations.
# @why_built_this_way: Adding `dictionary_cache` (0ms repeat dictionary verification) and `learner_memory` (per-category weakness tracking) gives the Voice Referee & Coach Agent persistent state and fast tool execution.
# @failure_modes: Closes the SQLite connection cleanly in a `with` block even if a schema error occurs.
def init_db(db_path: Path) -> None:
    with get_connection(db_path) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS crowd_answers (
                prompt_id TEXT NOT NULL,
                target_language TEXT NOT NULL,
                normalized_word TEXT NOT NULL,
                count INTEGER NOT NULL DEFAULT 1,
                PRIMARY KEY (prompt_id, target_language, normalized_word)
            );
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS player_progress (
                player_id TEXT PRIMARY KEY,
                xp INTEGER NOT NULL DEFAULT 0,
                streak INTEGER NOT NULL DEFAULT 0,
                best_streak INTEGER NOT NULL DEFAULT 0,
                rounds_played INTEGER NOT NULL DEFAULT 0,
                last_played_at TEXT
            );
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS daily_challenge_questions (
                challenge_date TEXT NOT NULL,
                question_index INTEGER NOT NULL,
                prompt_id TEXT NOT NULL,
                category TEXT NOT NULL,
                prompt_text TEXT NOT NULL,
                rarity_hint TEXT NOT NULL,
                PRIMARY KEY (challenge_date, question_index)
            );
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS daily_question_attempts (
                challenge_date TEXT NOT NULL,
                player_id TEXT NOT NULL,
                question_index INTEGER NOT NULL,
                target_language TEXT NOT NULL,
                normalized_word TEXT NOT NULL,
                rarity_score INTEGER NOT NULL,
                rarity_tier TEXT NOT NULL,
                xp_earned INTEGER NOT NULL,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (challenge_date, player_id, question_index)
            );
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS daily_leaderboard (
                challenge_date TEXT NOT NULL,
                player_id TEXT NOT NULL,
                display_name TEXT NOT NULL,
                target_language TEXT NOT NULL,
                normalized_word TEXT NOT NULL,
                rarity_score INTEGER NOT NULL,
                rarity_tier TEXT NOT NULL,
                xp_earned INTEGER NOT NULL,
                questions_answered INTEGER NOT NULL DEFAULT 1,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (challenge_date, player_id)
            );
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS dictionary_cache (
                lang_key TEXT NOT NULL,
                normalized_word TEXT NOT NULL,
                verified INTEGER NOT NULL DEFAULT 0,
                definition_snippet TEXT NOT NULL DEFAULT '',
                source TEXT NOT NULL DEFAULT 'wiktionary',
                checked_at TEXT NOT NULL,
                PRIMARY KEY (lang_key, normalized_word)
            );
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS learner_memory (
                player_id TEXT NOT NULL,
                category TEXT NOT NULL,
                attempts INTEGER NOT NULL DEFAULT 0,
                misses INTEGER NOT NULL DEFAULT 0,
                best_rarity INTEGER NOT NULL DEFAULT 0,
                last_word TEXT NOT NULL DEFAULT '',
                updated_at TEXT NOT NULL,
                PRIMARY KEY (player_id, category)
            );
            """
        )
        _ensure_column(
            conn,
            "daily_leaderboard",
            "questions_answered",
            "INTEGER NOT NULL DEFAULT 1",
        )
        conn.commit()
