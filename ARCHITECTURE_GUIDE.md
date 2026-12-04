# StarOrbiter — Architecture Guide

> Living architectural map and Buildathon Judge Q&A. Updated at the end of every milestone.
> **Current Milestone:** Full-Screen Widescreen / Vertical Mobile UI + 10-Question Timed Daily Run (25s) + Word Origin Fun Facts + Cumulative Total-XP Daily Ranking

---

## 1. File Map & Roles

| File | Role | Status |
| :--- | :--- | :--- |
| [ARCHITECTURE_GUIDE.md](file:///c:/Users/SCS/Downloads/lexicrowd/ARCHITECTURE_GUIDE.md) | Living map of every file and Judge Q&A reference | Active |
| [README.md](file:///c:/Users/SCS/Downloads/lexicrowd/README.md) | GitHub-ready README detailing setup, Cloud Run deployment, and where every file is imported/used | Added |
| [Dockerfile](file:///c:/Users/SCS/Downloads/lexicrowd/Dockerfile) | Multi-stage build compiling `frontend/dist` and serving via FastAPI + Uvicorn | Active |
| [.dockerignore](file:///c:/Users/SCS/Downloads/lexicrowd/.dockerignore) | Excludes `.env`, `.venv`, `node_modules`, and local `.db` files from container images | Active |
| [render.yaml](file:///c:/Users/SCS/Downloads/lexicrowd/render.yaml) | Render Blueprint with automatic HTTPS, `/api/health` probe, and 1 GB persistent SQLite disk | Active |
| [build_and_start.ps1](file:///c:/Users/SCS/Downloads/lexicrowd/build_and_start.ps1) | One-command Windows PowerShell script to build React, run `pytest`, and launch single-origin prod server | Active |
| **Frontend (`frontend/`)** | | |
| [frontend/package.json](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/package.json) | Frontend dependencies (`react`, `react-dom`, `vite`) and build/dev scripts | Active |
| [frontend/vite.config.js](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/vite.config.js) | Vite bundler config + `/api` proxy to FastAPI port `8000` during dev | Active |
| [frontend/index.html](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/index.html) | Viewport-aware HTML shell and typography imports | Active |
| [frontend/src/index.css](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/index.css) | Full-screen laptop 2-column grid (`100dvh`) + vertical mobile stack (`<1024px`), 25s timer bar, and fun-fact card | Updated |
| [frontend/src/main.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/main.jsx) | React 19 `StrictMode` root entry point | Active |
| [frontend/src/App.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/App.jsx) | Coordinates 10-question progression, 25s timer lifecycle, open-world languages, fun facts, and live leaderboard | Updated |
| [frontend/src/data/samplePrompts.js](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/data/samplePrompts.js) | 16 preset languages + `'Any Other Language…'` free-text resolver + practice prompt deck | Active |
| [frontend/src/hooks/useAudioRecorder.js](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/hooks/useAudioRecorder.js) | `MediaRecorder` hook + `checkMicSecureContext()` HTTPS guard, MIME probing, 15s clip cap, cleanup | Active |
| [frontend/src/hooks/useQuestionTimer.js](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/hooks/useQuestionTimer.js) | 25s countdown hook + `getTimerPulseConfig()` driving accelerating full-screen & answer-area red pulse below 10s | Updated |
| [frontend/src/services/apiClient.js](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/services/apiClient.js) | Client for `/api/daily`, `/api/daily/timeout`, `/api/leaderboard`, `/api/evaluate-speech`, and `/api/progress` | Updated |
| [frontend/src/components/HeaderBar.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/HeaderBar.jsx) | Full-width top bar with Streak/XP, **Red Pulse ON/OFF epilepsy-safety toggle + upward pointer hint**, Nickname, and Any-Language selector | Updated |
| [frontend/src/components/PromptCard.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/PromptCard.jsx) | Renders `1..10` question stepper pills, Start Run gate (with photosensitivity toggle banner), and live 25-second countdown bar | Updated |
| [frontend/src/components/VoiceRecorder.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/VoiceRecorder.jsx) | Tap-to-Speak recorder UI that auto-stops/locks cleanly if the 25s question timer expires | Updated |
| [frontend/src/components/TextFallback.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/TextFallback.jsx) | Noisy-room typed answer input synchronized with per-question resets and 25s timer lock | Updated |
| [frontend/src/components/EvaluationResultCard.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/EvaluationResultCard.jsx) | Displays rarity meter, XP delta, **Word Meaning & Origin Fun Fact**, timeout state, and Next Question button | Updated |
| [frontend/src/components/DailyLeaderboardCard.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/DailyLeaderboardCard.jsx) | Sticky widescreen sidebar (vertical card on mobile) ranking players by cumulative Total Daily XP (`X/10 Qs`) | Updated |
| [frontend/src/components/PixelWorldCanvas.jsx](file:///c:/Users/SCS/Downloads/lexicrowd/frontend/src/components/PixelWorldCanvas.jsx) | Low-resolution Three.js 3D voxel world (`image-rendering: pixelated`) for **Forest Climb** & **Daily Dive** stages | Added |
| [backend/app/services/agent_tools.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/services/agent_tools.py) | 3-Tool Agent services: Wiktionary/Free Dictionary cache check + SQLite `learner_memory` adaptive planner | Added |
| **Backend (`backend/`)** | | |
| [backend/requirements.txt](file:///c:/Users/SCS/Downloads/lexicrowd/backend/requirements.txt) | FastAPI, Uvicorn, `google-genai`, Pydantic, `python-multipart`, and Pytest dependencies | Active |
| [backend/app/config.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/config.py) | Immutable `Settings` dataclass (`gemini-3.5-flash-lite`, SQLite `database_path`, `frontend_dist_dir`) | Active |
| [backend/app/db/database.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/db/database.py) | SQLite DDL + safe column migrations for `crowd_answers`, `player_progress`, `daily_challenge_questions`, `daily_question_attempts`, and `daily_leaderboard` | Updated |
| [backend/app/db/state_store.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/db/state_store.py) | Mirrors `starorbiter.db` to a Cloud Storage object after writes and restores it on boot, so `learner_memory` + the Daily Leaderboard survive Cloud Run cold starts | Added |
| [backend/app/db/seed.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/db/seed.py) | Idempotent baseline crowd frequencies | Active |
| [backend/app/models/schemas.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/models/schemas.py) | Pydantic models including `word_fun_fact`, `DailyQuestionItem`, `RoundTimeoutRequest`, and `DailyLeaderboardResponse` | Updated |
| [backend/app/services/normalizer.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/services/normalizer.py) | `normalize_language_key()`, MIME cleanup, and Unicode-safe canonical word normalization | Active |
| [backend/app/services/gemini_evaluator.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/services/gemini_evaluator.py) | Single-hop `google-genai` evaluator returning transcript, validity, base word, pronunciation tip, and `word_fun_fact` | Updated |
| [backend/app/services/rarity_engine.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/services/rarity_engine.py) | Relative-frequency rarity scorer (`10–100`), XP/streak engine, and `record_timeout_progress()` | Updated |
| [backend/app/services/daily_service.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/services/daily_service.py) | 30-prompt bank, deterministic 10-question daily selection, per-question XP tracking, and cumulative Total-XP ranking | Updated |
| [backend/app/routers/daily.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/routers/daily.py) | `GET /api/daily` (10 questions + 25s limit), `GET /api/leaderboard`, and `POST /api/daily/timeout` | Updated |
| [backend/app/routers/speech.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/routers/speech.py) | `POST /api/evaluate-speech` (recording `question_index` `0..9` into cumulative daily XP), `/api/progress` | Updated |
| [backend/app/main.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/app/main.py) | FastAPI `create_app()` mounting `/api/health`, speech/daily routers, and single-origin `frontend/dist` | Active |
| [backend/tests/test_speech_api.py](file:///c:/Users/SCS/Downloads/lexicrowd/backend/tests/test_speech_api.py) | 12-test automated suite covering 10-question daily rotation, cumulative Total-XP ranking, 25s timeouts, and `word_fun_fact` | Updated |

---

## 2. End-to-End Game & Data Flow

1. **Randomized 10-Question Draw Per User & Per Run (`GET /api/daily`):** Keyed by `(challenge_date, player_id, run_seed)` via SHA-256 seeded sampling from the 30-prompt bank. Every user—and every new run—gets a different 10-question sequence (`time_limit_seconds = 25`).
2. **25-Second Fair Countdown (`useQuestionTimer.js`):** Starts when the player clicks **Start Question 1 of 10**, pauses immediately when **Submit** is clicked (`isPaused = isEvaluating`) so AI latency never steals player time, and calls `POST /api/daily/timeout` (`0 XP`, streak reset) if `0s` is reached first.
3. **Dictionary-Only + No Abbreviations + Model-Judged Rarity:** `POST /api/evaluate-speech` verifies that the word is a real dictionary entry (`is_dictionary_word = true`) and is **not** an abbreviation (`is_abbreviation = false` + `is_likely_abbreviation()`). Rarity is a **model estimate** of how commonly the word co-occurs with the prompt in search results — no search API is called. If the model judges the word unrelated (`in_google_search = false`), it receives the **lowest XP (`10 XP`, rarity `10`)**; otherwise it scores up to **`100` rarity**, plus `word_fun_fact` and `dictionary_definition`.
4. **Fair Cross-Question Daily Ranking:** Because Google Search rarity normalizes every question onto the same `10–100` scale, `record_daily_question_attempt()` sums `xp_earned` across the player's 10 randomized questions (`0..9`) so players with different question sets compete fairly on `daily_leaderboard`.

---

## 3. Judge Q&A (Presentation Reference)

### How do you keep the Daily Leaderboard fair when every user gets different questions each time?
- If two players get different questions, local crowd counts alone would be uneven across prompts. Instead, we grade every answer on a universal **model-judged search-association rarity scale (`10–100`)** (an estimate from the model's training knowledge — the app never claims a live search):
  - **Dictionary & Anti-Abbreviation Gate:** Words must exist in the target language's standard dictionary (`is_dictionary_word = true`), and abbreviations/acronyms (`"TV"`, `"A/C"`, `"fridge"`) are banned by both Gemini and `is_likely_abbreviation()` in `normalizer.py` (`0 XP`).
  - **Search-Match Floor & Ceiling:** Valid dictionary words the model judges absent from search associations for that question get the **lowest XP (`10 XP`, rarity `10`)**, obvious first-result answers get low rarity (`15–30`), and the rarest genuine dictionary answer gets **`100` (`Unique`)**. Summing XP across 10 questions on that normalized scale keeps rankings fair across any question draw.

### How does the 25-second timer stay fair when AI/network latency varies?
- `useQuestionTimer.js` separates thinking/speaking time from server inference time: the moment the player clicks **Submit**, `isPaused` turns `true`, freezing the 25s clock while FastAPI + Gemini evaluate. Once graded, the clock stays locked while the player reads the **Word Meaning & Origin Fun Fact** at their own pace until clicking **Next Question →**.

### How does the Daily Ranking prevent XP farming while rewarding all 10 questions?
- `daily_question_attempts` uses `(challenge_date, player_id, question_index)` (`0..9`) as a composite primary key. Your Daily Ranking score is `SUM(xp_earned)` across those 10 distinct slots: answering more of the 10 questions—and using rarer words + longer streaks—directly raises your Total Daily XP, while repeating Question 1 twenty times with `"apple"` cannot inflate your total beyond that slot's single best score.

### Does adding the Word Meaning & Origin Fun Fact slow down voice evaluation?
- No—`word_fun_fact` is a field inside the same `GeminiSpeechEvaluation` Pydantic `response_schema`. Gemini generates the transcription, validity check, canonical root word, pronunciation coaching, and etymology fun fact in **one single inference pass** (~25–35 extra output tokens, <150 ms difference).

### How does the UI adapt between full-screen laptop and vertical mobile, and how is photosensitivity handled?
- On laptop/desktop (`>= 1024px`), `.app-shell` fills `100%` width and `100dvh` height using a 2-column CSS Grid (`.arena-grid`: `1.55fr` active stage on the left + `1fr` full-height live Daily Ranking panel on the right).
- Below `1024px`, `@media (max-width: 1023px)` collapses `.arena-grid` into a single-column vertical flex flow with touch-sized controls and a 2x5 compact question stepper on narrow phones.
- **Photosensitivity / Epilepsy Safety:** A persistent **Red Pulse: ON / OFF (Safe)** button in `HeaderBar.jsx` (highlighted by a pointer callout `▲` aiming directly at the button, plus an inline toggle on the homepage Start screen) lets players disable all sub-10s red screen and answer-card pulsing in one click, persisted in `localStorage` and defaulting to OFF automatically when OS `prefers-reduced-motion` is enabled.

### How do the Daily Leaderboard and the agent's learner_memory survive a Cloud Run restart?
- They used to not. Cloud Run's container filesystem is an in-memory overlay discarded on scale-to-zero, and a Cloud Storage FUSE mount is not a substitute because it offers **no file locking** (concurrent writes are last-write-wins). `db/state_store.py` therefore mirrors the finished `starorbiter.db` file to a Cloud Storage object: it is restored before `init_db()` on boot, uploaded after each mutating API request (throttled to `STATE_FLUSH_SECONDS`), and flushed unconditionally on the SIGTERM shutdown hook. SQLite keeps a single writer (`--max-instances=1`), at most a few seconds of writes can be lost in a hard crash, and `/api/health` reports `state_mirroring` so the wiring is verifiable on the deployed service. Render needs none of this — its disk at `/data` is persistent.

### Does the rarity score come from a real Google Search?
- No, and the UI says so. `gemini_evaluator.py` explicitly instructs the model that it cannot browse and must not imply a lookup, and every surface (`agent_trace`, result badge, README) labels the score a **model estimate**. The one tool that makes a live network call is the Dictionary Verification tool (`dictionaryapi.dev` / Wiktionary + SQLite cache).
