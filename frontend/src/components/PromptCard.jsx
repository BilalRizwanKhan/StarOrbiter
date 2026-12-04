/**
 * @purpose Returns the visual urgency class for the 25-second countdown timer.
 * @inputs_outputs Takes `secondsLeft` (number); returns `'timer-safe'`, `'timer-warn'`, or `'timer-danger'`.
 * @why_built_this_way Shifting color from green to amber (`<= 10s`) to pulsing coral (`<= 5s`) communicates time pressure peripherally while the player speaks.
 * @failure_modes Non-numeric inputs fall back safely to `'timer-safe'`.
 */
export function getTimerUrgencyClass(secondsLeft) {
  if (!Number.isFinite(secondsLeft)) {
    return 'timer-safe';
  }
  if (secondsLeft <= 5) {
    return 'timer-danger';
  }
  if (secondsLeft <= 10) {
    return 'timer-warn';
  }
  return 'timer-safe';
}

/**
 * @purpose Displays Today's 10-Question Daily Run header, 10-step progress pills, live 25-second countdown bar, and active question prompt.
 * @inputs_outputs Expects `{ gameMode, onSelectGameMode, dailyChallenge, dailyIndex, dailyResults, isDailyRunStarted, onStartDailyRun, secondsLeft, timerPercent, isTimerPaused, promptItem, languageMeta, promptIndex, totalPrompts, onNextPractice }`; returns JSX card.
 * @why_built_this_way Combining the `1..10` step tracker and 25-second countdown bar directly inside the prompt card keeps the player's eyes focused on one central game zone on both laptop and mobile.
 * @failure_modes Safely renders a loading state before `/api/daily` resolves and hides the live question text until the player clicks Start on Question 1 so nobody gets free untimed reading time.
 */
export function PromptCard({
  gameMode = 'daily',
  onSelectGameMode,
  dailyChallenge,
  dailyIndex = 0,
  dailyResults = [],
  isDailyRunStarted = false,
  onStartDailyRun,
  secondsLeft = 25,
  timerPercent = 100,
  isTimerPaused = false,
  promptItem,
  languageMeta,
  promptIndex = 0,
  totalPrompts = 4,
  onNextPractice,
}) {
  const isDaily = gameMode === 'daily';
  const totalDaily = dailyChallenge?.questions?.length || 10;
  const currentDailyQuestion = dailyChallenge?.questions?.[dailyIndex] || null;

  const activeQuestion = isDaily ? currentDailyQuestion : promptItem;
  const urgencyClass = getTimerUrgencyClass(secondsLeft);

  return (
    <section className="card prompt-card" aria-live="polite">
      <div className="mode-tabs" role="tablist" aria-label="Question mode">
        <button
          type="button"
          role="tab"
          aria-selected={isDaily}
          className={`mode-tab ${isDaily ? 'active' : ''}`}
          onClick={() => onSelectGameMode && onSelectGameMode('daily')}
        >
          Daily 10-Question Run
          {dailyChallenge?.challenge_date ? ` · ${dailyChallenge.challenge_date}` : ''}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isDaily}
          className={`mode-tab ${!isDaily ? 'active' : ''}`}
          onClick={() => onSelectGameMode && onSelectGameMode('practice')}
        >
          Practice Deck ({promptIndex + 1}/{totalPrompts})
        </button>
      </div>

      {isDaily && (
        <div className="question-stepper" aria-label="Daily 10-question progress">
          {Array.from({ length: totalDaily }).map((_, idx) => {
            const completedEntry = dailyResults[idx];
            let stepState = 'upcoming';
            if (idx === dailyIndex && isDailyRunStarted) {
              stepState = 'current';
            } else if (completedEntry) {
              stepState = completedEntry.xpEarned > 0 ? 'scored' : 'missed';
            }
            return (
              <span
                key={`q-step-${idx + 1}`}
                className={`q-step-pill ${stepState}`}
                title={
                  completedEntry
                    ? `Q${idx + 1}: +${completedEntry.xpEarned} XP`
                    : `Question ${idx + 1}`
                }
              >
                {idx + 1}
              </span>
            );
          })}
        </div>
      )}

      {isDaily && !isDailyRunStarted ? (
        <div className="start-gate">
          <span className="badge tier-ultra-rare">
            Unique 10 Questions · 25s Timer · Dictionary Only · AI Coach Agent
          </span>
          <h2 className="prompt-question" style={{ marginTop: '10px' }}>
            Speak Rare Dictionary Words. Climb the Daily Orbit.
          </h2>
          <p className="prompt-hint">
            Every player draws 10 personalized questions (adapting to your weak spots!). Speak or type real dictionary words—no abbreviations—in English, Urdu, Punjabi, Pashto, Sindhi, Saraiki, or any world language.
          </p>
          {Array.isArray(dailyChallenge?.adaptive_focus_categories) &&
            dailyChallenge.adaptive_focus_categories.length > 0 && (
              <div className="adaptive-focus-banner mono">
                [AI COACH MEMORY] Targeting weak spots this run:{' '}
                {dailyChallenge.adaptive_focus_categories.join(' · ')}
              </div>
            )}
          <button
            type="button"
            className="btn btn-primary btn-large pixel-cta"
            onClick={onStartDailyRun}
            disabled={!dailyChallenge}
          >
            {dailyChallenge ? '▼ BEGIN 10-QUESTION RUN (25s) ▼' : 'LOADING AGENT DECK…'}
          </button>
        </div>
      ) : !activeQuestion ? (
        <p className="prompt-hint">Loading question…</p>
      ) : (
        <>
          <div className="countdown-hud">
            <div className="countdown-top-row">
              <span className="question-counter">
                {isDaily
                  ? `Question ${dailyIndex + 1} of ${totalDaily}`
                  : `Practice ${promptIndex + 1} of ${totalPrompts}`}
              </span>
              <span className={`countdown-badge mono ${urgencyClass}`}>
                {isTimerPaused ? `Paused · ${secondsLeft}s` : `${secondsLeft}s left`}
              </span>
            </div>
            <div className="countdown-track" aria-label={`${secondsLeft} seconds remaining`}>
              <div
                className={`countdown-fill ${urgencyClass}`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
          </div>

          <div className="prompt-header">
            <div className="badge-row">
              <span className="badge">Answer in {languageMeta.label}</span>
              <span className="badge category">{activeQuestion.category}</span>
            </div>
            {!isDaily && (
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={onNextPractice}
              >
                Skip Practice →
              </button>
            )}
          </div>

          <h2 className="prompt-question">
            {activeQuestion.prompt_text || activeQuestion.prompt}
          </h2>
          <p className="prompt-hint">{activeQuestion.rarity_hint || activeQuestion.rarityHint}</p>
        </>
      )}
    </section>
  );
}
