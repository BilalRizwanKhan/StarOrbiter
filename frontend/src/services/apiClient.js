const REQUEST_TIMEOUT_MS = 25000;
const PLAYER_STORAGE_KEY = 'starorbiter_player_id';
const DISPLAY_NAME_STORAGE_KEY = 'starorbiter_display_name';
const PULSE_PREF_STORAGE_KEY = 'starorbiter_pulse_enabled';
const AGE_CONFIRM_STORAGE_KEY = 'starorbiter_age_confirmed';

/**
 * @purpose Reads the player's saved photosensitivity / red-pulse preference on load.
 * @inputs_outputs Takes no inputs; returns boolean (`true` when pulsing is allowed, `false` when Safe Mode is active).
 * @why_built_this_way Persisting the epilepsy-safety toggle in `localStorage` and honoring OS `prefers-reduced-motion` ensures photosensitive players never have to disable flashing twice across refreshes.
 * @failure_modes Defaults safely to `true` (or `false` when `prefers-reduced-motion` is set) if `localStorage` is blocked.
 */
export function getInitialPulsePreference() {
  try {
    const saved = window.localStorage.getItem(PULSE_PREF_STORAGE_KEY);
    if (saved === 'false') {
      return false;
    }
    if (saved === 'true') {
      return true;
    }
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

/**
 * @purpose Persists the player's red-pulse ON/OFF accessibility setting in `localStorage`.
 * @inputs_outputs Takes `enabled` (boolean); stores `'true'` or `'false'` and returns `Boolean(enabled)`.
 * @why_built_this_way Saving immediately on click guarantees the preference survives browser reloads and future daily runs.
 * @failure_modes Ignores storage quota/privacy exceptions so toggling never crashes the UI.
 */
export function savePulsePreference(enabled) {
  const nextVal = Boolean(enabled);
  try {
    window.localStorage.setItem(PULSE_PREF_STORAGE_KEY, nextVal ? 'true' : 'false');
  } catch {
    // Ignore storage write errors in private browsing modes.
  }
  return nextVal;
}

/**
 * @purpose Reads whether this browser has already confirmed the 18+ requirement.
 * @inputs_outputs Takes no inputs; returns boolean.
 * @why_built_this_way The Gemini API Additional Terms restrict the API to adults, so the confirmation is stored once per browser instead of being asked before every round.
 * @failure_modes Returns `false` when `localStorage` is blocked, so the gate is shown again rather than assuming consent.
 */
export function getAgeConfirmed() {
  try {
    return window.localStorage.getItem(AGE_CONFIRM_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * @purpose Persists the 18+ confirmation so the gate is not reshown on this browser.
 * @inputs_outputs Takes no inputs; stores `'true'` and returns `true`.
 * @why_built_this_way The caller only writes this after an explicit click on the 18+ button, so a stored value always means a real confirmation.
 * @failure_modes Ignores storage quota/privacy errors; the player simply re-confirms on reload.
 */
export function saveAgeConfirmed() {
  try {
    window.localStorage.setItem(AGE_CONFIRM_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage write errors in private browsing modes.
  }
  return true;
}

/**
 * @purpose Retrieves or generates a stable local player ID for XP, streak, and Daily Leaderboard persistence.
 * @inputs_outputs Takes no inputs; returns a non-empty player identifier string.
 * @why_built_this_way Giving each browser its own persistent ID in `localStorage` lets multiple players track independent streaks and daily ranks without building login screens.
 * @failure_modes Falls back cleanly to `'default-player'` if `localStorage` is unavailable or blocked.
 */
export function getOrCreatePlayerId() {
  try {
    const existing = window.localStorage.getItem(PLAYER_STORAGE_KEY);
    if (existing && existing.trim()) {
      return existing;
    }
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `player-${crypto.randomUUID().slice(0, 8)}`
        : 'default-player';
    window.localStorage.setItem(PLAYER_STORAGE_KEY, generated);
    return generated;
  } catch {
    return 'default-player';
  }
}

/**
 * @purpose Retrieves or creates a default nickname displayed on the Daily Ranking Leaderboard.
 * @inputs_outputs Takes `playerId` (string); returns stored nickname string (e.g., `'Explorer-4f2a'`).
 * @why_built_this_way Pre-filling a friendly default handle lets players appear on the Daily Leaderboard immediately while allowing instant edits in the header.
 * @failure_modes Returns `'Explorer'` if `localStorage` access throws in restricted privacy modes.
 */
export function getOrCreateDisplayName(playerId = '') {
  try {
    const saved = window.localStorage.getItem(DISPLAY_NAME_STORAGE_KEY);
    if (saved && saved.trim()) {
      return saved.trim().slice(0, 24);
    }
    const suffix = (playerId || '').slice(-4) || '01';
    const fallback = `Explorer-${suffix}`;
    window.localStorage.setItem(DISPLAY_NAME_STORAGE_KEY, fallback);
    return fallback;
  } catch {
    return 'Explorer';
  }
}

/**
 * @purpose Saves an updated player nickname to `localStorage`.
 * @inputs_outputs Takes `displayName` (string); persists trimmed 24-char string and returns it.
 * @why_built_this_way Persisting nickname edits locally ensures subsequent daily answers automatically reflect the player's chosen handle.
 * @failure_modes Silently ignores storage quota/privacy errors and returns the cleaned string.
 */
export function saveDisplayName(displayName) {
  const cleaned = (displayName || '').slice(0, 24);
  try {
    window.localStorage.setItem(DISPLAY_NAME_STORAGE_KEY, cleaned);
  } catch {
    // Ignore storage write errors in private browsing modes.
  }
  return cleaned;
}

/**
 * @purpose Maps a browser audio MIME type to a clean file extension for multipart upload metadata.
 * @inputs_outputs Takes `mimeType` (string); returns `'webm'`, `'ogg'`, or `'m4a'`.
 * @why_built_this_way Providing a matching filename extension in `FormData.append` helps server logs and audio parsers identify the container cleanly across Chrome, Firefox, and Safari.
 * @failure_modes Unknown or empty MIME strings default safely to `'webm'`.
 */
export function extensionFromMime(mimeType) {
  const lower = (mimeType || '').toLowerCase();
  if (lower.includes('ogg')) {
    return 'ogg';
  }
  if (lower.includes('mp4') || lower.includes('m4a')) {
    return 'm4a';
  }
  return 'webm';
}

/**
 * @purpose Submits a captured voice Blob or noisy-room typed text to `POST /api/evaluate-speech`.
 * @inputs_outputs Expects `{ targetLanguage, promptId, promptText, inputMode, playerId, displayName, isDaily, challengeDate, questionIndex, audioBlob, mimeType, textAnswer }`; resolves to evaluation + fun fact + rarity + cumulative daily XP JSON.
 * @why_built_this_way Including `question_index` (`0..9`) lets the backend accumulate Total Daily XP across all 10 daily questions in a single round-trip.
 * @failure_modes Enforces a 25-second `AbortController` timeout, surfaces FastAPI JSON `detail` errors, and throws readable `Error` instances on network failure.
 */
export async function evaluateSubmission({
  targetLanguage,
  promptId,
  promptText,
  category = 'General',
  inputMode,
  playerId = 'default-player',
  displayName = 'Explorer',
  isDaily = false,
  challengeDate = '',
  questionIndex = 0,
  audioBlob = null,
  mimeType = '',
  textAnswer = '',
}) {
  const formData = new FormData();
  formData.append('target_language', targetLanguage);
  formData.append('prompt_id', promptId);
  formData.append('prompt_text', promptText);
  formData.append('category', category || 'General');
  formData.append('input_mode', inputMode);
  formData.append('player_id', playerId);
  formData.append('display_name', displayName || 'Explorer');
  formData.append('is_daily', isDaily ? 'true' : 'false');
  formData.append('question_index', String(questionIndex));
  if (challengeDate) {
    formData.append('challenge_date', challengeDate);
  }

  if (inputMode === 'voice') {
    if (!audioBlob) {
      throw new Error('No recorded audio was found to evaluate.');
    }
    const ext = extensionFromMime(mimeType || audioBlob.type);
    formData.append('audio_file', audioBlob, `answer.${ext}`);
  } else {
    formData.append('text_answer', textAnswer);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch('/api/evaluate-speech', {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const detail = payload?.detail || `Server responded with status ${response.status}.`;
      throw new Error(detail);
    }
    return payload;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Evaluation timed out after 25 seconds. Please try again.');
    }
    if (err instanceof TypeError) {
      throw new Error('Cannot reach backend API. Make sure FastAPI is running on port 8000.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * @purpose Reports a 25-second question timer expiration to `POST /api/daily/timeout`.
 * @inputs_outputs Expects `{ playerId, displayName, isDaily, challengeDate, questionIndex }`; resolves to `{ xp, streak, best_streak, rounds_played, daily_rank }`.
 * @why_built_this_way Synchronizes streak resets and 0-XP question attempts with SQLite when the player runs out of time.
 * @failure_modes Throws an `Error` if the backend request fails.
 */
export async function reportQuestionTimeout({
  playerId = 'default-player',
  displayName = 'Explorer',
  isDaily = true,
  challengeDate = '',
  questionIndex = 0,
}) {
  const response = await fetch('/api/daily/timeout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      player_id: playerId,
      display_name: displayName || 'Explorer',
      is_daily: Boolean(isDaily),
      challenge_date: challengeDate || null,
      question_index: questionIndex,
    }),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || 'Failed to record timer expiration.');
  }
  return payload;
}

/**
 * @purpose Fetches a personalized 10-question Daily Challenge set for a specific player and run seed from `GET /api/daily`.
 * @inputs_outputs Takes `playerId` (string) and `runSeed` (string); resolves to `{ challenge_date, run_seed, time_limit_seconds, total_questions, questions, ... }`.
 * @why_built_this_way Passing `playerId` and a fresh `runSeed` gives every player—and every new 10-question run—a different set of questions while Google-Search rarity keeps leaderboard ranking fair.
 * @failure_modes Throws a readable `Error` if the backend fails or is unreachable.
 */
export async function fetchDailyChallenge(
  playerId = 'default-player',
  runSeed = 'default',
  track = 'classic',
) {
  const params = new URLSearchParams();
  if (playerId) {
    params.set('player_id', playerId);
  }
  if (runSeed) {
    params.set('run_seed', runSeed);
  }
  if (track) {
    params.set('track', track);
  }
  const response = await fetch(`/api/daily?${params.toString()}`);
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || 'Failed to load today’s daily questions.');
  }
  return payload;
}

/**
 * @purpose Fetches today's cumulative Total-XP Daily Ranking Leaderboard from `GET /api/leaderboard`.
 * @inputs_outputs Takes `playerId` (string) and optional `challengeDate` (`YYYY-MM-DD`); resolves to `{ challenge_date, entries, player_rank, player_daily_xp, total_participants }`.
 * @why_built_this_way Fetching both top `entries` and `player_daily_xp` lets the sidebar update live after every single question in the 10-question run.
 * @failure_modes Throws an `Error` if the leaderboard request fails.
 */
export async function fetchDailyLeaderboard(playerId, challengeDate = '') {
  const params = new URLSearchParams();
  if (playerId) {
    params.set('player_id', playerId);
  }
  if (challengeDate) {
    params.set('date', challengeDate);
  }
  const response = await fetch(`/api/leaderboard?${params.toString()}`);
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || 'Failed to load daily leaderboard.');
  }
  return payload;
}

/**
 * @purpose Fetches the player's persisted XP and streak counters from `GET /api/progress`.
 * @inputs_outputs Takes `playerId` (string); resolves to `{ player_id, xp, streak, best_streak, rounds_played }`.
 * @why_built_this_way Hydrating HUD stats on mount keeps Duolingo-style streaks persistent across page refreshes.
 * @failure_modes Throws an `Error` if the backend is offline or returns a non-OK status.
 */
export async function fetchPlayerProgress(playerId) {
  const url = `/api/progress?player_id=${encodeURIComponent(playerId)}`;
  const response = await fetch(url);
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || 'Failed to load player progress.');
  }
  return payload;
}

/**
 * @purpose Resets a player's XP and streak counters on the backend via `POST /api/progress/reset`.
 * @inputs_outputs Takes `playerId` (string); resolves to zeroed `{ player_id, xp, streak, best_streak, rounds_played }`.
 * @why_built_this_way Lets presenters start a fresh run for buildathon demos without wiping crowd word counts.
 * @failure_modes Throws a readable `Error` if the reset request fails.
 */
export async function resetPlayerProgress(playerId) {
  const url = `/api/progress/reset?player_id=${encodeURIComponent(playerId)}`;
  const response = await fetch(url, { method: 'POST' });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || 'Failed to reset player progress.');
  }
  return payload;
}
