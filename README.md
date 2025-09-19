# OSV → Slack Integration (Node.js + TypeScript)

> Standalone app that polls a `package.json`, scans newly added/updated npm packages using the OSV API, and sends Slack DMs with the results. Includes a minimal React dashboard.

## Features

- Polls for changes in `package.json` (configurable interval)
- Scans only new/updated packages using OSV API
- Sends Slack DM per package with vulnerabilities summary
- Persists scan state to a local JSON file so notifications are not duplicated
- REST API to trigger scans and fetch current tracked state
- Minimal React dashboard to visualize tracked packages and last poll time
- Jest tests for scanner core and API health
- Clear modular structure ready for extension

## Project Structure

See the provided folder tree in the task. Backend code lives in `src/`, frontend (React + Vite) in `frontend/`.

## Getting Started

1. **Install dependencies**

```bash
npm install
```

> The frontend has its own `package.json`. A `postinstall` script attempts to run `npm install` in `frontend/` automatically; if it fails, run it manually: `cd frontend && npm install`.

2. **Configure environment**

Copy `.env` to `.env.local` (or edit `.env`) and fill values:

```
PORT=4000
PACKAGE_JSON_PATH=./package.json
SCAN_STATE_PATH=./scan-state.json
POLL_INTERVAL_MS=30000

SLACK_BOT_TOKEN=your-bot-token
SLACK_USER_ID=U12345678
OSV_API_BASE=https://api.osv.dev/v1
```

3. **Run in dev**

```bash
npm run dev
```

Backend starts at `http://localhost:4000`. Polling runs in the same process.

4. **Frontend**

```bash
npm run frontend
```

Open the printed URL (defaults to `http://localhost:5173`). The dashboard expects the backend at `http://localhost:4000` (override with `VITE_API_BASE`).

## API

- `GET /api/health` – health check
- `POST /api/scan` – trigger an immediate scan
- `GET /api/scans` – returns current scan-state (tracked packages and timestamps)

## Slack Notifications

- For each scanned package:
  - If **no vulnerabilities**: `✅ <name>@<version>: The package is free from any known vulnerabilities.`
  - If **vulnerabilities found**: a list of `id`, `summary`, and best-effort remediation (based on first fixed version in OSV ranges).

> The app opens a DM channel with the configured `SLACK_USER_ID` via `conversations.open` and posts using `chat.postMessage`.

## Extensibility

- Add more notification channels by extracting Slack logic to a dedicated service (e.g., `core/notify/`).
- Swap `FileStorage` with a database without changing scanner logic.
- Extend dashboard to show vulnerabilities history, charts, etc.

## Tests

```bash
npm test
```

- Unit test for scanner service (mocks OSV API)
- Integration test for API health (uses `supertest`)