import { useState } from 'react';

/**
 * @purpose Blocks the game until the visitor confirms they are 18 or older, as the Gemini API Additional Terms require.
 * @inputs_outputs Takes `onConfirm` (function); renders a full-screen stellar-arcade card and calls `onConfirm` on the 18+ button.
 * @why_built_this_way The Gemini API is licensed for professional use by adults, so the age check and the notice about voice audio going to Google belong on the very first screen — before any microphone or API request can happen.
 * @failure_modes Declining switches the card to a plain "not available" message instead of mounting the game; nothing is sent to the backend either way.
 */
export function AgeGate({ onConfirm }) {
  const [declined, setDeclined] = useState(false);

  return (
    <div className="theme-root stage-orbit">
      <div className="age-gate-screen">
        <section className="card age-gate-card" aria-labelledby="age-gate-title">
          <span className="age-gate-kicker">STARBOUNDERS ARCADE · AGE CHECK</span>
          <h1 className="age-gate-title" id="age-gate-title">
            {declined ? 'NOT AVAILABLE' : 'ADULTS ONLY · 18+'}
          </h1>

          {declined ? (
            <>
              <p className="age-gate-body">
                StarOrbiter is a professional vocabulary trainer for working adults and is not
                available to visitors under 18. Close this tab, or come back once you are 18 or
                older.
              </p>
              <div className="age-gate-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-full"
                  onClick={() => setDeclined(false)}
                >
                  ← GO BACK
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="age-gate-body">
                StarOrbiter is a career vocabulary trainer for working professionals — interview
                practice, client pitching, and freelance vocabulary. It is built on the Google
                Gemini API, which is licensed for professional use by adults aged 18 or over.
              </p>
              <ul className="age-gate-list">
                <li>
                  When you answer by voice, your recording is sent to Google&apos;s Gemini API to be
                  transcribed and scored.
                </li>
                <li>
                  Your audio is not stored on our servers after the answer is scored, and it is not
                  used to train any model we control.
                </li>
                <li>
                  Please do not record other people without their permission, and keep names,
                  addresses and other personal details out of your answers.
                </li>
              </ul>
              <p className="age-gate-note">
                By continuing you confirm that you are 18 years of age or older.
              </p>
              <div className="age-gate-actions">
                <button type="button" className="btn btn-primary btn-full" onClick={onConfirm}>
                  I AM 18 OR OLDER — ENTER
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-full"
                  onClick={() => setDeclined(true)}
                >
                  I AM UNDER 18
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default AgeGate;
