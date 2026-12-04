import { useEffect, useState } from 'react';

const MAX_TEXT_LENGTH = 80;

/**
 * @purpose Noisy-room / mic-denied fallback component for typing an answer in any chosen language within the 25-second timer.
 * @inputs_outputs Expects `{ languageLabel, isSubmitting, isRoundLocked, resetSignal, onSubmitText, onSwitchToVoice }`; returns JSX form card.
 * @why_built_this_way Clearing input on `resetSignal` and locking when `isRoundLocked` is true keeps typed mode synchronized with the 10-question 25-second clock.
 * @failure_modes Trims whitespace, blocks empty or expired submissions, and caps length at 80 characters.
 */
export function TextFallback({
  languageLabel,
  isSubmitting = false,
  isRoundLocked = false,
  resetSignal = '',
  pulseConfig = null,
  onSubmitText,
  onSwitchToVoice,
}) {
  const [answerText, setAnswerText] = useState('');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    setAnswerText('');
    setValidationError('');
  }, [resetSignal]);

  /**
   * @purpose Updates controlled text state and clears stale validation errors on user input.
   * @inputs_outputs Takes input change event; updates `answerText` (sliced to `MAX_TEXT_LENGTH`).
   * @why_built_this_way Clearing the error banner on keystroke keeps fast 25-second play friction-free.
   * @failure_modes Clamps pasted strings to 80 characters.
   */
  function handleChange(event) {
    setAnswerText(event.target.value.slice(0, MAX_TEXT_LENGTH));
    if (validationError) {
      setValidationError('');
    }
  }

  /**
   * @purpose Validates and submits the typed answer up to `App.jsx` if the 25s clock has not expired.
   * @inputs_outputs Takes form submit event; calls `onSubmitText(trimmedText)` and clears input on success.
   * @why_built_this_way Validating non-empty input client-side saves precious seconds on accidental Enter presses.
   * @failure_modes Blocks submission cleanly when `isRoundLocked` or `isSubmitting` is true.
   */
  function handleSubmit(event) {
    event.preventDefault();
    if (isRoundLocked || isSubmitting) {
      return;
    }
    const trimmed = answerText.trim();
    if (!trimmed) {
      setValidationError(`Please type a word or short phrase in ${languageLabel} before submitting.`);
      return;
    }
    if (onSubmitText) {
      onSubmitText(trimmed);
    }
    setAnswerText('');
  }

  const isUrgent = Boolean(pulseConfig?.isUrgent);
  const urgentStyle = isUrgent
    ? {
        '--pulse-duration': `${pulseConfig.pulseDurationSec}s`,
        '--pulse-alpha': pulseConfig.intensity,
      }
    : undefined;

  return (
    <section
      className={`card ${isUrgent ? 'answer-urgent-pulse' : ''}`}
      style={urgentStyle}
      aria-label="Text fallback answer input"
    >
      <div className="alert alert-info" style={{ marginBottom: '12px' }}>
        <strong>Noisy-Room Text Mode:</strong> Type your {languageLabel} word (native script or romanized) before the 25s timer expires.
      </div>

      <form className="text-fallback-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="text-fallback-input" style={{ fontWeight: 700 }}>
          Your answer in {languageLabel}
        </label>
        <input
          id="text-fallback-input"
          type="text"
          className="text-input"
          placeholder={`Type a ${languageLabel} word…`}
          value={answerText}
          onChange={handleChange}
          disabled={isRoundLocked || isSubmitting}
          autoComplete="off"
        />

        {validationError && (
          <div className="alert alert-warning" role="alert">
            {validationError}
          </div>
        )}

        <div className="action-row">
          <button
            type="button"
            className="btn btn-link"
            onClick={onSwitchToVoice}
            disabled={isSubmitting}
          >
            ← Back to microphone
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isRoundLocked || isSubmitting}
          >
            {isSubmitting ? 'Evaluating…' : 'Submit Typed Answer'}
          </button>
        </div>
      </form>
    </section>
  );
}
