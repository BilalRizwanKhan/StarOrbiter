export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English (Career)', nativeName: 'English' },
  { code: 'ur', label: 'Urdu', nativeName: 'اردو' },
  { code: 'pa', label: 'Punjabi', nativeName: 'پنجابی' },
  { code: 'ps', label: 'Pashto', nativeName: 'پښتو' },
  { code: 'sd', label: 'Sindhi', nativeName: 'سنڌي' },
  { code: 'skr', label: 'Saraiki', nativeName: 'سرائیکی' },
  { code: 'es', label: 'Spanish', nativeName: 'Español' },
  { code: 'fr', label: 'French', nativeName: 'Français' },
  { code: 'ja', label: 'Japanese', nativeName: '日本語' },
  { code: 'de', label: 'German', nativeName: 'Deutsch' },
  { code: 'ko', label: 'Korean', nativeName: '한국어' },
  { code: 'zh', label: 'Mandarin Chinese', nativeName: '中文' },
  { code: 'ar', label: 'Arabic', nativeName: 'العربية' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'it', label: 'Italian', nativeName: 'Italiano' },
  { code: 'pt', label: 'Portuguese', nativeName: 'Português' },
  { code: 'tr', label: 'Turkish', nativeName: 'Türkçe' },
  { code: 'ru', label: 'Russian', nativeName: 'Русский' },
  { code: 'id', label: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'nl', label: 'Dutch', nativeName: 'Nederlands' },
  { code: 'sw', label: 'Swahili', nativeName: 'Kiswahili' },
  { code: 'custom', label: 'Any Other Language…', nativeName: 'Type any' },
];

export const GAME_TRACKS = [
  {
    id: 'classic',
    label: 'Classic Global',
    badge: 'WORLD #10',
    description: 'Everyday open-ended categories in any language.',
  },
  {
    id: 'pk_career',
    label: 'PK Career & Freelance',
    badge: 'PAKISTAN PRO',
    description: 'Interview, client-pitch and freelance vocabulary for working professionals.',
  },
  {
    id: 'pk_heritage',
    label: 'Desi & Heritage',
    badge: 'LOCAL PK',
    description: 'Bazaars, monsoon, cuisine, cricket & crafts across Pakistani languages.',
  },
];

export const SAMPLE_PROMPTS = [
  {
    id: 'kitchen-appliance',
    category: 'Home & Kitchen',
    prompt: 'Name something you find in a kitchen.',
    rarityHint: 'Common answers score low; specific tools or rare appliances score high.',
  },
  {
    id: 'rainy-day',
    category: 'Weather & Daily Life',
    prompt: 'Name something you carry or wear on a rainy day.',
    rarityHint: 'Think beyond "umbrella"—rain boots, poncho, or thermos earn rarity bonuses.',
  },
  {
    id: 'morning-routine',
    category: 'Actions & Habits',
    prompt: 'Name an item you use during your morning routine.',
    rarityHint: 'Speak a single dictionary word clearly (no abbreviations).',
  },
  {
    id: 'street-market',
    category: 'Food & Travel',
    prompt: 'Name a fruit or vegetable you might buy at a market.',
    rarityHint: 'Unexpected produce (e.g., pomegranate, artichoke) beats apples and bananas.',
  },
];

/**
 * @purpose Resolves display metadata and backend language key for either a preset language or a custom typed language.
 * @inputs_outputs Takes `languageCode` (string) and optional `customLanguage` (string); returns `{ code, label, nativeName }`.
 * @why_built_this_way Combining Pakistani + global quick-picks with an open `'custom'` escape hatch lets players answer in any language Gemini understands.
 * @failure_modes If `languageCode === 'custom'` while `customLanguage` is empty, defaults safely to `'en'` until the user types their language name.
 */
export function getLanguageMeta(languageCode, customLanguage = '') {
  if (languageCode === 'custom') {
    const trimmed = (customLanguage || '').trim();
    if (!trimmed) {
      return { code: 'en', label: 'Your Chosen Language', nativeName: 'Custom' };
    }
    return { code: trimmed, label: trimmed, nativeName: 'Custom' };
  }
  const match = SUPPORTED_LANGUAGES.find((lang) => lang.code === languageCode);
  return match || SUPPORTED_LANGUAGES[0];
}

/**
 * @purpose Formats a stored backend language code or custom language key into a clean badge label for the leaderboard.
 * @inputs_outputs Takes `langKey` (string); returns human-readable language name (e.g., `'pa'` -> `'Punjabi'`).
 * @why_built_this_way Daily Leaderboard rows include Pakistani regional codes, ISO codes, and custom typed languages; formatting them uniformly keeps rankings scannable.
 * @failure_modes Empty or non-string values return `'Unknown'` instead of throwing.
 */
export function formatLanguageBadge(langKey) {
  if (!langKey || typeof langKey !== 'string') {
    return 'Unknown';
  }
  const normalized = langKey.trim().toLowerCase();
  const match = SUPPORTED_LANGUAGES.find(
    (lang) => lang.code !== 'custom' && lang.code === normalized,
  );
  if (match) {
    return match.label.replace(' (Career)', '');
  }
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}
