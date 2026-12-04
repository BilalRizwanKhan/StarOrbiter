const TIER_CLASS_MAP = {
  Unique: 'tier-unique',
  'Ultra Rare': 'tier-ultra-rare',
  Rare: 'tier-rare',
  Uncommon: 'tier-uncommon',
  Common: 'tier-common',
  'No Search Match': 'invalid',
  None: 'invalid',
};

/**
 * @purpose Maps a backend `rarity_tier` label to its CSS badge class name.
 * @inputs_outputs Takes `tier` (string); returns CSS class string.
 * @why_built_this_way Using a lookup map instead of nested conditionals makes tier styling uniform across result cards and leaderboards.
 * @failure_modes Unknown tier names fall back safely to `'tier-common'`.
 */
export function getRarityTierClass(tier) {
  return TIER_CLASS_MAP[tier] || 'tier-common';
}

/**
 * @purpose Defines the five altitude bands the pixel rocket climbs, from the launchpad to deep space.
 * @inputs_outputs Exported constant array of `{ id, label, km }` ordered bottom-up (`0` km to `10,000` km).
 * @why_built_this_way A fixed five-stop ladder turns the 0-100 rarity score into a readable in-world level: each 2,500 km milestone is 20 rarity points.
 * @failure_modes Consumed read-only; callers always get a complete, ordered ladder.
 */
export const ALTITUDE_LEVELS = [
  { id: 'launchpad', label: 'Launchpad', km: 0 },
  { id: 'low-orbit', label: 'Low Orbit', km: 2500 },
  { id: 'lunar-gate', label: 'Lunar Gate', km: 5000 },
  { id: 'asteroid-belt', label: 'Asteroid Belt', km: 7500 },
  { id: 'deep-nebula', label: 'Deep Nebula', km: 10000 },
];

/**
 * @purpose Converts a 0-100 rarity score into the altitude the rocket flies, in kilometres.
 * @inputs_outputs Takes `rarityScore` (number); returns clamped integer kilometres (`0`-`10000`).
 * @why_built_this_way One rarity point equals 100 km so a mid-tier answer lands visibly between two named milestones instead of hitting a hard ceiling.
 * @failure_modes Clamps `null`, negative, or over-100 scores into the valid `0`-`100` range.
 */
export function getAltitudeKm(rarityScore) {
  const score = Number.isFinite(rarityScore) ? rarityScore : 0;
  return Math.round(Math.min(100, Math.max(0, score)) * 100);
}

/**
 * @purpose Resolves the highest altitude band the player's score reached.
 * @inputs_outputs Takes `rarityScore` (number); returns the matching `{ id, label, km }` band.
 * @why_built_this_way Highlighting a named band (e.g. `Asteroid Belt`) gives the climb a destination, matching the level ladder in the reference design.
 * @failure_modes Falls back to the `Launchpad` band for any out-of-range score.
 */
export function getAltitudeLevel(rarityScore) {
  const km = getAltitudeKm(rarityScore);
  return [...ALTITUDE_LEVELS].reverse().find((level) => km >= level.km) || ALTITUDE_LEVELS[0];
}

/**
 * @purpose Formats how often the crowd previously gave the player's normalized word.
 * @inputs_outputs Takes `crowdCount` (number) and `totalCrowdAnswers` (number); returns plain-English summary string.
 * @why_built_this_way Translating raw integer counts into natural phrasing makes Crowdict-style uniqueness immediately intuitive.
 * @failure_modes Handles `0` prior matches and `1` singular grammar cleanly.
 */
export function formatCrowdSighting(crowdCount, totalCrowdAnswers) {
  if (crowdCount <= 0) {
    return `First time anyone said this out of ${totalCrowdAnswers} crowd answers!`;
  }
  const noun = crowdCount === 1 ? 'player' : 'players';
  return `${crowdCount} prior ${noun} said this (out of ${totalCrowdAnswers} total)`;
}

/**
 * @purpose Renders Gemini's evaluation, the vertical Rarity Altitude climb, Word Meaning & Origin Fun Fact, 25s timeout banner, and Next Question button.
 * @inputs_outputs Expects `{ isEvaluating, timedOut, errorMessage, result, nextButtonLabel, onAdvanceQuestion }`; returns JSX section or `null`.
 * @why_built_this_way Grouping rarity score, XP earned, pronunciation tip, and etymology/origin fun fact above a prominent Next Question button creates an addictive 10-question flow.
 * @failure_modes Safely renders timeout states, network errors, and hides `word_fun_fact` only if blank.
 */
export function EvaluationResultCard({
  isEvaluating,
  timedOut = false,
  errorMessage,
  result,
  nextButtonLabel = 'Next Question →',
  onAdvanceQuestion,
}) {
  if (isEvaluating) {
    return (
      <section className="card loading-card" aria-live="polite">
        <strong>Evaluating with Gemini (25s timer paused)…</strong>
        <p className="prompt-hint">Checking validity, rarity, XP, and word origin fun fact.</p>
      </section>
    );
  }

  if (timedOut) {
    return (
      <section className="card timeout-card" aria-live="assertive">
        <div className="prompt-header">
          <span className="badge invalid">Time’s Up! (25s Limit Reached)</span>
          <span className="prompt-hint">0 XP earned · Active streak reset</span>
        </div>
        <p style={{ margin: '0 0 14px' }}>
          You ran out of the 25-second window for this question. Shake it off and grab big XP on the next prompt!
        </p>
        {onAdvanceQuestion && (
          <button type="button" className="btn btn-primary btn-full" onClick={onAdvanceQuestion}>
            {nextButtonLabel}
          </button>
        )}
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section className="card" aria-live="assertive">
        <div className="alert alert-warning" role="alert">
          <strong>Evaluation Error:</strong> {errorMessage}
        </div>
      </section>
    );
  }

  if (!result) {
    return null;
  }

  const tierClass = getRarityTierClass(result.rarity_tier);
  const topAnswers = Array.isArray(result.top_crowd_answers) ? result.top_crowd_answers : [];
  const altitudeKm = getAltitudeKm(result.rarity_score);
  const altitudeLevel = getAltitudeLevel(result.rarity_score);
  const altitudeRatio = altitudeKm / 10000;

  return (
    <section className="card result-card" aria-live="polite">
      <div className="prompt-header">
        <div className="badge-row">
          <span className={`badge ${result.is_valid ? 'valid' : 'invalid'}`}>
            {result.is_valid
              ? 'Dictionary Word Verified'
              : result.is_abbreviation
                ? 'Rejected: Abbreviation Banned'
                : !result.is_dictionary_word
                  ? 'Rejected: Not in Dictionary'
                  : 'No XP — Streak Reset'}
          </span>
          {result.is_valid && (
            <span className={`badge ${tierClass}`}>
              {result.in_google_search === false
                ? `No Search Match · Lowest XP (${result.rarity_score}/100)`
                : `${result.rarity_tier} · ${result.rarity_score}/100 Rarity (model estimate)`}
            </span>
          )}
          {result.daily_rank && (
            <span className="badge tier-ultra-rare">
              Daily Rank #{result.daily_rank} ({result.daily_total_xp} Daily XP)
            </span>
          )}
        </div>
        {result.is_valid ? (
          <span className="xp-delta">+{result.xp_earned} XP</span>
        ) : (
          <span className="prompt-hint">0 XP</span>
        )}
      </div>

      {result.is_valid && (
        <div
          className="altitude-wrap"
          aria-label={`Rarity altitude: climbed ${altitudeKm.toLocaleString()} km to ${altitudeLevel.label}`}
        >
          <div className="altitude-header">
            <div>
              <span className="preview-label">Rarity Altitude</span>
              <p className="prompt-hint" style={{ margin: 0 }}>
                <strong>{altitudeLevel.label}</strong> · {formatCrowdSighting(result.crowd_count, result.total_crowd_answers)}
              </p>
            </div>
            <span className="altitude-km">{altitudeKm.toLocaleString()} KM</span>
          </div>

          <div className="altitude-stage">
            <div className="altitude-milestones">
              {[...ALTITUDE_LEVELS].reverse().map((level) => (
                <div
                  key={level.id}
                  className={`altitude-mile ${altitudeKm >= level.km ? 'is-reached' : ''} ${
                    altitudeLevel.id === level.id ? 'is-current' : ''
                  }`}
                >
                  <span>{level.label}</span>
                  <span className="altitude-mile-km">
                    {level.km === 0 ? '0 KM' : `${level.km.toLocaleString()} KM`}
                  </span>
                </div>
              ))}
            </div>

            <div className="altitude-shaft">
              <span className="altitude-rail" aria-hidden="true" />
              <span
                className="altitude-trail"
                style={{ height: `calc((100% - 12px - var(--altitude-rocket-h)) * ${altitudeRatio})` }}
                aria-hidden="true"
              />
              <span
                className="altitude-rocket"
                style={{ bottom: `calc(6px + (100% - 12px - var(--altitude-rocket-h)) * ${altitudeRatio})` }}
                aria-hidden="true"
              >
                <svg width="44" height="62" viewBox="0 0 18 24" shapeRendering="crispEdges">
                  <rect x="8" y="0" width="2" height="2" fill="#FFD88A" />
                  <rect x="7" y="2" width="4" height="2" fill="#F5B700" />
                  <rect x="6" y="4" width="6" height="8" fill="#DDE1FA" />
                  <rect x="7" y="4" width="4" height="8" fill="#EFF0FF" />
                  <rect x="7" y="6" width="4" height="3" fill="#006877" />
                  <rect x="8" y="7" width="2" height="1" fill="#5DE6FF" />
                  <rect x="4" y="9" width="2" height="4" fill="#EA6479" />
                  <rect x="12" y="9" width="2" height="4" fill="#EA6479" />
                  <rect x="3" y="11" width="1" height="3" fill="#A93349" />
                  <rect x="14" y="11" width="1" height="3" fill="#A93349" />
                  <rect x="6" y="12" width="6" height="2" fill="#414659" />
                  <rect x="7" y="14" width="4" height="1" fill="#2B3042" />
                  <g className="altitude-flame">
                    <rect x="7" y="15" width="4" height="2" fill="#F5B700" />
                    <rect x="8" y="17" width="2" height="3" fill="#FFD88A" />
                    <rect x="8" y="20" width="2" height="3" fill="#5DE6FF" />
                  </g>
                </svg>
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="preview-grid">
        <div className="preview-cell">
          <span className="preview-label">What You Said / Typed</span>
          <strong>{result.transcript || '—'}</strong>
        </div>
        <div className="preview-cell">
          <span className="preview-label">Canonical Word</span>
          <strong className="mono">{result.normalized_word || '—'}</strong>
        </div>
        <div className="preview-cell">
          <span className="preview-label">Active Streak</span>
          <strong>
            {result.streak} (Best: {result.best_streak})
          </strong>
        </div>
      </div>

      {result.dictionary_definition && (
        <div className="feedback-box" style={{ marginTop: '10px' }}>
          <span className="preview-label">Dictionary Definition</span>
          <p style={{ margin: 0 }}>{result.dictionary_definition}</p>
        </div>
      )}

      {result.word_fun_fact && (
        <div className="fun-fact-box">
          <span className="preview-label">Word Meaning & Origin Fun Fact</span>
          <p style={{ margin: 0 }}>{result.word_fun_fact}</p>
        </div>
      )}

      {Array.isArray(result.agent_trace) && result.agent_trace.length > 0 && (
        <div className="agent-trace-box">
          <span className="preview-label">Agent Tool Trace (Voice Referee & Coach)</span>
          <ul className="agent-trace-list">
            {result.agent_trace.map((step, idx) => (
              <li key={`trace-${idx}`} className="mono">
                &gt; {step}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="feedback-box">
        <span className="preview-label">Judgment</span>
        <p style={{ margin: '0 0 8px' }}>{result.reason}</p>
        <span className="preview-label">Pronunciation & Script Tip</span>
        <p style={{ margin: 0 }}>{result.pronunciation_feedback}</p>
      </div>

      {topAnswers.length > 0 && (
        <div className="crowd-compare-box">
          <span className="preview-label">Most Common Crowd Answers</span>
          <div className="crowd-chip-row">
            {topAnswers.map((entry) => (
              <span key={entry.word} className="crowd-chip">
                {entry.word} <span className="mono">({entry.count})</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {onAdvanceQuestion && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="btn btn-primary btn-full" onClick={onAdvanceQuestion}>
            {nextButtonLabel}
          </button>
        </div>
      )}
    </section>
  );
}
