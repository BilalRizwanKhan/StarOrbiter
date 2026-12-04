import re
import unicodedata

LEADING_ARTICLES: dict[str, tuple[str, ...]] = {
    "en": ("the ", "a ", "an "),
    "english": ("the ", "a ", "an "),
    "es": ("el ", "la ", "los ", "las ", "un ", "una ", "unos ", "unas "),
    "spanish": ("el ", "la ", "los ", "las ", "un ", "una ", "unos ", "unas "),
    "fr": ("l'", "l’", "le ", "la ", "les ", "un ", "une ", "des "),
    "french": ("l'", "l’", "le ", "la ", "les ", "un ", "une ", "des "),
    "de": ("der ", "die ", "das ", "ein ", "eine ", "einen ", "einem ", "einer "),
    "german": ("der ", "die ", "das ", "ein ", "eine ", "einen ", "einem ", "einer "),
    "it": ("il ", "lo ", "la ", "i ", "gli ", "le ", "un ", "uno ", "una ", "l'", "l’"),
    "italian": ("il ", "lo ", "la ", "i ", "gli ", "le ", "un ", "uno ", "una ", "l'", "l’"),
    "pt": ("o ", "a ", "os ", "as ", "um ", "uma ", "uns ", "umas "),
    "portuguese": ("o ", "a ", "os ", "as ", "um ", "uma ", "uns ", "umas "),
    "nl": ("de ", "het ", "een "),
    "dutch": ("de ", "het ", "een "),
    "ar": ("ال",),
    "arabic": ("ال",),
}

LANGUAGE_ALIASES: dict[str, str] = {
    "english": "en",
    "spanish": "es",
    "español": "es",
    "french": "fr",
    "français": "fr",
    "japanese": "ja",
    "日本語": "ja",
    "german": "de",
    "deutsch": "de",
    "korean": "ko",
    "한국어": "ko",
    "chinese": "zh",
    "mandarin": "zh",
    "中文": "zh",
    "arabic": "ar",
    "العربية": "ar",
    "hindi": "hi",
    "हिन्दी": "hi",
    "urdu": "ur",
    "اردو": "ur",
    "punjabi": "pa",
    "پنجابی": "pa",
    "pashto": "ps",
    "پښتو": "ps",
    "sindhi": "sd",
    "سنڌي": "sd",
    "saraiki": "skr",
    "سرائیکی": "skr",
    "italian": "it",
    "portuguese": "pt",
    "turkish": "tr",
    "russian": "ru",
    "indonesian": "id",
    "dutch": "nl",
    "swahili": "sw",
}

COMMON_ABBREVIATIONS: frozenset[str] = frozenset(
    {
        "tv",
        "t.v.",
        "a/c",
        "ac",
        "pc",
        "cd",
        "dvd",
        "usb",
        "gps",
        "atm",
        "vip",
        "diy",
        "faq",
        "asap",
        "fridge",
        "mic",
        "bici",
        "tele",
        "ordi",
        "refri",
        "kuli",
    }
)

SUPPORTED_AUDIO_MIME_PREFIXES = (
    "audio/webm",
    "audio/ogg",
    "audio/mp4",
    "audio/mpeg",
    "audio/wav",
    "audio/aac",
)


# @purpose: Normalizes any preset ISO code or user-typed language name into a canonical lowercase key.
# @inputs_outputs: Takes `raw_language` (str); returns canonical key (e.g., `"es"`, `"ur"`, or `"tagalog"`).
# @why_built_this_way: Allowing players to type any language in the world means two players typing `"Urdu"` and `"urdu"` (or picking `"ur"` from the menu) must map to the exact same language key.
# @failure_modes: Blank or punctuation-only strings default safely to `"es"` so empty language fields cannot corrupt SQLite keys.
def normalize_language_key(raw_language: str | None) -> str:
    if not raw_language:
        return "es"
    cleaned = unicodedata.normalize("NFKC", raw_language).strip().casefold()
    cleaned = re.sub(r"\s+", " ", cleaned)
    cleaned = re.sub(r"[^\w\s-]", "", cleaned, flags=re.UNICODE).strip()
    if not cleaned:
        return "es"
    return LANGUAGE_ALIASES.get(cleaned, cleaned[:40])


# @purpose: Strips codec parameters (such as `;codecs=opus`) from browser `MediaRecorder` MIME strings.
# @inputs_outputs: Takes `raw_mime` (str or None); returns a clean base MIME string such as `"audio/webm"`.
# @why_built_this_way: Browsers attach `;codecs=opus` to `Blob.type`, which can trigger `400 INVALID_ARGUMENT` from Gemini's inline audio parser; normalizing to the base MIME type avoids cross-browser upload failures.
# @failure_modes: Empty or unsupported MIME strings fall back to `"audio/webm"` so non-standard browser strings do not crash inline upload construction.
def clean_audio_mime_type(raw_mime: str | None) -> str:
    if not raw_mime:
        return "audio/webm"
    base_mime = raw_mime.split(";", 1)[0].strip().lower()
    if any(base_mime.startswith(prefix) for prefix in SUPPORTED_AUDIO_MIME_PREFIXES):
        return base_mime
    return "audio/webm"


# @purpose: Detects deterministic structural abbreviations, acronyms, or clipped words before scoring.
# @inputs_outputs: Takes `raw_text` (`str | None`) and `normalized_word` (`str | None`); returns `True` if the input is an abbreviation/acronym, else `False`.
# @why_built_this_way: Players might try to game the 100-rarity score by typing acronyms (`"TV"`, `"A/C"`, `"GPS"`) or clipped slang (`"tele"`, `"fridge"`). Checking structural patterns server-side backs up Gemini's `is_abbreviation` check deterministically.
# @failure_modes: Preserves single-character CJK ideographs (such as Japanese/Chinese `"傘"` or `"月"`) by only flagging 1-character strings when they are ASCII Latin letters.
def is_likely_abbreviation(raw_text: str | None, normalized_word: str | None = None) -> bool:
    for candidate in (raw_text or "", normalized_word or ""):
        stripped = unicodedata.normalize("NFKC", candidate).strip()
        if not stripped:
            continue
        lower = stripped.casefold()
        if lower in COMMON_ABBREVIATIONS:
            return True
        if re.search(r"\b[a-z]\.[a-z]\.?", lower):
            return True
        if "/" in stripped and len(stripped) <= 5:
            return True
        if stripped.isascii() and len(stripped) == 1 and stripped.isalpha():
            return True
        if stripped.isascii() and len(stripped) <= 4 and stripped.isupper() and stripped.isalpha():
            return True
    return False


# @purpose: Normalizes a target-language answer server-side into a canonical dictionary key.
# @inputs_outputs: Takes `raw_word` (str) and `target_language` (str); returns normalized lowercase string.
# @why_built_this_way: Relying solely on LLM casing or spacing would let `"La Cuchara"`, `"cuchara!"`, and `"cuchara"` split into separate buckets; deterministic server-side normalization guarantees fair counting across any script.
# @failure_modes: Returns `""` cleanly for blank/None input and preserves non-Latin scripts (Arabic, Urdu, Devanagari, Kana/Kanji, Hangul) via Unicode NFKC normalization instead of ASCII stripping.
def normalize_word(raw_word: str | None, target_language: str) -> str:
    if not raw_word:
        return ""

    text = unicodedata.normalize("NFKC", raw_word).strip().casefold()
    text = re.sub(r"^[^\w]+|[^\w]+$", "", text, flags=re.UNICODE)
    text = re.sub(r"\s+", " ", text).strip()

    lang_key = normalize_language_key(target_language)
    for article in LEADING_ARTICLES.get(lang_key, ()):
        if text.startswith(article) and len(text) > len(article):
            text = text[len(article) :].strip()
            break

    return text
