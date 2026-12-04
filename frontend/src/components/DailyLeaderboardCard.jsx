import { formatLanguageBadge } from '../data/samplePrompts';
import { getRarityTierClass } from './EvaluationResultCard';

/**
 * @purpose Formats a 1-based leaderboard rank into a `#N` string.
 * @inputs_outputs Takes `rank` (number); returns `'#1'`, `'#2'`, or `'—'`.
 * @why_built_this_way Keeps rank formatting consistent across leaderboard rows and summary badges.
 * @failure_modes Non-positive or non-numeric values return `'—'`.
 */
export function formatRankLabel(rank) {
  if (!Number.isFinite(rank) || rank <= 0) {
    return '—';
  }
  return `#${rank}`;
}

/**
 * @purpose Renders Today's Cumulative Total-XP Daily Ranking Leaderboard in the right desktop sidebar (or below on mobile).
 * @inputs_outputs Expects `{ leaderboard, currentPlayerId }`; returns JSX leaderboard card.
 * @why_built_this_way Showing each player's Total Daily XP (`xp_earned`), `questions_answered / 10` progress, chosen language, and rarest showcase word makes the 10-question climb competitive in real time.
 * @failure_modes Renders a placeholder card gracefully while `/api/leaderboard` is loading.
 */
export function DailyLeaderboardCard({ leaderboard, currentPlayerId }) {
  if (!leaderboard) {
    return (
      <aside className="card leaderboard-card" aria-label="Daily ranking leaderboard">
        <h3 className="section-title">Daily Ranking</h3>
        <p className="prompt-hint">Loading today’s rankings…</p>
      </aside>
    );
  }

  const entries = Array.isArray(leaderboard.entries) ? leaderboard.entries : [];

  return (
    <aside className="card leaderboard-card" aria-label="Daily ranking leaderboard">
      <div className="leaderboard-header">
        <div>
          <h3 className="section-title">Daily Ranking · {leaderboard.challenge_date}</h3>
          <p className="prompt-hint">
            Ranked by <strong>Total XP</strong> gained across Today’s 10 Questions · Resets 00:00 UTC.
          </p>
        </div>
        <div className="your-rank-banner">
          <span className="stat-pill streak">
            {leaderboard.player_rank
              ? `Your Rank: #${leaderboard.player_rank}`
              : 'Unranked Today'}
          </span>
          <span className="stat-pill xp">Today: {leaderboard.player_daily_xp || 0} XP</span>
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="prompt-hint">No valid answers yet today—claim #1 in any language!</p>
      ) : (
        <div className="leaderboard-list">
          {entries.map((entry) => {
            const isCurrentUser = entry.player_id === currentPlayerId;
            const medalClass =
              entry.rank === 1
                ? 'rank-gold'
                : entry.rank === 2
                  ? 'rank-silver'
                  : entry.rank === 3
                    ? 'rank-bronze'
                    : '';

            return (
              <div
                key={`${entry.player_id}-${entry.rank}`}
                className={`leaderboard-row ${isCurrentUser ? 'is-you' : ''}`}
              >
                <div className="leaderboard-left">
                  <span className={`rank-badge mono ${medalClass}`}>
                    {formatRankLabel(entry.rank)}
                  </span>
                  <div>
                    <strong className="player-name">
                      {entry.display_name}
                      {isCurrentUser ? ' (You)' : ''}
                    </strong>
                    <div className="leaderboard-sub">
                      <span className="lang-mini-chip">
                        {formatLanguageBadge(entry.target_language)}
                      </span>
                      <span className="mono">{entry.normalized_word}</span>
                      <span className="q-count-chip mono">{entry.questions_answered}/10 Qs</span>
                    </div>
                  </div>
                </div>

                <div className="leaderboard-right">
                  <span className={`badge ${getRarityTierClass(entry.rarity_tier)}`}>
                    {entry.rarity_tier}
                  </span>
                  <span className="xp-delta">{entry.xp_earned} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}
