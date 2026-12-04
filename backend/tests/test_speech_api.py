from pathlib import Path

import httpx
import pytest
from fastapi.testclient import TestClient

from app.config import Settings
from app.db.database import get_connection
from app.db.seed import seed_database_if_empty
from app.main import create_app
from app.models.schemas import GeminiSpeechEvaluation
from app.services.normalizer import (
    clean_audio_mime_type,
    is_likely_abbreviation,
    normalize_word,
)
from app.services.rarity_engine import classify_rarity_tier, compute_rarity_score, compute_xp_earned


# @purpose: Builds a `TestClient` configured with an isolated temporary SQLite database and deterministic `Settings`.
# @inputs_outputs: Takes `tmp_path` (`Path`), optional `gemini_api_key`, and `max_audio_bytes`; returns `TestClient`.
# @why_built_this_way: Pointing each test at its own `tmp_path / "test.db"` guarantees tests never mutate or depend on the developer's local `starorbiter.db`.
# @failure_modes: Isolated from local `.env` files so developer keys never affect unit test outcomes.
def make_test_client(
    tmp_path: Path,
    gemini_api_key: str = "test-key",
    max_audio_bytes: int = 5 * 1024 * 1024,
) -> TestClient:
    settings = Settings(
        gemini_api_key=gemini_api_key,
        gemini_model="gemini-3.5-flash-lite",
        allowed_origins=("http://localhost:5173",),
        database_path=tmp_path / "test.db",
        max_audio_bytes=max_audio_bytes,
    )
    return TestClient(create_app(settings=settings))


# @purpose: Verifies `clean_audio_mime_type` strips codec suffixes and falls back safely.
# @inputs_outputs: Asserts normalized MIME strings across WebM, OGG, MP4, and empty input.
# @why_built_this_way: Protects against browser `MediaRecorder` codec suffixes causing Gemini 400 errors.
# @failure_modes: Fails test suite if MIME normalization behavior regresses.
def test_clean_audio_mime_type() -> None:
    assert clean_audio_mime_type("audio/webm;codecs=opus") == "audio/webm"
    assert clean_audio_mime_type("audio/ogg; codecs=opus") == "audio/ogg"
    assert clean_audio_mime_type("audio/mp4") == "audio/mp4"
    assert clean_audio_mime_type("") == "audio/webm"


# @purpose: Verifies server-side normalization and abbreviation detection (`is_likely_abbreviation`).
# @inputs_outputs: Asserts normalized forms and abbreviation flags for acronyms, dotted abbreviations, and full words.
# @why_built_this_way: Ensures abbreviations (`"TV"`, `"a/c"`, `"fridge"`) are blocked while valid dictionary words and CJK characters pass cleanly.
# @failure_modes: Fails test suite if abbreviation detection or article stripping regresses.
def test_normalize_word_and_abbreviations() -> None:
    assert normalize_word("  La Cuchara! ", "es") == "cuchara"
    assert normalize_word("the bottleneck", "English") == "bottleneck"
    assert normalize_word("پھلکاری", "Punjabi") == "پھلکاری"
    assert normalize_word("l'assiette", "fr") == "assiette"
    assert normalize_word("Die Tasse.", "de") == "tasse"
    assert normalize_word("歯ブラシ", "ja") == "歯ブラシ"
    assert is_likely_abbreviation("TV", "tv") is True
    assert is_likely_abbreviation("a.c.", "ac") is True
    assert is_likely_abbreviation("fridge", "fridge") is True
    assert is_likely_abbreviation("cuchara", "cuchara") is False
    assert is_likely_abbreviation("傘", "傘") is False


# @purpose: Verifies Google-Search rarity curve (`10` if not in Google Search; `100` for rarest dictionary word) and XP math.
# @inputs_outputs: Asserts rarity scores and XP for non-Google-search words, common words, and `100`-rarity words.
# @why_built_this_way: Locks down the rule that answers not in Google Search get lowest XP (`10 XP`) while rarest dictionary words get `100` rarity.
# @failure_modes: Fails if Google Search miss penalty or `100` rarity cap changes unexpectedly.
def test_google_search_rarity_and_xp_math() -> None:
    assert compute_rarity_score(0, 42, google_search_rarity=100, in_google_search=True) == 100
    assert classify_rarity_tier(100, in_google_search=True) == "Unique"
    assert compute_rarity_score(0, 42, google_search_rarity=80, in_google_search=False) == 10
    assert classify_rarity_tier(10, in_google_search=False) == "No Search Match"
    assert compute_xp_earned(10, 5, in_google_search=False) == 10
    assert compute_xp_earned(100, 1, in_google_search=True) == 50
    assert compute_xp_earned(100, 3, in_google_search=True) == 60


# @purpose: Verifies `/api/health` reports readiness without exposing API keys.
# @inputs_outputs: Sends `GET /api/health`; asserts 200 status and boolean `gemini_configured`.
# @why_built_this_way: Confirms safe diagnostics when key is either missing or present.
# @failure_modes: Fails if health endpoint schema or status code changes unexpectedly.
def test_health_endpoint(tmp_path: Path) -> None:
    client = make_test_client(tmp_path, gemini_api_key="")
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["gemini_configured"] is False


# @purpose: Verifies database seeding runs idempotently and does not overwrite live counts on restart.
# @inputs_outputs: Calls `seed_database_if_empty` twice on `tmp_path / "test.db"`; asserts second call inserts `0`.
# @why_built_this_way: Guarantees player-submitted vocabulary frequencies survive server restarts.
# @failure_modes: Fails if re-seeding duplicates or resets rows.
def test_seed_is_idempotent(tmp_path: Path) -> None:
    client = make_test_client(tmp_path)
    assert client.get("/api/progress").status_code == 200
    assert seed_database_if_empty(tmp_path / "test.db") == 0


# @purpose: Verifies `/api/evaluate-speech` returns HTTP 503 when `GEMINI_API_KEY` is missing.
# @inputs_outputs: Posts valid text payload without API key; asserts HTTP 503.
# @why_built_this_way: Ensures clear setup feedback instead of unhandled `500` errors on first launch.
# @failure_modes: Fails if missing-key guard is bypassed.
def test_evaluate_speech_requires_api_key(tmp_path: Path) -> None:
    client = make_test_client(tmp_path, gemini_api_key="")
    res = client.post(
        "/api/evaluate-speech",
        data={
            "target_language": "es",
            "prompt_id": "kitchen-appliance",
            "prompt_text": "Name something you find in a kitchen.",
            "input_mode": "text",
            "text_answer": "cuchara",
        },
    )
    assert res.status_code == 503


# @purpose: Verifies `/api/evaluate-speech` rejects empty audio uploads with HTTP 400.
# @inputs_outputs: Posts 0-byte `audio_file` in `voice` mode; asserts HTTP 400.
# @why_built_this_way: Prevents wasting Gemini API calls on silent/broken 0-byte uploads.
# @failure_modes: Fails if empty file validation is skipped.
def test_evaluate_speech_rejects_empty_audio(tmp_path: Path) -> None:
    client = make_test_client(tmp_path)
    res = client.post(
        "/api/evaluate-speech",
        data={
            "target_language": "es",
            "prompt_id": "kitchen-appliance",
            "prompt_text": "Name something you find in a kitchen.",
            "input_mode": "voice",
        },
        files={"audio_file": ("answer.webm", b"", "audio/webm")},
    )
    assert res.status_code == 400


# @purpose: Verifies 100-rarity dictionary word, lowest-XP non-Google-search word, and abbreviation/non-dictionary rejection.
# @inputs_outputs: Monkeypatches `evaluate_with_gemini`; asserts 100 rarity (+50 XP), non-Google lowest XP (+10 XP), and abbreviation rejection (0 XP).
# @why_built_this_way: Exercises all new Google-Search rarity, dictionary-only, and anti-abbreviation rules end-to-end.
# @failure_modes: Fails if abbreviations earn XP, non-Google answers earn >10 XP, or rare dictionary words fail to score 100.
def test_dictionary_abbreviation_and_google_search_scoring(tmp_path: Path, monkeypatch) -> None:
    # @purpose: Stubs Gemini evaluation for rare dictionary word, non-Google-search word, and banned abbreviation.
    # @inputs_outputs: Inspects `text_answer` or `input_mode`; returns corresponding `GeminiSpeechEvaluation`.
    # @why_built_this_way: Tests all three grading branches deterministically offline.
    # @failure_modes: Raises KeyError if router omits expected kwargs.
    def fake_evaluate(**kwargs) -> GeminiSpeechEvaluation:
        if kwargs["input_mode"] == "voice":
            return GeminiSpeechEvaluation(
                transcript="exprimidor",
                is_valid=True,
                is_dictionary_word=True,
                is_abbreviation=False,
                in_google_search=True,
                google_search_rarity=100,
                normalized_word="exprimidor",
                dictionary_definition="An appliance or tool used to squeeze juice from citrus fruit.",
                pronunciation_feedback="Clear Spanish pronunciation.",
                word_fun_fact="'Exprimidor' comes from Latin 'exprimere' (to press out).",
                reason="Rare dictionary word verified in Google Search for kitchen tools.",
            )
        if kwargs["text_answer"] == "almohadilla":
            return GeminiSpeechEvaluation(
                transcript="almohadilla",
                is_valid=True,
                is_dictionary_word=True,
                is_abbreviation=False,
                in_google_search=False,
                google_search_rarity=10,
                normalized_word="almohadilla",
                dictionary_definition="A small pad or cushion.",
                pronunciation_feedback="Good pronunciation.",
                word_fun_fact="Diminutive of 'almohada' from Arabic 'al-mikhadda'.",
                reason="Dictionary word, but not found in Google Search results for kitchen appliances.",
            )
        return GeminiSpeechEvaluation(
            transcript="TV",
            is_valid=True,
            is_dictionary_word=True,
            is_abbreviation=True,
            in_google_search=True,
            google_search_rarity=95,
            normalized_word="tv",
            dictionary_definition="Abbreviation for television.",
            pronunciation_feedback="Say the full word 'televisor'.",
            word_fun_fact="'Televisor' combines Greek 'tele' (far) and Latin 'visor' (viewer).",
            reason="Abbreviation used.",
        )

    monkeypatch.setattr("app.routers.speech.evaluate_with_gemini", fake_evaluate)
    client = make_test_client(tmp_path)

    # 1) Rare valid dictionary word in Google Search -> 100 rarity, 50 XP
    voice_res = client.post(
        "/api/evaluate-speech",
        data={
            "target_language": "es",
            "prompt_id": "kitchen-appliance",
            "prompt_text": "Name something you find in a kitchen.",
            "input_mode": "voice",
            "player_id": "tester-1",
        },
        files={"audio_file": ("answer.webm", b"fake-opus-bytes", "audio/webm;codecs=opus")},
    )
    body1 = voice_res.json()
    assert body1["is_valid"] is True
    assert body1["rarity_score"] == 100
    assert body1["xp_earned"] == 50

    # 2) Valid dictionary word NOT in Google Search -> lowest rarity (10) and lowest XP (10 XP)
    non_google_res = client.post(
        "/api/evaluate-speech",
        data={
            "target_language": "es",
            "prompt_id": "kitchen-appliance",
            "prompt_text": "Name something you find in a kitchen.",
            "input_mode": "text",
            "text_answer": "almohadilla",
            "player_id": "tester-1",
        },
    )
    body2 = non_google_res.json()
    assert body2["is_valid"] is True
    assert body2["in_google_search"] is False
    assert body2["rarity_score"] == 10
    assert body2["rarity_tier"] == "No Search Match"
    assert body2["xp_earned"] == 10

    # 3) Abbreviation ("TV") -> strictly rejected (`is_valid = False`, `0 XP`, streak reset)
    abbrev_res = client.post(
        "/api/evaluate-speech",
        data={
            "target_language": "es",
            "prompt_id": "kitchen-appliance",
            "prompt_text": "Name something you find in a kitchen.",
            "input_mode": "text",
            "text_answer": "TV",
            "player_id": "tester-1",
        },
    )
    body3 = abbrev_res.json()
    assert body3["is_valid"] is False
    assert body3["is_abbreviation"] is True
    assert body3["xp_earned"] == 0
    assert body3["streak"] == 0


# @purpose: Verifies `evaluate_with_gemini` falls back to `gemini_fallback_model` if the primary model errors.
# @inputs_outputs: Monkeypatches `_call_gemini_once`; asserts fallback model is invoked and normalized result is returned.
# @why_built_this_way: Protects live buildathon demos from single-model 504 `DEADLINE_EXCEEDED` outages without blocking the UI.
# @failure_modes: Fails if fallback retry is skipped or raises prematurely after primary failure.
def test_gemini_evaluator_falls_back_on_primary_error(tmp_path: Path, monkeypatch) -> None:
    from app.services import gemini_evaluator

    attempted_models: list[str] = []

    # @purpose: Simulates primary model timeout followed by fallback model success.
    # @inputs_outputs: Records `model_name`; raises on primary and returns `GeminiSpeechEvaluation` on fallback.
    # @why_built_this_way: Tests retry behavior deterministically without live API calls, using the same `httpx` timeout type the GenAI SDK raises so the retry classifier sees a genuine transient failure.
    # @failure_modes: Raises `httpx.ReadTimeout` only when invoked with primary model name.
    def fake_call(client, model_name, contents, timeout_seconds):
        attempted_models.append(model_name)
        if model_name == "gemini-3.5-flash-lite":
            raise httpx.ReadTimeout("504 DEADLINE_EXCEEDED")
        return GeminiSpeechEvaluation(
            transcript="la cuchara",
            is_valid=True,
            is_dictionary_word=True,
            is_abbreviation=False,
            in_google_search=True,
            google_search_rarity=20,
            normalized_word="La Cuchara",
            dictionary_definition="Utensil consisting of a small shallow bowl on a handle.",
            pronunciation_feedback="Great clarity.",
            word_fun_fact="Means spoon, from Latin 'cochlea' (snail shell).",
            reason="Valid kitchen item in Spanish.",
        )

    monkeypatch.setattr(gemini_evaluator, "_call_gemini_once", fake_call)
    settings = Settings(
        gemini_api_key="test-key",
        gemini_model="gemini-3.5-flash-lite",
        gemini_fallback_model="gemini-flash-lite-latest",
        allowed_origins=("http://localhost:5173",),
        database_path=tmp_path / "fallback.db",
    )

    result = gemini_evaluator.evaluate_with_gemini(
        settings=settings,
        target_language="es",
        prompt_text="Name something you find in a kitchen.",
        input_mode="text",
        text_answer="cuchara",
    )
    assert attempted_models == ["gemini-3.5-flash-lite", "gemini-flash-lite-latest"]
    assert result.normalized_word == "cuchara"


# @purpose: Verifies a quota (`429`) failure does NOT trigger the fallback model.
# @inputs_outputs: Monkeypatches `_call_gemini_once` to raise `APIError(429)`; asserts only the primary model was called and the error surfaces.
# @why_built_this_way: Retrying an exhausted quota on the fallback model would spend a second billed call, hide the real cause, and mask an account that needs billing enabled.
# @failure_modes: Fails if a non-transient error is retried on the fallback model.
def test_gemini_evaluator_does_not_fall_back_on_quota_error(tmp_path: Path, monkeypatch) -> None:
    from google.genai import errors as genai_errors

    from app.services import gemini_evaluator

    attempted_models: list[str] = []

    def fake_call(client, model_name, contents, timeout_seconds):
        attempted_models.append(model_name)
        raise genai_errors.APIError(
            429,
            {"error": {"message": "quota exceeded", "status": "RESOURCE_EXHAUSTED"}},
        )

    monkeypatch.setattr(gemini_evaluator, "_call_gemini_once", fake_call)
    settings = Settings(
        gemini_api_key="test-key",
        gemini_model="gemini-3.5-flash-lite",
        gemini_fallback_model="gemini-flash-lite-latest",
        allowed_origins=("http://localhost:5173",),
        database_path=tmp_path / "quota.db",
    )

    with pytest.raises(gemini_evaluator.GeminiEvaluationError):
        gemini_evaluator.evaluate_with_gemini(
            settings=settings,
            target_language="es",
            prompt_text="Name something you find in a kitchen.",
            input_mode="text",
            text_answer="cuchara",
        )

    assert attempted_models == ["gemini-3.5-flash-lite"]


# @purpose: Verifies Phase 4 single-origin production serving of `frontend/dist` and `/api/*` 404 isolation.
# @inputs_outputs: Creates temporary `dist/index.html` and `dist/assets/app.js`; asserts `/` HTML, `/api/health` flag, and `/api/unknown` 404 JSON.
# @why_built_this_way: Ensures the SPA catch-all route serves the built UI without swallowing missing API endpoints.
# @failure_modes: Fails if `mount_frontend_bundle` breaks static assets, misses `index.html`, or masks API 404s.
def test_production_frontend_serving(tmp_path: Path) -> None:
    dist_dir = tmp_path / "dist"
    assets_dir = dist_dir / "assets"
    assets_dir.mkdir(parents=True)
    (dist_dir / "index.html").write_text("<html><body>StarOrbiter Prod</body></html>", encoding="utf-8")
    (assets_dir / "app.js").write_text("console.log('ok');", encoding="utf-8")

    settings = Settings(
        gemini_api_key="test-key",
        gemini_model="gemini-3.5-flash-lite",
        allowed_origins=("http://localhost:8000",),
        database_path=tmp_path / "prod.db",
        frontend_dist_dir=dist_dir,
    )
    client = TestClient(create_app(settings=settings))

    assert "StarOrbiter Prod" in client.get("/").text
    assert client.get("/assets/app.js").status_code == 200
    assert client.get("/api/health").json()["frontend_served"] is True
    assert client.get("/api/does-not-exist").status_code == 404


# @purpose: Verifies `/api/daily` gives different 10-question sets to different users and different runs.
# @inputs_outputs: Queries `/api/daily` for two players and two `run_seed` values; asserts 10 unique questions per draw and different question orders/sets across users and runs.
# @why_built_this_way: Confirms every user gets different questions each time they play.
# @failure_modes: Fails if two different users or two different run seeds receive identical 10-question lists.
def test_every_user_and_run_gets_different_10_questions(tmp_path: Path) -> None:
    client = make_test_client(tmp_path)

    user_a_run_1 = client.get(
        "/api/daily",
        params={"date": "2026-12-02", "player_id": "player-alice", "run_seed": "run-1"},
    ).json()
    user_b_run_1 = client.get(
        "/api/daily",
        params={"date": "2026-12-02", "player_id": "player-bob", "run_seed": "run-1"},
    ).json()
    user_a_run_2 = client.get(
        "/api/daily",
        params={"date": "2026-12-02", "player_id": "player-alice", "run_seed": "run-2"},
    ).json()

    assert len(user_a_run_1["questions"]) == 10
    assert len({q["prompt_text"] for q in user_a_run_1["questions"]}) == 10
    assert [q["prompt_text"] for q in user_a_run_1["questions"]] != [
        q["prompt_text"] for q in user_b_run_1["questions"]
    ]
    assert [q["prompt_text"] for q in user_a_run_1["questions"]] != [
        q["prompt_text"] for q in user_a_run_2["questions"]
    ]


# @purpose: Verifies cumulative Total-XP Daily Ranking across randomized questions using Google-Search rarity.
# @inputs_outputs: Submits 8 rare dictionary answers across `question_index` `0..7` + 1 timeout on `8`; asserts #1 rank climb.
# @why_built_this_way: Validates that players answering different randomized questions are ranked fairly by cumulative Google-Search XP.
# @failure_modes: Fails if per-question XP fails to sum or timeout erases cumulative Daily XP.
def test_cumulative_10_question_xp_ranking_and_timeout(tmp_path: Path, monkeypatch) -> None:
    # @purpose: Stubs Gemini evaluation returning 100 Google-Search rarity for rare dictionary words.
    # @inputs_outputs: Accepts router kwargs; returns valid `GeminiSpeechEvaluation`.
    # @why_built_this_way: Tests cumulative 10-question XP summation deterministically offline.
    # @failure_modes: Raises AssertionError if `text_answer` is missing.
    def fake_evaluate(**kwargs) -> GeminiSpeechEvaluation:
        word = kwargs["text_answer"]
        return GeminiSpeechEvaluation(
            transcript=word,
            is_valid=True,
            is_dictionary_word=True,
            is_abbreviation=False,
            in_google_search=True,
            google_search_rarity=100,
            normalized_word=word.upper(),
            dictionary_definition="A verified dictionary entry.",
            pronunciation_feedback="Crisp vowels!",
            word_fun_fact=f"'{word}' is a classic poetic root word.",
            reason="Rarest valid dictionary word in Google Search for this prompt.",
        )

    monkeypatch.setattr("app.routers.speech.evaluate_with_gemini", fake_evaluate)
    client = make_test_client(tmp_path)
    daily = client.get(
        "/api/daily",
        params={"date": "2026-12-02", "player_id": "champ-1", "run_seed": "seed-99"},
    ).json()

    for q_idx in range(8):
        q_item = daily["questions"][q_idx]
        lang = "Tagalog" if q_idx % 2 == 0 else "Urdu"
        res = client.post(
            "/api/evaluate-speech",
            data={
                "target_language": lang,
                "prompt_id": q_item["prompt_id"],
                "prompt_text": q_item["prompt_text"],
                "input_mode": "text",
                "text_answer": f"rareword{q_idx}",
                "player_id": "champ-1",
                "display_name": "Sara",
                "is_daily": "true",
                "challenge_date": "2026-12-02",
                "question_index": str(q_idx),
            },
        )
        assert res.status_code == 200

    last_payload = res.json()
    assert last_payload["daily_total_xp"] > 410
    assert last_payload["daily_rank"] == 1
    assert last_payload["streak"] == 8

    timeout_res = client.post(
        "/api/daily/timeout",
        json={
            "player_id": "champ-1",
            "display_name": "Sara",
            "is_daily": True,
            "challenge_date": "2026-12-02",
            "question_index": 8,
        },
    )
    assert timeout_res.status_code == 200
    assert timeout_res.json()["streak"] == 0
    assert timeout_res.json()["daily_rank"] == 1


# @purpose: Verifies the 3-Tool Agent (`agent_trace`, `learner_memory` adaptive targeting) and Pakistan tracks (`pk_career`, `pk_heritage`).
# @inputs_outputs: Submits a missed category in `pk_career`, checks `agent_trace` steps, and verifies the next `/api/daily` run targets that weak category.
# @why_built_this_way: Proves end-to-end agentic curriculum adaptation and tool trace visibility offline.
# @failure_modes: Fails if `agent_trace` omits tool logs or if `adaptive_focus_categories` fails to prioritize missed topics.
def test_agent_tools_trace_and_pakistan_adaptive_tracks(tmp_path: Path, monkeypatch) -> None:
    from app.services.agent_tools import DictionaryToolResult

    # @purpose: Stubs external dictionary HTTP call for instant offline test determinism.
    # @inputs_outputs: Accepts `(db_path, normalized_word, lang_key)`; returns `DictionaryToolResult`.
    # @why_built_this_way: Avoids real Wiktionary HTTP traffic inside automated unit tests.
    # @failure_modes: Returns skipped trace when `normalized_word` is empty.
    def fake_dict_tool(db_path: Path, normalized_word: str, lang_key: str) -> DictionaryToolResult:
        return DictionaryToolResult(
            verified_external=bool(normalized_word),
            definition_snippet="Stubbed dictionary headword.",
            source="test-cache",
            trace_step=f"Dictionary Tool [test-cache]: Checked '{normalized_word}'.",
        )

    # @purpose: Stubs Gemini evaluation rejecting a cliché/abbreviation on first attempt so Coach Memory flags the category.
    # @inputs_outputs: Accepts router kwargs; returns `GeminiSpeechEvaluation`.
    # @why_built_this_way: Triggers `update_learner_memory_tool` miss tracking deterministically.
    # @failure_modes: None.
    def fake_eval(**kwargs) -> GeminiSpeechEvaluation:
        return GeminiSpeechEvaluation(
            transcript="good",
            is_valid=False,
            is_dictionary_word=True,
            is_abbreviation=False,
            in_google_search=True,
            google_search_rarity=10,
            normalized_word="",
            dictionary_definition="",
            pronunciation_feedback="Try 'meticulous' instead.",
            word_fun_fact="'Meticulous' comes from Latin 'metus'.",
            reason="Did not fit prompt.",
        )

    monkeypatch.setattr("app.routers.speech.verify_dictionary_headword_tool", fake_dict_tool)
    monkeypatch.setattr("app.routers.speech.evaluate_with_gemini", fake_eval)

    client = make_test_client(tmp_path)

    pk_run1 = client.get(
        "/api/daily",
        params={"date": "2026-12-03", "player_id": "pk-student", "run_seed": "r1", "track": "pk_career"},
    ).json()
    assert pk_run1["track"] == "pk_career"
    first_q = pk_run1["questions"][0]

    eval_res = client.post(
        "/api/evaluate-speech",
        data={
            "target_language": "English",
            "prompt_id": first_q["prompt_id"],
            "prompt_text": first_q["prompt_text"],
            "category": first_q["category"],
            "input_mode": "text",
            "text_answer": "good",
            "player_id": "pk-student",
            "display_name": "Ayesha",
            "is_daily": "true",
            "challenge_date": "2026-12-03",
            "question_index": "0",
        },
    ).json()

    assert len(eval_res["agent_trace"]) == 4
    assert any("Coach Memory Tool" in step for step in eval_res["agent_trace"])

    # Next run on `pk_career` adapts by placing the missed category in `adaptive_focus_categories` and Q1!
    pk_run2 = client.get(
        "/api/daily",
        params={"date": "2026-12-03", "player_id": "pk-student", "run_seed": "r2", "track": "pk_career"},
    ).json()
    assert first_q["category"] in pk_run2["adaptive_focus_categories"]
    assert pk_run2["questions"][0]["category"] == first_q["category"]
