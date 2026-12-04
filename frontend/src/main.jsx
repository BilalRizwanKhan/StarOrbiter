import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { AgeGate } from './components/AgeGate';
import { getAgeConfirmed, saveAgeConfirmed } from './services/apiClient';
import './index.css';

/**
 * @purpose Decides whether the visitor sees the 18+ gate or the game itself.
 * @inputs_outputs Takes no props; renders `<AgeGate />` until the confirmation is stored, then `<App />`.
 * @why_built_this_way Gating above `<App />` means the game never mounts — so no daily challenge, microphone prompt, or Gemini call — for a visitor who has not confirmed they are an adult.
 * @failure_modes If `localStorage` is blocked the confirmation cannot persist, so the gate reappears on every reload rather than silently assuming consent.
 */
function Root() {
  const [ageConfirmed, setAgeConfirmed] = useState(() => getAgeConfirmed());

  function handleConfirmAge() {
    saveAgeConfirmed();
    setAgeConfirmed(true);
  }

  return ageConfirmed ? <App /> : <AgeGate onConfirm={handleConfirmAge} />;
}

/**
 * @purpose Mounts the React application into the `#root` DOM element inside StrictMode.
 * @inputs_outputs Takes no inputs; locates `#root` and renders `<Root />` into it.
 * @why_built_this_way Running in `StrictMode` during development surfaces accidental impure side effects in `useAudioRecorder` (such as leaked microphone streams or unrevoked object URLs) early.
 * @failure_modes Throws an explicit error if `#root` is missing from `index.html` instead of failing silently inside ReactDOM.
 */
function mountApp() {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root element #root was not found in index.html');
  }
  createRoot(rootElement).render(
    <StrictMode>
      <Root />
    </StrictMode>,
  );
}

mountApp();
