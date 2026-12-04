import { useEffect, useRef, useState } from 'react';

/**
 * @purpose Computes whether the urgency red pulse should run and how fast it should accelerate as `secondsLeft` approaches zero.
 * @inputs_outputs Takes `secondsLeft` (number), `isActive` (boolean), `isPaused` (boolean), and `pulseEnabled` (boolean); returns `{ isUrgent, pulseDurationSec, intensity }`.
 * @why_built_this_way Checking `pulseEnabled` right inside the central pulse helper guarantees a single OFF switch suppresses every flashing effect across the screen and answer cards for photosensitive/epileptic players.
 * @failure_modes Returns `{ isUrgent: false, pulseDurationSec: 0, intensity: 0 }` when `pulseEnabled` is false, paused, inactive, `>= 10s`, `<= 0s`, or given invalid numbers.
 */
export function getTimerPulseConfig(secondsLeft, isActive, isPaused, pulseEnabled = true) {
  if (
    !pulseEnabled ||
    !isActive ||
    isPaused ||
    !Number.isFinite(secondsLeft) ||
    secondsLeft <= 0 ||
    secondsLeft >= 10
  ) {
    return { isUrgent: false, pulseDurationSec: 0, intensity: 0 };
  }

  const clamped = Math.max(1, Math.min(9, Math.floor(secondsLeft)));
  const pulseDurationSec = Number((0.18 + clamped * 0.1).toFixed(2));
  const intensity = Number((0.58 - clamped * 0.036).toFixed(2));

  return {
    isUrgent: true,
    pulseDurationSec,
    intensity,
  };
}

/**
 * @purpose Manages a per-question countdown timer (default 25 seconds) that pauses during AI evaluation and fires once on expiration.
 * @inputs_outputs Expects `{ durationSeconds, isActive, isPaused, resetKey, onExpire }`; returns `{ secondsLeft, progressPercent, isExpired }`.
 * @why_built_this_way Pausing the countdown while `isPaused` (`isEvaluating`) is true ensures network or Gemini latency never steals time from the player's 25-second thinking/speaking window.
 * @failure_modes Guards `onExpire` with `firedRef` so React StrictMode or rapid re-renders never trigger duplicate timeout API calls for the same question.
 */
export function useQuestionTimer({
  durationSeconds = 25,
  isActive = false,
  isPaused = false,
  resetKey = '',
  onExpire,
}) {
  const safeDuration = Number.isFinite(durationSeconds) && durationSeconds > 0 ? durationSeconds : 25;
  const [secondsLeft, setSecondsLeft] = useState(safeDuration);
  const onExpireRef = useRef(onExpire);
  const firedRef = useRef(false);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    setSecondsLeft(safeDuration);
    firedRef.current = false;
  }, [resetKey, safeDuration]);

  useEffect(() => {
    if (!isActive || isPaused) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          if (!firedRef.current) {
            firedRef.current = true;
            if (onExpireRef.current) {
              onExpireRef.current();
            }
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isActive, isPaused, resetKey]);

  const progressPercent = Math.max(0, Math.min(100, (secondsLeft / safeDuration) * 100));

  return {
    secondsLeft,
    progressPercent,
    isExpired: secondsLeft <= 0,
  };
}
