import { formatLanguageBadge } from '../data/samplePrompts';

/**
 * @purpose Displays the end-of-run recap after completing all 10 Daily Questions, with option to replay and improve low-scoring slots.
 * @inputs_outputs Expects `{ challengeDate, dailyResults, playerRank, totalDailyXp, onReplayDaily, onSwitchToPractice }`; returns JSX summary card.
 * @why_built_this_way Giving players a celebratory 10-question breakdown reinforces the words and fun facts they used and invites them to improve any missed/timed-out questions to climb higher.
 * @failure_modes Safely handles sparse or empty `dailyResults` arrays without crashing.
 */
export function DailySummaryCard({
  challengeDate,
  dailyResults = [],
  playerRank,
  totalDailyXp = 0,
  onReplayDaily,
  onSwitchToPractice,
}) {
  const validCount = dailyResults.filter((item) => item && item.xpEarned > 0).length;

  return (
    <section className="card summary-card" aria-live="polite">
      <div className="prompt-header">
        <div>
          <span className="badge valid">10 / 10 Daily Questions Complete</span>
          <h2 className="prompt-question" style={{ marginTop: '8px' }}>
            Daily Run Complete · {challengeDate}
          </h2>
        </div>
        <div className="badge-row">
          {playerRank && <span className="stat-pill streak">Rank #{playerRank}</span>}
          <span className="xp-delta">{totalDailyXp} Daily XP</span>
        </div>
      </div>

      <p className="prompt-hint">
        You answered <strong>{validCount} of 10</strong> questions within the 25-second time limit! Replay the 10-question run in rarer words or new languages to beat your per-question bests and climb Today’s Ranking.
      </p>

      <div className="summary-list">
        {dailyResults.map((entry, idx) => (
          <div key={`summary-${idx + 1}`} className="summary-row">
            <span className="mono" style={{ fontWeight: 800 }}>
              Q{idx + 1}
            </span>
            <span className="summary-word">
              {entry?.word ? (
                <>
                  <strong>{entry.word}</strong>{' '}
                  <span className="lang-mini-chip">{formatLanguageBadge(entry.language)}</span>
                </>
              ) : (
                <span className="prompt-hint">
                  {entry?.status === 'timeout' ? 'Timed out (25s)' : 'Missed'}
                </span>
              )}
            </span>
            <span className="mono" style={{ fontWeight: 700 }}>
              +{entry?.xpEarned || 0} XP
            </span>
          </div>
        ))}
      </div>

      <div className="action-row" style={{ marginTop: '16px' }}>
        <button type="button" className="btn btn-secondary" onClick={onSwitchToPractice}>
          Practice Mode
        </button>
        <button type="button" className="btn btn-primary" onClick={onReplayDaily}>
          Replay 10 Questions to Improve Score →
        </button>
      </div>
    </section>
  );
}
