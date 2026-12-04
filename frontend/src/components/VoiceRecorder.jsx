import { useEffect } from 'react';
import { formatDuration, useAudioRecorder } from '../hooks/useAudioRecorder';

/**
 * @purpose Voice-first recording panel allowing players to record, preview, re-record, or submit spoken answers within the 25-second question clock.
 * @inputs_outputs Expects `{ languageLabel, isSubmitting, isRoundLocked, resetSignal, onSubmitVoice, onSwitchToText }`; returns JSX section.
 * @why_built_this_way Automatically stopping/clearing audio when `isRoundLocked` becomes true or `resetSignal` advances ensures microphone hardware never stays open after a 25-second timeout or question transition.
 * @failure_modes Surfaces clear warnings for non-HTTPS contexts, denied mic permissions, or missing microphones with a 1-click switch to `TextFallback`.
 */
export function VoiceRecorder({
  languageLabel,
  isSubmitting = false,
  isRoundLocked = false,
  resetSignal = '',
  pulseConfig = null,
  onSubmitVoice,
  onSwitchToText,
}) {
  const {
    isSecureContext,
    secureContextReason,
    isSupported,
    isRecording,
    durationSeconds,
    audioBlob,
    audioUrl,
    mimeType,
    error,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder();

  useEffect(() => {
    if (isRoundLocked && isRecording) {
      stopRecording();
    }
  }, [isRoundLocked, isRecording, stopRecording]);

  useEffect(() => {
    resetRecording();
  }, [resetSignal, resetRecording]);

  /**
   * @purpose Toggles between starting and stopping microphone capture.
   * @inputs_outputs Takes no inputs; calls `stopRecording()` if recording, otherwise `startRecording()`.
   * @why_built_this_way A single primary tap button works reliably on both desktop mice and vertical mobile touchscreens.
   * @failure_modes Blocks recording starts when `isRoundLocked` or `isSubmitting` is true.
   */
  function handleMicToggle() {
    if (isRecording) {
      stopRecording();
    } else if (!isRoundLocked && !isSubmitting) {
      startRecording();
    }
  }

  /**
   * @purpose Packages the recorded audio Blob and metadata and passes it up to `App.jsx`.
   * @inputs_outputs Takes no inputs; calls `onSubmitVoice({ blob, mimeType, durationSeconds })` if unlocked and a blob exists.
   * @why_built_this_way Checking `!isRoundLocked` prevents late submissions after the 25-second question clock hits zero.
   * @failure_modes Guards against missing `audioBlob` or rapid double-clicks.
   */
  function handleSubmit() {
    if (!audioBlob || !onSubmitVoice || isRoundLocked || isSubmitting) {
      return;
    }
    onSubmitVoice({
      blob: audioBlob,
      mimeType,
      durationSeconds,
    });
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
      className={`card recorder-panel ${isUrgent ? 'answer-urgent-pulse' : ''}`}
      style={urgentStyle}
      aria-label="Voice answer recorder"
    >
      <div className={`recorder-hero ${isRecording ? 'is-recording' : ''}`}>
        <button
          type="button"
          className={`mic-button ${isRecording ? 'recording' : ''}`}
          onClick={handleMicToggle}
          disabled={!isSupported || isRoundLocked || isSubmitting}
          aria-pressed={isRecording}
        >
          {isRecording ? 'Stop' : 'Speak'}
        </button>

        <div className="timer-readout">{formatDuration(durationSeconds)} / 00:15 clip</div>
        <p className="prompt-hint">
          {isRoundLocked
            ? 'Round complete — review your feedback below and click Next Question.'
            : isRecording
              ? `Listening… say your ${languageLabel} word clearly, then tap Stop.`
              : `Tap Speak and answer in ${languageLabel} before the 25s timer runs out.`}
        </p>
      </div>

      {!isSecureContext && (
        <div className="alert alert-warning" role="alert">
          {secureContextReason}
        </div>
      )}

      {isSecureContext && !isSupported && (
        <div className="alert alert-warning" role="alert">
          Browser microphone recording is unavailable in this browser. Use the text fallback below.
        </div>
      )}

      {error && (
        <div className="alert alert-warning" role="alert">
          {error.message}
        </div>
      )}

      {audioUrl && !isRoundLocked && (
        <div className="audio-preview-box">
          <strong>Recorded Clip Ready ({mimeType || 'audio'})</strong>
          <audio controls src={audioUrl} />
          <div className="action-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetRecording}
              disabled={isSubmitting}
            >
              Re-record
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Evaluating…' : 'Submit Voice Answer'}
            </button>
          </div>
        </div>
      )}

      <div className="action-row">
        <span className="prompt-hint">In a noisy room or mic blocked?</span>
        <button
          type="button"
          className="btn btn-link"
          onClick={onSwitchToText}
          disabled={isSubmitting}
        >
          Noisy room? Type instead →
        </button>
      </div>
    </section>
  );
}
