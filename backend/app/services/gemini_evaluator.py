import httpx
from google import genai
from google.genai import errors as genai_errors
from google.genai import types

from app.config import Settings
from app.models.schemas import GeminiSpeechEvaluation
from app.services.normalizer import (
    clean_audio_mime_type,
    is_likely_abbreviation,
    normalize_language_key,
    normalize_word,
)

LANGUAGE_NAMES: dict[str, str] = {
    "en": "English",
    "ur": "Urdu",
    "pa": "Punjabi",
    "ps": "Pashto",
    "sd": "Sindhi",
    "skr": "Saraiki",
    "es": "Spanish",
    "fr": "French",
    "ja": "Japanese",
    "de": "German",
    "ko": "Korean",
    "zh": "Mandarin Chinese",
    "ar": "Arabic",
    "hi": "Hindi",
    "it": "Italian",
    "pt": "Portuguese",
    "tr": "Turkish",
    "ru": "Russian",
    "id": "Indonesian",
    "nl": "Dutch",
    "sw": "Swahili",
}


# @purpose: Custom exception raised when the Gemini API cannot complete an evaluation cleanly.
# @inputs_outputs: Stores a safe human-readable error message suitable for HTTP 502/504 responses.
# @why_built_this_way: Wrapping SDK-specific exceptions prevents internal stack traces or third-party SDK details from leaking directly to browser clients.
# @failure_modes: Always carries a non-empty descriptive message for FastAPI error handlers.
class GeminiEvaluationError(Exception):
    pass


# @purpose: Status codes that mean the model was momentarily unavailable rather than the request being wrong.
_RETRYABLE_STATUS_CODES: frozenset[int] = frozenset({500, 502, 503, 504})

# @purpose: Transport-level failures (socket timeouts, dropped connections) that are worth one fresh attempt.
_RETRYABLE_EXCEPTION_TYPES: tuple[type[BaseException], ...] = (
    TimeoutError,
    ConnectionError,
    httpx.TimeoutException,
    httpx.TransportError,
)


# @purpose: Decides whether a failed Gemini call may be retried on the fallback model.
# @inputs_outputs: Takes the caught `exc`; returns `True` only for 5xx responses and timeouts/connection failures.
# @why_built_this_way: Only an unavailable upstream justifies a second attempt. Retrying a 429 (quota exhausted), a 401/403 (bad or unauthorised key) or a 400 (malformed request) on the fallback model would double the billed calls, hide the real cause behind a generic error, and — under the Gemini API terms — spend quota the account does not have.
# @failure_modes: Errors that are not recognised as transient are treated as permanent, which fails the round immediately rather than silently masking the problem.
def is_retryable_gemini_error(exc: BaseException) -> bool:
    if isinstance(exc, genai_errors.APIError):
        code = getattr(exc, "code", None)
        return isinstance(code, int) and code in _RETRYABLE_STATUS_CODES
    return isinstance(exc, _RETRYABLE_EXCEPTION_TYPES)


# @purpose: Resolves a canonical language key or free-text language input into a clear human-readable name for Gemini.
# @inputs_outputs: Takes `target_language` (str); returns `(lang_key, display_name)` tuple.
# @why_built_this_way: Supporting open-world languages requires mapping short ISO codes (`"ur"` -> `"Urdu"`) while preserving custom user-typed names (`"tagalog"` -> `"Tagalog"`) so Gemini knows exactly which language to grade.
# @failure_modes: Falls back cleanly to `"Spanish"` if blank input is supplied.
def resolve_language_display(target_language: str) -> tuple[str, str]:
    lang_key = normalize_language_key(target_language)
    if lang_key in LANGUAGE_NAMES:
        return lang_key, LANGUAGE_NAMES[lang_key]
    return lang_key, lang_key.title()


# @purpose: Builds a strict evaluation prompt requiring dictionary words, banning abbreviations, and scoring model-judged search-association rarity (10-100).
# @inputs_outputs: Takes `prompt_text` (str), `target_language` (str), and `input_mode` (`"voice"` or `"text"`); returns prompt string.
# @why_built_this_way: Because every player receives different randomized questions on their 10-question run, grading rarity on one estimated search-association scale (`10` if absent or the top-1 obvious answer; `100` for the rarest valid dictionary word) puts every question on an equal scale. The prompt states plainly that the model cannot browse, so the score is never presented as a live search.
# @failure_modes: Any custom language name passes cleanly through `resolve_language_display` without `KeyError`.
def build_evaluation_prompt(prompt_text: str, target_language: str, input_mode: str) -> str:
    lang_key, lang_name = resolve_language_display(target_language)
    mode_instruction = (
        "Listen carefully to the attached audio clip. Tolerate non-native learner accents if the intended target-language word is recognizable. "
        "If the clip is silent, static, or contains no recognizable speech, set `is_valid` to false and `transcript` to empty string."
        if input_mode == "voice"
        else (
            "Inspect the learner's typed answer below. Accept native script OR standard phonetic romanization/transliteration of the target language, "
            "and offer a helpful pronunciation/script tip."
        )
    )

    return (
        f"You are the referee in a competitive language vocabulary game.\n"
        f"Target language: {lang_name} ({lang_key}).\n"
        f"Question prompt: \"{prompt_text}\"\n"
        f"{mode_instruction}\n\n"
        "Strict Grading & Google-Search Rarity Rules:\n"
        "1. `transcript`: Exact word/phrase spoken (or typed), or empty string if silent/noise.\n"
        f"2. DICTIONARY REQUIREMENT (`is_dictionary_word`): Must be True ONLY if the word is an authentic, standard dictionary headword in {lang_name}. Reject invented words, gibberish, proper brand names, or wrong-language answers.\n"
        f"3. NO ABBREVIATIONS (`is_abbreviation`): Set to True if the user used ANY abbreviation, acronym, initialism, or clipped shorthand (e.g., 'TV', 'AC', 'PC', 'fridge', 'tele', 'bici', 'mic'). Abbreviations are strictly banned and MUST have `is_valid = false`.\n"
        f"4. SEARCH-ASSOCIATION RARITY (`in_google_search` & `google_search_rarity`): You cannot browse the web; estimate how commonly this {lang_name} word co-occurs with \"{prompt_text}\" in real search results, using only your training knowledge:\n"
        "   - If you judge the word is not genuinely associated with this question topic, set `in_google_search = false` and `google_search_rarity = 10` (lowest XP).\n"
        "   - Otherwise set `in_google_search = true` and score `google_search_rarity` from 15 (the first obvious answer, e.g. 'spoon' or 'umbrella') up to 100 (the rarest real dictionary word that genuinely answers the prompt).\n"
        "   - This is an estimate, not a search. Never state or imply that you looked anything up online.\n"
        f"5. `is_valid`: True ONLY when `is_dictionary_word` is True, `is_abbreviation` is False, and the word is in {lang_name} and relevant to the prompt.\n"
        f"6. `normalized_word`: Canonical singular dictionary form in {lang_name}'s standard script without leading articles; empty string if invalid.\n"
        "7. `dictionary_definition`: Concise 1-line English dictionary definition of the word.\n"
        "8. `pronunciation_feedback`: 1 brief, encouraging coaching tip on pronunciation.\n"
        f"9. `word_fun_fact`: 1-2 sentences sharing the word's literal meaning AND etymology/origin in {lang_name}.\n"
        "10. `reason`: Explain why the word was accepted/rejected and how rare you judge it to be for this prompt (frame it as an estimate, not a live search)."
    )


# @purpose: Executes a single bounded-timeout `generate_content` call against a specific Gemini model.
# @inputs_outputs: Takes `client`, `model_name`, `contents`, and `timeout_seconds`; returns `GeminiSpeechEvaluation`.
# @why_built_this_way: Isolating the raw SDK call with an explicit millisecond `HttpOptions(timeout=...)` prevents hung upstream calls from exceeding the browser's 25-second `AbortController` window.
# @failure_modes: Raises SDK exceptions or `ValueError` if neither `response.parsed` nor valid JSON text is returned.
def _call_gemini_once(
    client: genai.Client,
    model_name: str,
    contents: list,
    timeout_seconds: float,
) -> GeminiSpeechEvaluation:
    response = client.models.generate_content(
        model=model_name,
        contents=contents,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=GeminiSpeechEvaluation,
            temperature=0.1,
            http_options=types.HttpOptions(timeout=int(timeout_seconds * 1000)),
        ),
    )

    parsed = getattr(response, "parsed", None)
    if parsed is not None:
        return parsed

    raw_text = getattr(response, "text", "") or ""
    if not raw_text:
        raise ValueError("Gemini returned an empty evaluation response.")
    return GeminiSpeechEvaluation.model_validate_json(raw_text)


# @purpose: Evaluates a spoken audio blob or typed fallback text using Gemini and enforces dictionary-only + anti-abbreviation rules.
# @inputs_outputs: Takes `settings`, `target_language`, `prompt_text`, `input_mode`, and either `audio_bytes` + `audio_mime_type` or `text_answer`; returns `GeminiSpeechEvaluation`.
# @why_built_this_way: Combining Gemini's semantic dictionary/Google-rarity judgment with deterministic server-side `is_likely_abbreviation()` guarantees abbreviations can never sneak into the 100-rarity tier.
# @failure_modes: Raises `GeminiEvaluationError` if `GEMINI_API_KEY` is missing, audio is empty, or the models fail (the fallback model is only tried after a 5xx or a timeout).
def evaluate_with_gemini(
    *,
    settings: Settings,
    target_language: str,
    prompt_text: str,
    input_mode: str,
    audio_bytes: bytes | None = None,
    audio_mime_type: str | None = None,
    text_answer: str | None = None,
) -> GeminiSpeechEvaluation:
    if not settings.gemini_api_key:
        raise GeminiEvaluationError("GEMINI_API_KEY is not configured on the backend server.")

    lang_key, _ = resolve_language_display(target_language)
    instruction = build_evaluation_prompt(
        prompt_text=prompt_text,
        target_language=lang_key,
        input_mode=input_mode,
    )

    if input_mode == "voice":
        if not audio_bytes:
            raise GeminiEvaluationError("Audio payload was empty.")
        clean_mime = clean_audio_mime_type(audio_mime_type)
        contents = [
            types.Part.from_bytes(data=audio_bytes, mime_type=clean_mime),
            instruction,
        ]
    else:
        contents = [f"{instruction}\n\nLearner typed answer: \"{text_answer or ''}\""]

    client = genai.Client(api_key=settings.gemini_api_key)
    models_to_try = [settings.gemini_model]
    if settings.gemini_fallback_model and settings.gemini_fallback_model != settings.gemini_model:
        models_to_try.append(settings.gemini_fallback_model)

    last_exc: Exception | None = None
    parsed: GeminiSpeechEvaluation | None = None
    last_model_index = len(models_to_try) - 1
    for model_index, model_name in enumerate(models_to_try):
        try:
            parsed = _call_gemini_once(
                client=client,
                model_name=model_name,
                contents=contents,
                timeout_seconds=settings.request_timeout_seconds,
            )
            break
        except Exception as exc:
            last_exc = exc
            # Only fall back when the model itself was unavailable. A quota,
            # auth or malformed-request error would fail the same way on the
            # fallback model, so retrying would just burn a second call.
            if model_index == last_model_index or not is_retryable_gemini_error(exc):
                break

    if parsed is None:
        raise GeminiEvaluationError(f"Gemini evaluation request failed: {last_exc}") from last_exc

    abbrev_detected = parsed.is_abbreviation or is_likely_abbreviation(
        text_answer or parsed.transcript,
        parsed.normalized_word,
    )
    dict_ok = bool(parsed.is_dictionary_word) and not abbrev_detected
    final_valid = bool(parsed.is_valid) and dict_ok
    normalized = normalize_word(parsed.normalized_word, lang_key) if final_valid else ""

    reason_text = parsed.reason.strip()
    if abbrev_detected and "abbreviation" not in reason_text.lower():
        reason_text = "Rejected: Abbreviations and acronyms are not allowed—use the full dictionary word."
    elif not parsed.is_dictionary_word and "dictionary" not in reason_text.lower():
        reason_text = f"Rejected: '{parsed.transcript}' is not a standard dictionary word in the target language."

    return GeminiSpeechEvaluation(
        transcript=parsed.transcript.strip(),
        is_valid=final_valid,
        is_dictionary_word=bool(parsed.is_dictionary_word),
        is_abbreviation=abbrev_detected,
        in_google_search=bool(parsed.in_google_search),
        google_search_rarity=max(0, min(100, int(parsed.google_search_rarity))),
        normalized_word=normalized,
        dictionary_definition=parsed.dictionary_definition.strip(),
        pronunciation_feedback=parsed.pronunciation_feedback.strip(),
        word_fun_fact=parsed.word_fun_fact.strip(),
        reason=reason_text,
    )
