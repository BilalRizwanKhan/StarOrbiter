/**
 * @purpose Displays the captured Phase 1 submission payload (voice blob metadata or typed text) before Phase 2 connects Gemini evaluation.
 * @inputs_outputs Expects `{ lastSubmission }`; returns JSX summary card or `null` before the first submission.
 * @why_built_this_way Making the outgoing payload visible during Phase 1 lets us test and verify mic capture, MIME types, byte sizes, language codes, and text fallback independently of backend AI keys.
 * @failure_modes Returns `null` cleanly when `lastSubmission` is null and safely formats optional audio/text fields.
 */
export function PhasePreviewPanel({ lastSubmission }) {
  if (!lastSubmission) {
    return null;
  }

  const isVoice = lastSubmission.mode === 'voice';

  return (
    <section className="card" aria-live="polite">
      <div className="prompt-header">
        <span className="badge category">Phase 1 Capture Verified</span>
        <span className="prompt-hint">Ready for Phase 2 → POST /api/evaluate-speech</span>
      </div>

      <div className="preview-grid">
        <div className="preview-cell">
          <span className="preview-label">Input Mode</span>
          <strong className="mono">{lastSubmission.mode}</strong>
        </div>
        <div className="preview-cell">
          <span className="preview-label">Target Language</span>
          <strong className="mono">{lastSubmission.targetLanguage}</strong>
        </div>
        <div className="preview-cell">
          <span className="preview-label">Prompt ID</span>
          <strong className="mono">{lastSubmission.promptId}</strong>
        </div>
        {isVoice ? (
          <>
            <div className="preview-cell">
              <span className="preview-label">Audio MIME Type</span>
              <strong className="mono">{lastSubmission.mimeType}</strong>
            </div>
            <div className="preview-cell">
              <span className="preview-label">Payload Size</span>
              <strong className="mono">{(lastSubmission.byteSize / 1024).toFixed(1)} KB</strong>
            </div>
            <div className="preview-cell">
              <span className="preview-label">Duration</span>
              <strong className="mono">{lastSubmission.durationSeconds}s</strong>
            </div>
          </>
        ) : (
          <div className="preview-cell">
            <span className="preview-label">Typed Answer</span>
            <strong>{lastSubmission.text}</strong>
          </div>
        )}
      </div>
    </section>
  );
}
