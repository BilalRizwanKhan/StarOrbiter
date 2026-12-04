<#
@purpose: Builds the Vite React bundle, runs backend tests, and starts StarOrbiter as a single-origin production server on port 8000.
@inputs_outputs: Takes no CLI parameters; writes `frontend/dist/`, runs `pytest`, and starts `uvicorn` on `http://127.0.0.1:8000`.
@why_built_this_way: Testing the compiled single-origin server locally on `http://localhost:8000` (a browser secure context) verifies production asset serving and microphone recording together before deploying to HTTPS hosting.
@failure_modes: Stops immediately via `$ErrorActionPreference = "Stop"` and exit-code checks if `npm run build` or `pytest` fails.
#>
$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "[1/3] Building frontend production bundle..." -ForegroundColor Cyan
Push-Location (Join-Path $RootDir "frontend")
npm run build
if ($LASTEXITCODE -ne 0) { Pop-Location; exit $LASTEXITCODE }
Pop-Location

Write-Host "[2/3] Running backend test suite..." -ForegroundColor Cyan
Push-Location (Join-Path $RootDir "backend")
.\.venv\Scripts\python.exe -m pytest -v
if ($LASTEXITCODE -ne 0) { Pop-Location; exit $LASTEXITCODE }

Write-Host "[3/3] Starting single-origin production server at http://localhost:8000 ..." -ForegroundColor Green
.\.venv\Scripts\uvicorn.exe app.main:app --host 127.0.0.1 --port 8000
Pop-Location
