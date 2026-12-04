import { useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/samplePrompts';

/**
 * @purpose Renders the top HUD with branding, Streak/XP pills, Epilepsy-Safe Red Pulse ON/OFF toggle + pointer hint, nickname editor, and open-world Language selector.
 * @inputs_outputs Expects `{ selectedLanguage, customLanguage, onLanguageChange, onCustomLanguageChange, displayName, onDisplayNameChange, streak, bestStreak, xp, pulseEnabled, onTogglePulse, onResetProgress }`; returns JSX header.
 * @why_built_this_way Anchoring the upward-pointing photosensitivity hint bubble directly under the Red Pulse toggle button ensures users on both laptop and vertical mobile immediately see where to disable flashing effects before starting the game.
 * @failure_modes Safely defaults numeric counters to `0`, `pulseEnabled` to `true`, and allows dismissing the hint callout without affecting the toggle itself.
 */
export function HeaderBar({
  selectedLanguage,
  customLanguage = '',
  onLanguageChange,
  onCustomLanguageChange,
  displayName = '',
  onDisplayNameChange,
  streak = 0,
  bestStreak = 0,
  xp = 0,
  pulseEnabled = true,
  onTogglePulse,
  onResetProgress,
  pixelStage = 'orbit',
  onToggleBackground,
}) {
  const [showPulseHint, setShowPulseHint] = useState(true);

  /**
   * @purpose Forwards language `<select>` changes to the parent state handler.
   * @inputs_outputs Takes a DOM change event; invokes `onLanguageChange(event.target.value)`.
   * @why_built_this_way Keeping event unpacking out of JSX keeps control wiring explicit.
   * @failure_modes Safely no-ops if `onLanguageChange` is omitted.
   */
  function handleSelectChange(event) {
    if (onLanguageChange) {
      onLanguageChange(event.target.value);
    }
  }

  /**
   * @purpose Forwards custom free-text language edits to `App.jsx`.
   * @inputs_outputs Takes input change event; invokes `onCustomLanguageChange` with string capped at 40 chars.
   * @why_built_this_way Capping at 40 characters prevents accidental paragraph pastes into the language name field.
   * @failure_modes Safely no-ops if `onCustomLanguageChange` is omitted.
   */
  function handleCustomLangInput(event) {
    if (onCustomLanguageChange) {
      onCustomLanguageChange(event.target.value.slice(0, 40));
    }
  }

  /**
   * @purpose Forwards player nickname edits to `App.jsx` for Daily Leaderboard display.
   * @inputs_outputs Takes input change event; invokes `onDisplayNameChange` with string capped at 24 chars.
   * @why_built_this_way Letting players personalize their name directly in the top bar makes live multiplayer/demo leaderboard climbs recognizable.
   * @failure_modes Safely no-ops if `onDisplayNameChange` is omitted.
   */
  function handleNameInput(event) {
    if (onDisplayNameChange) {
      onDisplayNameChange(event.target.value.slice(0, 24));
    }
  }

  /**
   * @purpose Toggles the red urgency pulse ON or OFF for epilepsy/photosensitivity safety.
   * @inputs_outputs Takes no arguments; calls `onTogglePulse()`.
   * @why_built_this_way Exposing a 1-click toggle in the persistent homepage header lets photosensitive users disable sub-10s red flashing before or during any round.
   * @failure_modes Safely no-ops if `onTogglePulse` is not supplied.
   */
  function handlePulseToggleClick() {
    if (onTogglePulse) {
      onTogglePulse();
    }
  }

  return (
    <header className="card header-bar">
      <div className="brand-row">
        <div className="brand-group">
          <div className="brand-mark" aria-hidden="true">
            SO
          </div>
          <div>
            <h1 className="brand-title">StarOrbiter</h1>
            <p className="brand-subtitle">New daily question. Any language. Rare words win.</p>
          </div>
        </div>

        <div className="header-controls">
          <span className="stat-pill streak" title={`Best streak: ${bestStreak}`}>
            Streak: {streak}
          </span>
          <span className="stat-pill xp" title={`Best streak: ${bestStreak}`}>
            XP: {xp}
          </span>

          <div className="pulse-control-anchor">
            <button
              id="pulse-safety-toggle"
              type="button"
              className={`btn btn-compact pulse-toggle-btn ${pulseEnabled ? 'pulse-on' : 'pulse-off'}`}
              aria-pressed={!pulseEnabled}
              onClick={handlePulseToggleClick}
              title="Toggle low-time red screen pulsing on or off for epilepsy / photosensitivity safety"
            >
              {pulseEnabled ? 'Red Pulse: ON' : 'Red Pulse: OFF (Safe)'}
            </button>

            {showPulseHint && (
              <div className="pulse-hint-callout" role="note">
                <span className="pulse-hint-arrow" aria-hidden="true">
                  ▲
                </span>
                <span>
                  {pulseEnabled
                    ? 'Epilepsy / photosensitive? Click above to turn OFF red pulsing.'
                    : 'Safe Mode ON — low-time red pulsing is disabled.'}
                </span>
                <button
                  type="button"
                  className="pulse-hint-close"
                  aria-label="Dismiss pulse hint"
                  onClick={() => setShowPulseHint(false)}
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {onToggleBackground && (
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={onToggleBackground}
              title="Change the background scene"
            >
              BG: {pixelStage === 'nebula' ? 'Nebula Warp' : 'Orbit Climb'}
            </button>
          )}

          {onResetProgress && (
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={onResetProgress}
              title="Reset XP and streak for a fresh demo run"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="settings-toolbar">
        <div className="field-group">
          <label htmlFor="player-name-input" className="field-label">
            Leaderboard Name
          </label>
          <input
            id="player-name-input"
            type="text"
            className="compact-input"
            value={displayName}
            onChange={handleNameInput}
            placeholder="Your nickname…"
            autoComplete="off"
          />
        </div>

        <div className="field-group">
          <label htmlFor="target-language-select" className="field-label">
            Answer Language
          </label>
          <select
            id="target-language-select"
            aria-label="Target language"
            className="lang-select"
            value={selectedLanguage}
            onChange={handleSelectChange}
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.code === 'custom' ? lang.label : `${lang.label} (${lang.nativeName})`}
              </option>
            ))}
          </select>
        </div>

        {selectedLanguage === 'custom' && (
          <div className="field-group custom-lang-group">
            <label htmlFor="custom-language-input" className="field-label">
              Type Any Language
            </label>
            <input
              id="custom-language-input"
              type="text"
              className="compact-input"
              value={customLanguage}
              onChange={handleCustomLangInput}
              placeholder="e.g., Tagalog, Greek, Yoruba, Punjabi…"
              autoComplete="off"
            />
          </div>
        )}
      </div>
    </header>
  );
}
