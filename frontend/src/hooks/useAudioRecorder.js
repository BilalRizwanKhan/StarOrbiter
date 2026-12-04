import { useCallback, useEffect, useRef, useState } from 'react';

const PREFERRED_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/ogg;codecs=opus',
  'audio/mp4',
];

const MAX_RECORDING_SECONDS = 15;

/**
 * @purpose Checks whether the page is running in a browser secure context where `getUserMedia` is permitted.
 * @inputs_outputs Takes no inputs; returns `{ isSecureContext, reason }`.
 * @why_built_this_way Browsers block microphone access on plain `http://` origins other than `localhost`/`127.0.0.1`; detecting `!window.isSecureContext` up front avoids generic "mic unavailable" confusion when testing over LAN IPs or misconfigured proxies.
 * @failure_modes Defaults safely to `true` during non-browser SSR checks and returns a clear HTTPS guidance message when `window.isSecureContext === false`.
 */
export function checkMicSecureContext() {
  if (typeof window === 'undefined') {
    return { isSecureContext: true, reason: '' };
  }
  if (window.isSecureContext === false) {
    return {
      isSecureContext: false,
      reason:
        'Microphone capture requires HTTPS (or http://localhost). Switch to HTTPS or use the noisy-room text fallback below.',
    };
  }
  return { isSecureContext: true, reason: '' };
}

/**
 * @purpose Selects the best audio MIME type supported by the current browser's MediaRecorder implementation.
 * @inputs_outputs Takes no arguments; returns a supported MIME string (e.g., `'audio/webm;codecs=opus'`) or `''` to let the browser choose its default.
 * @why_built_this_way Safari/iOS requires `audio/mp4` whereas Chromium/Firefox prefer `audio/webm` or `audio/ogg`; probing `MediaRecorder.isTypeSupported` avoids `NotSupportedError` crashes across browsers and produces Gemini-compatible audio blobs.
 * @failure_modes If `MediaRecorder.isTypeSupported` is missing or returns false for every preferred format, returning `''` lets the browser pick its native container without throwing.
 */
export function pickSupportedMimeType() {
  if (typeof window === 'undefined' || typeof window.MediaRecorder === 'undefined') {
    return '';
  }
  if (typeof window.MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  for (const mimeType of PREFERRED_MIME_TYPES) {
    if (window.MediaRecorder.isTypeSupported(mimeType)) {
      return mimeType;
    }
  }
  return '';
}

/**
 * @purpose Maps raw `getUserMedia` / `MediaRecorder` DOM exceptions into user-friendly error categories and guidance.
 * @inputs_outputs Takes an `Error` or `DOMException` object; returns `{ code, message }` where `code` is one of `'permission-denied'`, `'no-microphone'`, `'unsupported'`, or `'recording-failed'`.
 * @why_built_this_way Raw browser `DOMException.name` values like `NotAllowedError` or `NotFoundError` confuse players; translating them lets the UI automatically surface the noisy-room text fallback with an accurate explanation.
 * @failure_modes Unknown or non-standard errors fall back to `'recording-failed'` with a safe generic message so no unhandled exception reaches the UI.
 */
export function classifyMicError(error) {
  const name = error?.name || '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return {
      code: 'permission-denied',
      message: 'Microphone permission was denied. Enable mic access in your browser or use the text fallback below.',
    };
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return {
      code: 'no-microphone',
      message: 'No microphone was detected on this device. Use the text fallback below to keep playing.',
    };
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return {
      code: 'recording-failed',
      message: 'Your microphone is busy in another app. Close the other app or switch to text input.',
    };
  }
  return {
    code: 'recording-failed',
    message: 'Could not start audio recording. Please try again or use text input.',
  };
}

/**
 * @purpose Formats elapsed recording seconds as `MM:SS` for the recorder HUD.
 * @inputs_outputs Takes `totalSeconds` (non-negative integer); returns a formatted string such as `'00:07'`.
 * @why_built_this_way A zero-padded monospace readout gives speakers immediate visual confirmation that the mic is actively capturing audio and prevents accidentally cutting off mid-word.
 * @failure_modes Negative or `NaN` values are clamped to `0` so the display never renders `NaN:NaN`.
 */
export function formatDuration(totalSeconds) {
  const safeSeconds = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0;
  const mins = String(Math.floor(safeSeconds / 60)).padStart(2, '0');
  const secs = String(safeSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

/**
 * @purpose React hook managing browser `MediaRecorder` capture, live timer, blob URL lifecycle, and hardware cleanup.
 * @inputs_outputs Takes no inputs; returns `{ isSupported, isRecording, durationSeconds, audioBlob, audioUrl, mimeType, error, startRecording, stopRecording, resetRecording }`.
 * @why_built_this_way We chose `MediaRecorder` over the browser `Web Speech API` (`SpeechRecognition`) because Web Speech API has spotty Firefox/Safari support, weak multilingual switching, and sends audio only to browser-vendor servers with no raw audio retained for Gemini pronunciation feedback. Capturing raw audio blobs keeps evaluation consistent across browsers.
 * @failure_modes Handles missing `MediaRecorder`/non-HTTPS contexts (`isSupported === false`), denied mic permissions, empty 0-byte recordings, auto-stops at 15 seconds to cap payload size, and revokes object URLs + stops media tracks on unmount to prevent memory or mic-LED leaks.
 */
export function useAudioRecorder() {
  const secureCheck = checkMicSecureContext();
  const isSecureContext = secureCheck.isSecureContext;
  const isSupported =
    isSecureContext &&
    typeof window !== 'undefined' &&
    Boolean(navigator?.mediaDevices?.getUserMedia) &&
    typeof window.MediaRecorder !== 'undefined';

  const [isRecording, setIsRecording] = useState(false);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [mimeType, setMimeType] = useState('');
  const [error, setError] = useState(null);

  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  /**
   * @purpose Stops active microphone tracks and clears the recording interval timer.
   * @inputs_outputs Takes no inputs; returns nothing (mutates refs to release hardware and timers).
   * @why_built_this_way Centralizing stream and timer teardown prevents leaving the browser's red microphone indicator active after stopping, erroring, or unmounting.
   * @failure_modes Guards against null refs so calling cleanup multiple times is idempotent and never throws.
   */
  const cleanupHardware = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  }, []);

  /**
   * @purpose Revokes any previous `URL.createObjectURL` audio preview and clears captured blob state.
   * @inputs_outputs Takes no inputs; returns nothing (resets `audioBlob`, `audioUrl`, `mimeType`, `durationSeconds`, and `error`).
   * @why_built_this_way Object URLs hold recorded audio buffers in browser memory until revoked; explicitly revoking before re-recording prevents memory growth across rounds.
   * @failure_modes Checks that `audioUrl` is non-empty before calling `URL.revokeObjectURL`.
   */
  const resetRecording = useCallback(() => {
    setAudioUrl((prevUrl) => {
      if (prevUrl) {
        URL.revokeObjectURL(prevUrl);
      }
      return '';
    });
    setAudioBlob(null);
    setMimeType('');
    setDurationSeconds(0);
    setError(null);
  }, []);

  /**
   * @purpose Stops an active `MediaRecorder` session if one is currently recording.
   * @inputs_outputs Takes no inputs; returns nothing (triggers `MediaRecorder.onstop` asynchronously).
   * @why_built_this_way Checking `recorder.state === 'recording'` avoids `InvalidStateError` if the user double-clicks Stop or hits the 15-second auto-stop boundary simultaneously.
   * @failure_modes If the recorder is already inactive, it safely cleans up any leftover stream tracks without throwing.
   */
  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state === 'recording') {
      recorder.stop();
    } else {
      cleanupHardware();
      setIsRecording(false);
    }
  }, [cleanupHardware]);

  /**
   * @purpose Requests microphone access, starts `MediaRecorder`, and captures audio chunks into a `Blob`.
   * @inputs_outputs Async function taking no inputs; updates hook state with recording status, audio blob, or classified error.
   * @why_built_this_way Asking for `echoCancellation` and `noiseSuppression` improves speech clarity for Gemini transcription in everyday rooms without requiring external audio libraries.
   * @failure_modes Rejects gracefully if `isSupported` is false, mic permission is denied, or the resulting recording is empty (0 bytes), releasing hardware tracks in every exit path.
   */
  const startRecording = useCallback(async () => {
    if (!isSupported) {
      setError({
        code: 'unsupported',
        message: 'Audio recording requires a modern browser over HTTPS or localhost. Use the text fallback below.',
      });
      return;
    }

    resetRecording();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const selectedMime = pickSupportedMimeType();
      const recorder = selectedMime
        ? new MediaRecorder(stream, { mimeType: selectedMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        cleanupHardware();
        setIsRecording(false);

        const resolvedMime = recorder.mimeType || selectedMime || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: resolvedMime });
        chunksRef.current = [];

        if (blob.size === 0) {
          setError({
            code: 'recording-failed',
            message: 'Captured audio was empty. Hold or record for at least 1 second, or use text input.',
          });
          return;
        }

        const objectUrl = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(objectUrl);
        setMimeType(resolvedMime);
      };

      recorder.onerror = () => {
        cleanupHardware();
        setIsRecording(false);
        setError({
          code: 'recording-failed',
          message: 'An audio recording error occurred. Please retry or use text input.',
        });
      };

      recorder.start(250);
      setIsRecording(true);
      setDurationSeconds(0);

      timerRef.current = setInterval(() => {
        setDurationSeconds((prev) => {
          const next = prev + 1;
          if (next >= MAX_RECORDING_SECONDS) {
            stopRecording();
          }
          return next;
        });
      }, 1000);
    } catch (err) {
      cleanupHardware();
      setIsRecording(false);
      setError(classifyMicError(err));
    }
  }, [cleanupHardware, isSupported, resetRecording, stopRecording]);

  useEffect(() => {
    return () => {
      const recorder = mediaRecorderRef.current;
      if (recorder && recorder.state === 'recording') {
        recorder.stop();
      }
      cleanupHardware();
    };
  }, [cleanupHardware]);

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  return {
    isSecureContext,
    secureContextReason: secureCheck.reason,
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
  };
}
