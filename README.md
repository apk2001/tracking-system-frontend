# Tracking System — Frontend

React + Vite UI for the personal tracking system. Two tabs: **Inputs** (a form per category, each with its own submit button) and **Dashboard** (pick a category from the nav to see its 10 most recent entries).

## Prerequisites

- Node.js 18+
- The backend running at `http://localhost:8080` (see `../backend/README.md`)

## Run

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build

```bash
npm run build
```

By default the app calls the backend at `http://localhost:8080/api`. To point at a different backend (e.g. in production), set `VITE_API_BASE_URL` at build time — see `.env.example`.

## Deploy (Render)

`render.yaml` defines this as a Render Static Site (build: `npm install && npm run build`, publish: `dist`), with an SPA rewrite so client-side routes work, and `VITE_API_BASE_URL` pointed at the deployed backend. In the Render dashboard: **New → Blueprint**, connect this repo, and Render provisions it from `render.yaml`. Update `VITE_API_BASE_URL` in the Render dashboard if your backend's URL differs from `https://tracking-system-backend.onrender.com`.
