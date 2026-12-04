import { useCallback, useEffect, useState } from 'react';
import { DailyLeaderboardCard } from './components/DailyLeaderboardCard';
import { DailySummaryCard } from './components/DailySummaryCard';
import { EvaluationResultCard } from './components/EvaluationResultCard';
import { HeaderBar } from './components/HeaderBar';
import { PixelWorldCanvas } from './components/PixelWorldCanvas';
import { PromptCard } from './components/PromptCard';
import { TextFallback } from './components/TextFallback';
import { VoiceRecorder } from './components/VoiceRecorder';
import { GAME_TRACKS, getLanguageMeta, SAMPLE_PROMPTS } from './data/samplePrompts';
import { getTimerPulseConfig, useQuestionTimer } from './hooks/useQuestionTimer';
import {
  evaluateSubmission,
  fetchDailyChallenge,
  fetchDailyLeaderboard,
  fetchPlayerProgress,
  getInitialPulsePreference,
  getOrCreateDisplayName,
  getOrCreatePlayerId,
  reportQuestionTimeout,
  resetPlayerProgress,
  saveDisplayName,
  savePulsePreference,
} from './services/apiClient';

const DEFAULT_TIME_LIMIT_SECONDS = 25;

/**
 * @purpose Top-level pixel-art game coordinator uniting Three.js backdrops, 3-Tool Voice Agent evaluation, Pakistan/Global tracks, 25s timer, and Daily Ranking.
 * @inputs_outputs Takes no props; renders the Three.js pixel world, 8-bit arcade hero banner, 2-column laptop / 1-column mobile arena, and Crowdict-style bottom Track/Stage dock.
 * @why_built_this_way Keeping `activeTrack`, `pixelStage`, `dailyChallenge`, and `pulseEnabled` synchronized at the root lets players switch tracks, languages, or pixel worlds anytime without losing their streak or rank.
 * @failure_modes Handles offline startup gracefully, pauses Three.js motion and red pulses when Safe Mode is active, and stops active mic capture on timeout.
 */
export function App() {
  const [playerId] = useState(() => getOrCreatePlayerId());
  const [displayName, setDisplayName] = useState(() =>
    getOrCreateDisplayName(getOrCreatePlayerId()),
  );
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [customLanguage, setCustomLanguage] = useState('');
  const [activeTrack, setActiveTrack] = useState('classic');
  const [pixelStage, setPixelStage] = useState('orbit');
  const [gameMode, setGameMode] = useState('daily');
  const [dailyChallenge, setDailyChallenge] = useState(null);
  const [dailyIndex, setDailyIndex] = useState(0);
  const [dailyResults, setDailyResults] = useState(() => Array(10).fill(null));
  const [isDailyRunStarted, setIsDailyRunStarted] = useState(false);
  const [isDailyRunComplete, setIsDailyRunComplete] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [roundNonce, setRoundNonce] = useState(0);
  const [inputMode, setInputMode] = useState('voice');
  const [leaderboard, setLeaderboard] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [evalError, setEvalError] = useState('');
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [pulseEnabled, setPulseEnabled] = useState(() => getInitialPulsePreference());
  const [progress, setProgress] = useState({ xp: 0, streak: 0, bestStreak: 0 });

  const isDailyMode = gameMode === 'daily';
  const totalDailyQuestions = dailyChallenge?.questions?.length || 10;
  const timeLimitSeconds = dailyChallenge?.time_limit_seconds || DEFAULT_TIME_LIMIT_SECONDS;
  const activeDailyQuestion = dailyChallenge?.questions?.[dailyIndex] || null;
  const practicePrompt = SAMPLE_PROMPTS[practiceIndex % SAMPLE_PROMPTS.length];
  const languageMeta = getLanguageMeta(selectedLanguage, customLanguage);

  const isRoundLocked = Boolean(evaluationResult) || timedOut;
  const isTimerActive = isDailyMode
    ? isDailyRunStarted && !isDailyRunComplete && !isRoundLocked && Boolean(activeDailyQuestion)
    : !isRoundLocked;
  const isTimerPaused = isEvaluating || Boolean(evalError);
  const timerResetKey = `${gameMode}-${activeTrack}-${dailyIndex}-${practiceIndex}-${roundNonce}-${isDailyRunStarted}`;

  useEffect(() => {
    let cancelled = false;

    /**
     * @purpose Hydrates the player's adaptive 10-question deck, Daily Leaderboard, and persisted XP/streak on mount or track change.
     * @inputs_outputs Takes no inputs; updates `dailyChallenge`, `leaderboard`, and `progress`.
     * @why_built_this_way Re-fetching `/api/daily` when `activeTrack` changes immediately deals a fresh 10-question set from `Classic`, `PK Career & Freelance`, or `Desi & Heritage`.
     * @failure_modes Guards state updates with `cancelled` on unmount.
     */
    async function loadInitialGameData() {
      const initialSeed = `run-${Date.now()}`;
      const [dailyRes, boardRes, progRes] = await Promise.allSettled([
        fetchDailyChallenge(playerId, initialSeed, activeTrack),
        fetchDailyLeaderboard(playerId),
        fetchPlayerProgress(playerId),
      ]);

      if (cancelled) {
        return;
      }
      if (dailyRes.status === 'fulfilled') {
        setDailyChallenge(dailyRes.value);
      }
      if (boardRes.status === 'fulfilled') {
        setLeaderboard(boardRes.value);
      }
      if (progRes.status === 'fulfilled') {
        setProgress({
          xp: progRes.value.xp,
          streak: progRes.value.streak,
          bestStreak: progRes.value.best_streak,
        });
      }
    }

    loadInitialGameData();
    return () => {
      cancelled = true;
    };
  }, [playerId, activeTrack]);

  /**
   * @purpose Handles expiration of the 25-second countdown timer for the current question.
   * @inputs_outputs Async callback taking no arguments; marks `timedOut = true` and notifies `/api/daily/timeout`.
   * @why_built_this_way Persisting timeouts server-side resets the active streak fairly while letting the player advance cleanly through all 10 questions.
   * @failure_modes Keeps the UI responsive even if `/api/daily/timeout` fails offline.
   */
  const handleTimerExpire = useCallback(async () => {
    setTimedOut(true);
    setEvalError('');

    if (isDailyMode) {
      setDailyResults((prev) => {
        const next = [...prev];
        next[dailyIndex] = {
          status: 'timeout',
          word: '',
          language: languageMeta.code,
          xpEarned: 0,
        };
        return next;
      });
    }

    try {
      const timeoutRes = await reportQuestionTimeout({
        playerId,
        displayName,
        isDaily: isDailyMode,
        challengeDate: dailyChallenge?.challenge_date || '',
        questionIndex: isDailyMode ? dailyIndex : 0,
      });
      setProgress((prev) => ({
        xp: timeoutRes.xp ?? prev.xp,
        streak: timeoutRes.streak ?? 0,
        bestStreak: timeoutRes.best_streak ?? prev.bestStreak,
      }));
    } catch {
      setProgress((prev) => ({ ...prev, streak: 0 }));
    }
  }, [
    dailyChallenge?.challenge_date,
    dailyIndex,
    displayName,
    isDailyMode,
    languageMeta.code,
    playerId,
  ]);

  const { secondsLeft, progressPercent } = useQuestionTimer({
    durationSeconds: timeLimitSeconds,
    isActive: isTimerActive,
    isPaused: isTimerPaused,
    resetKey: timerResetKey,
    onExpire: handleTimerExpire,
  });

  const pulseConfig = getTimerPulseConfig(
    secondsLeft,
    isTimerActive,
    isTimerPaused,
    pulseEnabled,
  );
  const screenPulseStyle = pulseConfig.isUrgent
    ? {
        '--pulse-duration': `${pulseConfig.pulseDurationSec}s`,
        '--pulse-alpha': pulseConfig.intensity,
      }
    : undefined;

  /**
   * @purpose Starts or restarts a 10-question run with a fresh adaptive + randomized draw.
   * @inputs_outputs Async function taking no arguments; refreshes `/api/daily` on replay and starts Question 1.
   * @why_built_this_way Fetching a fresh `run_seed` on replay pulls updated weak categories from the Coach Agent's `learner_memory` table!
   * @failure_modes Uses the already-loaded question list if offline.
   */
  async function handleStartOrReplayDailyRun() {
    if (isDailyRunStarted || isDailyRunComplete) {
      try {
        const freshChallenge = await fetchDailyChallenge(
          playerId,
          `run-${Date.now()}`,
          activeTrack,
        );
        setDailyChallenge(freshChallenge);
      } catch {
        // Fallback to current loaded question set if offline.
      }
    }
    setDailyIndex(0);
    setDailyResults(Array(totalDailyQuestions).fill(null));
    setIsDailyRunComplete(false);
    setIsDailyRunStarted(true);
    setEvaluationResult(null);
    setTimedOut(false);
    setEvalError('');
    setRoundNonce((n) => n + 1);
  }

  /**
   * @purpose Switches prompt track (`classic`, `pk_career`, `pk_heritage`) from the bottom dock and resets to the Start Gate.
   * @inputs_outputs Takes `nextTrack` (string); updates `activeTrack` and resets run progress cleanly.
   * @why_built_this_way Returning to the Start Gate when switching tracks gives the player a chance to pick a matching language (e.g. English for the career track or Punjabi/Urdu for Desi Heritage) before the 25s timer ticks.
   * @failure_modes No-ops if clicking the already active track.
   */
  function handleTrackSwitch(nextTrack) {
    if (nextTrack === activeTrack) {
      return;
    }
    setActiveTrack(nextTrack);
    setGameMode('daily');
    setIsDailyRunStarted(false);
    setIsDailyRunComplete(false);
    setDailyIndex(0);
    setDailyResults(Array(10).fill(null));
    setEvaluationResult(null);
    setTimedOut(false);
    setEvalError('');
  }

  /**
   * @purpose Advances to the next Daily Question (`1..10`), finishes the 10-question run after Q10, or cycles Practice mode.
   * @inputs_outputs Takes no arguments; updates `dailyIndex` / `isDailyRunComplete` / `practiceIndex`.
   * @why_built_this_way Stepping explicitly lets players inspect the Agent Tool Trace and Word Fun Fact at their own pace.
   * @failure_modes Clamps cleanly at `totalDailyQuestions` before showing `DailySummaryCard`.
   */
  function handleAdvanceQuestion() {
    setEvaluationResult(null);
    setTimedOut(false);
    setEvalError('');
    setRoundNonce((n) => n + 1);

    if (isDailyMode) {
      if (dailyIndex + 1 >= totalDailyQuestions) {
        setIsDailyRunComplete(true);
      } else {
        setDailyIndex((prev) => prev + 1);
      }
    } else {
      setPracticeIndex((prev) => (prev + 1) % SAMPLE_PROMPTS.length);
    }
  }

  /**
   * @purpose Updates the player's leaderboard nickname in state and `localStorage`.
   * @inputs_outputs Takes `nextName` (string); updates `displayName`.
   * @why_built_this_way Persists immediately so the next submitted word reflects the chosen handle.
   * @failure_modes Delegates storage errors safely inside `saveDisplayName`.
   */
  function handleDisplayNameChange(nextName) {
    setDisplayName(saveDisplayName(nextName));
  }

  /**
   * @purpose Flips the epilepsy/photosensitivity red-pulse and background animation setting.
   * @inputs_outputs Takes no arguments; toggles `pulseEnabled` boolean state.
   * @why_built_this_way One toggle disables both sub-10s red screen pulsing and Three.js background motion.
   * @failure_modes Persists safely via `savePulsePreference`.
   */
  function handleTogglePulse() {
    setPulseEnabled((prev) => savePulsePreference(!prev));
  }

  /**
   * @purpose Cycles the full-screen pixel background between the available stages.
   * @inputs_outputs Takes no arguments; updates `pixelStage` between 'orbit' and 'nebula'.
   * @why_built_this_way A single button lets players change the backdrop without scrolling to the bottom dock.
   * @failure_modes No-ops safely if an unknown stage is encountered.
   */
  function handleToggleBackground() {
    setPixelStage((prev) => (prev === 'nebula' ? 'orbit' : 'nebula'));
  }

  /**
   * @purpose Switches the target language preset (or enables custom free-text language mode).
   * @inputs_outputs Takes `nextLanguage` (string); updates `selectedLanguage`.
   * @why_built_this_way Allows switching languages even mid-run across questions 1..10.
   * @failure_modes Clears stale validation errors cleanly.
   */
  function handleLanguageChange(nextLanguage) {
    setSelectedLanguage(nextLanguage);
    setEvalError('');
  }

  /**
   * @purpose Switches between `'daily'` (10-Question Daily Run) and `'practice'` mode.
   * @inputs_outputs Takes `mode` (`'daily'` or `'practice'`); updates `gameMode`.
   * @why_built_this_way Keeps competitive Daily Ranking distinct from untimed-pressure rehearsal.
   * @failure_modes Resets transient round banners cleanly.
   */
  function handleSelectGameMode(mode) {
    setGameMode(mode);
    setEvaluationResult(null);
    setTimedOut(false);
    setEvalError('');
    setRoundNonce((n) => n + 1);
  }

  /**
   * @purpose Resets the player's persisted lifetime XP and streak back to zero via `/api/progress/reset`.
   * @inputs_outputs Takes no inputs; resets `progress` state.
   * @why_built_this_way Gives live presenters a quick 1-click streak/XP reset.
   * @failure_modes Surfaces an error banner in `evalError` if reset fails.
   */
  async function handleResetProgress() {
    try {
      const data = await resetPlayerProgress(playerId);
      setProgress({
        xp: data.xp,
        streak: data.streak,
        bestStreak: data.best_streak,
      });
      setEvalError('');
    } catch (err) {
      setEvalError(err.message || 'Could not reset progress.');
    }
  }

  /**
   * @purpose Resolves active prompt metadata (`promptId`, `promptText`, `category`) and validates custom language input.
   * @inputs_outputs Takes no arguments; returns round context object or `null` on validation error.
   * @why_built_this_way Passing `category` to `/api/evaluate-speech` enables the Coach Agent's `update_learner_memory_tool` to track per-topic mastery.
   * @failure_modes Blocks empty custom language submissions with an inline prompt.
   */
  function resolveRoundContext() {
    if (selectedLanguage === 'custom' && !customLanguage.trim()) {
      setEvalError('Please type the language you want to answer in (top bar) before submitting.');
      return null;
    }

    if (isDailyMode) {
      if (!activeDailyQuestion || !dailyChallenge) {
        setEvalError('Today’s 10-question set is still loading. Make sure the backend is running.');
        return null;
      }
      return {
        promptId: activeDailyQuestion.prompt_id,
        promptText: activeDailyQuestion.prompt_text,
        category: activeDailyQuestion.category,
        targetLang: languageMeta.code,
        challengeDate: dailyChallenge.challenge_date,
        questionIndex: dailyIndex,
      };
    }

    return {
      promptId: practicePrompt.id,
      promptText: practicePrompt.prompt,
      category: practicePrompt.category,
      targetLang: languageMeta.code,
      challengeDate: '',
      questionIndex: 0,
    };
  }

  /**
   * @purpose Hydrates round evaluation, updates the 10-question stepper, and refreshes the Daily Leaderboard.
   * @inputs_outputs Async function taking `result` JSON; updates `evaluationResult`, `progress`, `dailyResults`, and `leaderboard`.
   * @why_built_this_way Refreshing `/api/leaderboard` after every answer shows live rank climbs immediately.
   * @failure_modes Preserves the round result even if the secondary leaderboard refresh fails.
   */
  async function applyEvaluationResult(result) {
    setEvaluationResult(result);
    setProgress({
      xp: result.total_xp ?? 0,
      streak: result.streak ?? 0,
      bestStreak: result.best_streak ?? 0,
    });

    if (isDailyMode) {
      setDailyResults((prev) => {
        const next = [...prev];
        next[dailyIndex] = {
          status: result.is_valid ? 'valid' : 'invalid',
          word: result.normalized_word || result.transcript || '',
          language: result.target_language,
          xpEarned: result.xp_earned || 0,
        };
        return next;
      });

      try {
        const updatedBoard = await fetchDailyLeaderboard(
          playerId,
          dailyChallenge?.challenge_date || '',
        );
        setLeaderboard(updatedBoard);
      } catch {
        // Non-fatal: `daily_rank` and `daily_total_xp` are already shown on the result card.
      }
    }
  }

  /**
   * @purpose Sends a recorded voice clip to `/api/evaluate-speech` within the 25s window.
   * @inputs_outputs Expects `{ blob, mimeType }`; awaits `evaluateSubmission` and updates state.
   * @why_built_this_way Setting `isEvaluating = true` pauses the 25s countdown immediately during AI + tool execution.
   * @failure_modes Blocks late/duplicate submissions when `isRoundLocked` or `isEvaluating` is true.
   */
  async function handleSubmitVoice({ blob, mimeType }) {
    if (!blob || isEvaluating || isRoundLocked) {
      return;
    }
    const ctx = resolveRoundContext();
    if (!ctx) {
      return;
    }

    setIsEvaluating(true);
    setEvalError('');

    try {
      const result = await evaluateSubmission({
        targetLanguage: ctx.targetLang,
        promptId: ctx.promptId,
        promptText: ctx.promptText,
        category: ctx.category,
        inputMode: 'voice',
        playerId,
        displayName,
        isDaily: isDailyMode,
        challengeDate: ctx.challengeDate,
        questionIndex: ctx.questionIndex,
        audioBlob: blob,
        mimeType,
      });
      await applyEvaluationResult(result);
    } catch (err) {
      setEvalError(err.message || 'Voice evaluation failed.');
    } finally {
      setIsEvaluating(false);
    }
  }

  /**
   * @purpose Sends a noisy-room typed answer to `/api/evaluate-speech` within the 25s window.
   * @inputs_outputs Expects `text` (non-empty string); awaits `evaluateSubmission` and updates state.
   * @why_built_this_way Shares the exact same 3-Tool Agent pipeline as voice mode.
   * @failure_modes Blocks late/duplicate submissions when `isRoundLocked` or `isEvaluating` is true.
   */
  async function handleSubmitText(text) {
    const trimmed = (text || '').trim();
    if (!trimmed || isEvaluating || isRoundLocked) {
      return;
    }
    const ctx = resolveRoundContext();
    if (!ctx) {
      return;
    }

    setIsEvaluating(true);
    setEvalError('');

    try {
      const result = await evaluateSubmission({
        targetLanguage: ctx.targetLang,
        promptId: ctx.promptId,
        promptText: ctx.promptText,
        category: ctx.category,
        inputMode: 'text',
        playerId,
        displayName,
        isDaily: isDailyMode,
        challengeDate: ctx.challengeDate,
        questionIndex: ctx.questionIndex,
        textAnswer: trimmed,
      });
      await applyEvaluationResult(result);
    } catch (err) {
      setEvalError(err.message || 'Text evaluation failed.');
    } finally {
      setIsEvaluating(false);
    }
  }

  const nextButtonLabel = isDailyMode
    ? dailyIndex + 1 >= totalDailyQuestions
      ? '▼ FINISH 10-QUESTION RUN ▼'
      : `NEXT QUESTION (${dailyIndex + 2}/${totalDailyQuestions}) →`
    : 'NEXT PRACTICE PROMPT →';

  const showAnswerInput = !isDailyMode || (isDailyRunStarted && !isDailyRunComplete);
  const isFocusMode = showAnswerInput && !isRoundLocked;

  return (
    <div className={`theme-root stage-${pixelStage}`}>
      <PixelWorldCanvas stage={pixelStage} animationPaused={!pulseEnabled} />
      <div className="crt-scanlines" aria-hidden="true" />

      {pulseConfig.isUrgent && (
        <div
          className="screen-urgent-overlay"
          style={screenPulseStyle}
          aria-hidden="true"
        />
      )}

      <main className={`app-shell ${isFocusMode ? 'focus-shell' : ''}`}>
        {isFocusMode ? (
          <div className="focus-stage">
            <div className="focus-top-bar">
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={handleToggleBackground}
                title="Change the background scene"
              >
                BG: {pixelStage === 'nebula' ? 'Nebula Warp' : 'Orbit Climb'}
              </button>
            </div>
            <div className="focus-question">
              <PromptCard
                gameMode={gameMode}
                onSelectGameMode={handleSelectGameMode}
                dailyChallenge={dailyChallenge}
                dailyIndex={dailyIndex}
                dailyResults={dailyResults}
                isDailyRunStarted={isDailyRunStarted}
                onStartDailyRun={handleStartOrReplayDailyRun}
                secondsLeft={secondsLeft}
                timerPercent={progressPercent}
                isTimerPaused={isTimerPaused || isRoundLocked}
                promptItem={practicePrompt}
                languageMeta={languageMeta}
                promptIndex={practiceIndex}
                totalPrompts={SAMPLE_PROMPTS.length}
                onNextPractice={handleAdvanceQuestion}
              />
            </div>
            <div className="focus-answer">
              {inputMode === 'voice' ? (
                <VoiceRecorder
                  languageLabel={languageMeta.label}
                  isSubmitting={isEvaluating}
                  isRoundLocked={isRoundLocked}
                  resetSignal={timerResetKey}
                  pulseConfig={pulseConfig}
                  onSubmitVoice={handleSubmitVoice}
                  onSwitchToText={() => setInputMode('text')}
                />
              ) : (
                <TextFallback
                  languageLabel={languageMeta.label}
                  isSubmitting={isEvaluating}
                  isRoundLocked={isRoundLocked}
                  resetSignal={timerResetKey}
                  pulseConfig={pulseConfig}
                  onSubmitText={handleSubmitText}
                  onSwitchToVoice={() => setInputMode('voice')}
                />
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="pixel-hero-banner">
              <span className="pixel-logo-title">STARORBITER</span>
              <span className="pixel-logo-sub">
                VOICE AGENT · 10 PROMPTS · 25s EACH · RAREST DICTIONARY WORD WINS
              </span>
            </div>

            <HeaderBar
              selectedLanguage={selectedLanguage}
              customLanguage={customLanguage}
              onLanguageChange={handleLanguageChange}
              onCustomLanguageChange={setCustomLanguage}
              displayName={displayName}
              onDisplayNameChange={handleDisplayNameChange}
              streak={progress.streak}
              bestStreak={progress.bestStreak}
              xp={progress.xp}
              pulseEnabled={pulseEnabled}
              onTogglePulse={handleTogglePulse}
              onResetProgress={handleResetProgress}
              pixelStage={pixelStage}
              onToggleBackground={handleToggleBackground}
            />

            <div className="arena-grid arena-grid--stacked">
              <div className="stage-column">
                {isDailyMode && isDailyRunComplete ? (
                  <DailySummaryCard
                    challengeDate={dailyChallenge?.challenge_date || ''}
                    dailyResults={dailyResults}
                    playerRank={leaderboard?.player_rank}
                    totalDailyXp={leaderboard?.player_daily_xp || 0}
                    onReplayDaily={handleStartOrReplayDailyRun}
                    onSwitchToPractice={() => handleSelectGameMode('practice')}
                  />
                ) : (
                  <PromptCard
                    gameMode={gameMode}
                    onSelectGameMode={handleSelectGameMode}
                    dailyChallenge={dailyChallenge}
                    dailyIndex={dailyIndex}
                    dailyResults={dailyResults}
                    isDailyRunStarted={isDailyRunStarted}
                    onStartDailyRun={handleStartOrReplayDailyRun}
                    secondsLeft={secondsLeft}
                    timerPercent={progressPercent}
                    isTimerPaused={isTimerPaused || isRoundLocked}
                    promptItem={practicePrompt}
                    languageMeta={languageMeta}
                    promptIndex={practiceIndex}
                    totalPrompts={SAMPLE_PROMPTS.length}
                    onNextPractice={handleAdvanceQuestion}
                  />
                )}

                {showAnswerInput && !isRoundLocked && (
                  inputMode === 'voice' ? (
                    <VoiceRecorder
                      languageLabel={languageMeta.label}
                      isSubmitting={isEvaluating}
                      isRoundLocked={isRoundLocked}
                      resetSignal={timerResetKey}
                      pulseConfig={pulseConfig}
                      onSubmitVoice={handleSubmitVoice}
                      onSwitchToText={() => setInputMode('text')}
                    />
                  ) : (
                    <TextFallback
                      languageLabel={languageMeta.label}
                      isSubmitting={isEvaluating}
                      isRoundLocked={isRoundLocked}
                      resetSignal={timerResetKey}
                      pulseConfig={pulseConfig}
                      onSubmitText={handleSubmitText}
                      onSwitchToVoice={() => setInputMode('voice')}
                    />
                  )
                )}

                <EvaluationResultCard
                  isEvaluating={isEvaluating}
                  timedOut={timedOut}
                  errorMessage={evalError}
                  result={evaluationResult}
                  nextButtonLabel={nextButtonLabel}
                  onAdvanceQuestion={isRoundLocked ? handleAdvanceQuestion : null}
                />
              </div>

              <div className="ranking-column ranking-column--bottom">
                <DailyLeaderboardCard leaderboard={leaderboard} currentPlayerId={playerId} />
              </div>
            </div>

            {/* Crowdict / Krillion Style Bottom Track & Stage Dock */}
            <footer className="card bottom-dock" aria-label="Prompt tracks and pixel stage selector">
              <div className="track-pill-group">
                <span className="dock-label">TRACKS:</span>
                {GAME_TRACKS.map((trk) => (
                  <button
                    key={trk.id}
                    type="button"
                    className={`dock-pill ${activeTrack === trk.id ? 'active' : ''}`}
                    onClick={() => handleTrackSwitch(trk.id)}
                    title={trk.description}
                  >
                    {trk.label} <span className="dock-badge">{trk.badge}</span>
                  </button>
                ))}
              </div>

              <div className="stage-switcher">
                <span className="dock-label">STAGE:</span>
                <button
                  type="button"
                  className={`dock-pill ${pixelStage === 'orbit' ? 'active' : ''}`}
                  onClick={() => setPixelStage('orbit')}
                >
                  Orbit Climb
                </button>
                <button
                  type="button"
                  className={`dock-pill ${pixelStage === 'nebula' ? 'active' : ''}`}
                  onClick={() => setPixelStage('nebula')}
                >
                  Nebula Warp
                </button>
              </div>
            </footer>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
