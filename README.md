# StarOrbiter — GDG "Agents of Change" Buildathon

**A voice-first vocabulary arena where a multimodal Gemini referee agent listens, verifies answers against a real dictionary, scores rarity, and rebuilds the next 10‑question run around the categories you keep fumbling.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)  •  [![Python 3.14](https://img.shields.io/badge/python-3.14-blue.svg)](https://www.python.org/)  •  [![Node](https://img.shields.io/badge/node-v20+-green.svg)](https://nodejs.org/)

---

## 🕹️ What it does

- **Voice or text answers** – speak into the mic or type when the microphone is blocked (common in shared Pakistani households).
- **Multimodal Gemini referee** – every answer goes through `gemini-3.5-flash-lite` with a strict JSON schema that returns transcript, dictionary validity, abbreviation flag, estimated rarity (10‑100), definition, pronunciation feedback and etymology.
- **Three‑tool agent loop** (visible in the `[AGENT TOOL TRACE]` panel):
  1. **Dictionary verification** – Free Dictionary API / Wiktionary with SQLite caching (1.2 s timeout).
  2. **Rarity & XP scorer** – blends the model's 10‑100 search‑association estimate with local crowd frequency (70/30) plus a streak bonus. Abbreviations and non‑dictionary words score 0 XP and break the streak.
  3. **Adaptive coach memory** – tracks misses/low‑rarity categories per player; the next 10‑question run surfaces the weakest categories.
- **Three.js pixel‑art voxel stages** (Forest Climb / Daily Dive) rendered at 1/4 resolution with `image-rendering: pixelated`.
- **10 adaptive questions per run**, 25‑second countdown, daily leaderboard ranked by total XP.
- **22 languages** (Urdu, Punjabi, Pashto, Sindhi, Saraiki, Arabic, Hindi, Spanish, French, German, Italian, Portuguese, Turkish, Russian, Mandarin, Japanese, Korean, Indonesian, Dutch, Swahili, Custom).
- **Epilepsy‑safe mode** toggles the red urgency pulse.
- **Career & Heritage tracks** written for working adults in Pakistan (job interviews, client pitching, bazaars, mehndi, rubab, tabla, etc.).

## 🧑‍💻 Tech stack

| Layer | Framework |
|---|---|
| Frontend | React 19 + Vite 6 + Three.js |
| Backend | FastAPI (Python 3.14) |
| AI | Google Gemini API (`gemini-3.5-flash-lite` + `gemini-flash-lite-latest` fallback) |
| Database | SQLite (single‑writer, mirrored to Cloud Storage object) |
| Deployment | Google Cloud Run (`--max-instances=1`) + Cloud Storage for state durability |
| Rate limiting | In‑process sliding‑window limiter (20 voice answers / 60 s) |
| Testing | `pytest` (20 tests passing) |

## 🤖 Agent type

StarOrbiter uses a **single agent** (the multimodal Gemini referee) that orchestrates every answer. The agent calls three deterministic tools on each turn:

1. **Dictionary verification** – queries a free dictionary API or Wiktionary, caches verdicts in SQLite.
2. **Rarity & XP scorer** – blends the model’s 10‑100 rarity estimate with local crowd‑frequency data (70/30) and a streak bonus.
3. **Adaptive coach memory** – records each player’s misses and low‑rarity categories; the next 10‑question run surfaces the weakest categories.

All tool calls are synchronous within the `POST /api/evaluate‑speech` request. There is no separate planning or delegating agent – the same agent performs perception, validation, scoring, and memory updating, making the "real work" explicit and visible in the `[AGENT TOOL TRACE]` panel. This satisfies the “agents do real work at the core” requirement while keeping the system simple and single‑instance compatible.

## 🚀 Getting started (for repo downloaders)

This section is for anyone who clones the repository and wants to run StarOrbiter on their own machine.

### Prerequisites

- **Python 3.11+** (3.14 is known to work)
- **Node.js 20+** (with npm)
- **Git** (to clone)
- **A Gemini API key** from a Google Cloud project with the Gemini API enabled

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/starorbiter.git
cd starorbiter
```

### 2. Set up environment variables

```bash
cp backend/.env.example backend/.env
# then open backend/.env and set GEMINI_API_KEY="your_key_here"
```

### 3. Create a Python virtual environment and install dependencies

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\pip install -r requirements.txt
# macOS / Linux
.venv/bin/pip install -r requirements.txt
```

### 4. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 5. Build the frontend

```bash
npm run build   # produces frontend/dist
```

### 6. Run the test suite (optional but recommended)

```bash
cd ../backend
.venv\Scripts\python -m pytest -q   # Windows
# .venv/bin/python -m pytest -q      # macOS / Linux
```

You should see **20 passed** (2 warnings are normal).

### 7. Start the development server

```bash
# From the backend directory
cd backend
.venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
# or on macOS/Linux: .venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

The server will serve the built React app from `frontend/dist` and the FastAPI API from the same origin.

### 8. Open the app

- **Web UI:** http://127.0.0.1:8000
- **Health check:** http://127.0.0.1:8000/api/health

Expected health response:

```json
{"status":"ok","gemini_configured":true,"model":"gemini-3.5-flash-lite"}
```

### 9. Verify it works

1. Open the app in your browser.
2. Click **“I am 18+”** on the age‑gate screen.
3. Select a track (e.g., *PK Career & Freelance*) and a language (e.g., *English (Career)*).
4. Start a run and try **speaking** a word (or **typing** it) that matches the prompt.
5. After the answer, check the **[AGENT TOOL TRACE]** panel on the result card to see the three tools fire in order.
6. Open the browser DevTools → **Console** – there should be no red errors.
7. Open **Network** tab and confirm `POST /api/evaluate-speech` returns `200 OK` with a JSON body containing `agent_trace`.

### Troubleshooting

| Symptom | Fix |
|---|---|
| `ModuleNotFoundError: No module named 'app'` | Make sure you run `uvicorn` from the `backend/` folder, not the project root. |
| `gemini_configured: false` | Check that `backend/.env` exists and contains a valid `GEMINI_API_KEY`. Restart the server after editing `.env`. |
| Microphone not working | Browsers only expose `MediaRecorder` on **HTTPS** or **localhost**. Use `http://127.0.0.1:8000` (not `http://localhost:8000` on Windows). |
| `Address already in use` | Another process is on port 8000. Either kill it or start the server on a different port (`--port 8001`) and update the frontend if needed. |
| Tests fail with `APIError` | Usually a missing or invalid Gemini key. Set `GEMINI_API_KEY` in `backend/.env` and re‑run. |

## 🏃‍♂️ Local development

**One‑command (Windows PowerShell):**

```powershell
powershell -ExecutionPolicy Bypass -File .\build_and_start.ps1
```

This builds `frontend/dist`, runs `pytest`, and starts Uvicorn on `http://127.0.0.1:8000`.

**Manual steps:**

```powershell
copy backend\.env.example backend\.env   # then set GEMINI_API_KEY
cd backend && python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

**Health check:** `http://localhost:8000/api/health`

```json
{"status":"ok","gemini_configured":true,"model":"gemini-3.5-flash-lite"}
```

**Tests:** `cd backend && .venv\Scripts\python -m pytest -q` — 20 passing.

**Frontend build:** `cd frontend && npm run build`

## ☁️ Deployment

The app is designed for **Google Cloud Run** with a single instance (`--max-instances=1`) because SQLite is single‑writer. The finished `starorbiter.db` is mirrored to a Cloud Storage object after each write and restored on boot so `learner_memory` and the Daily Leaderboard survive cold starts.

**Deploy (after crediting the GCP project):**

```bash
gcloud run deploy starorbiter \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --max-instances=1 \
  --set-env-vars GEMINI_API_KEY="YOUR_KEY",STATE_BUCKET="YOUR_BUCKET",STATE_OBJECT="starorbiter.db"
```

The Cloud Run service provides a managed HTTPS certificate, which is also what makes browser `MediaRecorder` microphone permissions work on desktop and mobile.

## 💰 Google Cloud credits (compulsory)

*Every team must redeem and use Google Cloud credits and provide proof of redemption and what they were used for.*

- **Billing account ID:** `[TO FILL]`
- **GCP project ID:** `[TO FILL]`
- **Credits redeemed (amount):** `[TO FILL]`
- **Redemption date:** `[TO FILL]`
- **Proof file/link:** `[TO FILL: e.g. proof/gcp-credits-redemption.png]`

**What the credits were spent on**

1. **Gemini API** (primary spend) – every voice answer = 1 multimodal `generateContent` call with a JSON response schema; typed answers = 1 text call; occasional fallback on 5xx/timeout. Models: `gemini-3.5-flash-lite` (primary), `gemini-flash-lite-latest` (fallback).
2. **Cloud Run** – container hosting with managed HTTPS.
3. **Cloud Storage** – mirrored `starorbiter.db` for state durability across cold starts (deliberately **not** mounted via FUSE because FUSE provides no file locking, which would silently corrupt SQLite).

**Monthly burn estimate at demo scale:** `[TO FILL after the first billing cycle]` – Gemini API, Cloud Run, Cloud Storage, egress.

## 🇵🇰 Think local — Pakistan

- **Track 2 "PK Career & Freelance"** – written for working adults: job interviews, client pitching, freelance rate negotiation, remote collaboration, sustainability, professional growth.
- **Track 3 "PK Heritage"** – bazaars, mehndi, truck art, Indus harvests, rubab & tabla, mehmaan nawazi, winter dry fruit.
- **Five Pakistani languages** first‑class: Urdu, Punjabi, Pashto, Sindhi, Saraiki — each with native‑script answers.
- **Text fallback** exists for noisy rooms, shared households, and browsers that block the microphone.
- **Economics** – a human coach costs PKR 15,000–40,000/month; StarOrbiter works as a browser tab on a mid‑range Android phone.

## 👥 Team

| Member | Role | Email |
|---|---|---|
| [TO FILL] | [TO FILL] | [TO FILL] |
| [TO FILL] | [TO FILL] | [TO FILL] |
| [TO FILL] | [TO FILL] | [TO FILL] |
| [TO FILL] | [TO FILL] | [TO FILL] |

_Solo builders are allowed – delete unused rows._

## 📦 Key endpoints

| Endpoint | Description |
|---|---|
| `POST /api/evaluate-speech` | Agent loop: perception → 3 tools → score + `[AGENT TOOL TRACE]` |
| `GET /api/daily` | 10 adaptive questions for the chosen track |
| `GET /api/leaderboard` | Daily ranking by total XP |
| `POST /api/daily/timeout` | Timer expiry, breaks streak |
| `GET /api/progress` | XP / streak hydration |
| `GET /api/health` | Config + state‑mirroring status |

## ⚠️ What is not claimed

- **Rarity is a model estimate, not a live Google Search.** The prompt forbids the model from claiming it browsed, and both the result card and the `[AGENT TOOL TRACE]` label it as an estimate.
- **No mobile app** – this is a responsive web app that works on any phone.
- **SQLite is single‑writer** – Cloud Run is pinned to `--max-instances=1`. Scaling out would require Cloud SQL or Firestore.

---

## 🛠️ Development notes (for judges)

- All 20 `pytest` tests pass; the suite covers MIME cleanup, normalization, abbreviation rejection, Google‑Search rarity, adaptive agent memory, Pakistan tracks, and SPA serving.
- The rate limiter is **in‑process** (no Redis) because deployment is single‑instance; the IP is taken from the **last** `X‑Forwarded‑For` hop so a forged prefix cannot reset the bucket.
- The fallback model is only attempted on **5xx or transport timeout**; a quota (`429`), auth (`401/403`) or malformed request (`400`) error fails fast instead of silently doubling the bill.
- An **18+ confirmation gate** (`AgeGate`) is rendered before any microphone prompt or daily‑challenge fetch, complying with Gemini API terms.

---

## 📄 License

MIT (see `LICENSE` if present).