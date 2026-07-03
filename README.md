# TV Time → Serializd

A single-page web app that helps you move your TV Time watch history to [Serializd](https://serializd.com) before TV Time goes offline.

Enter both account credentials once, follow live import progress, and finish with a summary of what moved. Available in **English** and **Persian (فارسی)**.

## Features

- Guided migration flow with live step-by-step progress (SSE)
- TV Time + Serializd credential validation up front
- Bilingual UI with URL-based language links (`?lang=fa`, `?lang=en`)
- Privacy-focused copy: credentials are used for verification only and are not retained
- Docker support with runtime API configuration (no rebuild needed to change the backend URL)

## Requirements

This repository is the **frontend only**. It talks to the Go migration API in the companion backend repo:

**[TV-Time-to-Serializd](https://github.com/AlirezaMoVali/TV-Time-to-Serializd)** — handles login, export, show lookup, and import.

Start the backend first (Docker quick start in that README). The API listens on `http://localhost:8080` by default.

For local frontend development, the Vite dev server proxies `/migrate` and `/tvtime` to that backend, so the browser stays same-origin and CORS is not required.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) with the [backend](https://github.com/AlirezaMoVali/TV-Time-to-Serializd) running on port `8080`.

## Configuration

Copy the example env file and adjust as needed:

```bash
cp .env.example .env
```

| Variable | When to set | Purpose |
|----------|-------------|---------|
| `VITE_API_BASE` | Production or cross-origin setups | URL the browser uses to call the migration API |

**Local development (recommended):** leave `VITE_API_BASE` unset. Vite proxies `/migrate` and `/tvtime` to the backend, so the browser stays on the same origin and CORS is not required.

**Production / Docker:** set `VITE_API_BASE` to the public API URL the user's browser should call, for example `https://api.example.com`. On the backend, set `CORS_ALLOWED_ORIGINS` to your frontend URL (see the [backend README](https://github.com/AlirezaMoVali/TV-Time-to-Serializd#configuration)).

## Docker

Build and run with Docker Compose:

```bash
docker compose up --build
```

The app is served at [http://localhost:8081](http://localhost:8081) by default.

Create a `.env` file next to `docker-compose.yml`:

```env
VITE_API_BASE=https://your-api.example.com
```

Compose passes that value into the container at startup and writes `runtime-config.js` before serving the built app.

| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `8081` | Port inside the container |
| `FRONTEND_PORT` | `8081` | Host port mapped in Compose |
| `VITE_API_BASE` | *(empty)* | Browser API base URL |

Without Compose:

```bash
docker build -t tvtime2serializd-front .
docker run --rm -p 8081:8081 \
  --env-file .env \
  tvtime2serializd-front
```

## Language

- Default: English
- Persian: use the in-app switcher or open with `?lang=fa` (also accepts `persian`, `farsi`)
- English: `?lang=en` or omit the query param

UI text, validation errors, and common API messages are translated on the client.

## How it works

1. You enter TV Time and Serializd credentials.
2. The backend validates both accounts and starts the migration job.
3. The UI streams live progress until the import completes or fails.
4. A summary shows results and any export options returned by the backend.

API request/response details for this UI live in the backend repo: [`docs/frontend-migrate-api.md`](https://github.com/AlirezaMoVali/TV-Time-to-Serializd/blob/main/docs/frontend-migrate-api.md).

## Development

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server on port 5173 |
| `npm run build` | Type-check and production build |
| `npm run preview` | Serve the production build locally |

**Stack:** Vite, React 19, TypeScript, native SSE, custom CSS (no component library).

## Privacy

The app includes an in-page privacy notice. In short: emails are hashed, session tokens are removed after import, and passwords are used once for verification and not stored.

## License

[MIT](LICENSE) © Alireza Mohammadvali
