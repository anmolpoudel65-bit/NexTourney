# Sprint 1 Verification Guide — Project Setup & Basic UI

This document covers Sprint 1 deliverables (Tasks 3.1.1 – 3.1.4) and provides exact commands to migrate the PostgreSQL schema, start both workspaces, and verify runtime health and production builds.

## 1. Deliverables Summary

- **Task 3.1.1 — Monorepo Project Structure:**
  - Root `package.json` with npm workspaces (`client`, `server`) and `dev`, `build`, `lint`, `typecheck` scripts.
  - `database/migrations/001_initial_schema.sql` and `database/seed.sql`.
  - `docs/README.md`, `docs/.env.example`, and `docs/sprint-1-verification.md`.
- **Task 3.1.2 — Next.js & Express/TypeScript Environment:**
  - `client/` configured with Next.js App Router, TypeScript, and Tailwind CSS dark esports theme (`#0F172A` deep slate surfaces, `#2563EB` electric blue primary accent, `#0D9488` teal live/status indicator).
  - Responsive shared shell (`Navbar`, `Footer`, and `RootLayout`) linking **Tournaments** (`/tournaments`), **Live Watch Parties** (`/watch-parties`), **Host Tournament** (`/host`), **Login** (`/login`), and **Register** (`/register`).
  - Unified Tournament Hub rendered at `/` and `/tournaments` with game filter pills (`All`, `Valorant`, `League of Legends`, `PUBG Mobile`, `MLBB`) and status tabs (`All`, `Ongoing`, `Upcoming`) synchronized to URL query params (`?game=&status=`).
  - `/login` and `/register` interactive UI forms with client-side validation ready for Sprint 2 JWT authentication.
  - `server/` configured with Express + TypeScript (`tsx`), `cors`, `helmet`, `cookie-parser`, `morgan`, `dotenv`, `Socket.io` connection logging, and `GET /api/health`.
- **Task 3.1.3 — PostgreSQL Schema & Initial Migrations:**
  - Explicit `pg` `Pool` configured in `server/src/db.ts` executing `SELECT 1 AS ok` for `/api/health`.
  - `database/migrations/001_initial_schema.sql` defines `users`, `teams`, `tournaments`, `registrations`, `payments`, `matches`, `watch_rooms`, and `dispute_tickets` with UUID primary keys (`gen_random_uuid()`), timestamps, foreign keys, `CHECK` constraints, `UNIQUE` constraints, and query indexes.

## 2. Exact Verification Commands

### 1. Run SQL Migration & Seed Against PostgreSQL / Supabase

Using `psql` (Bash / macOS / Linux):

```bash
psql "$DATABASE_URL" -f database/migrations/001_initial_schema.sql
psql "$DATABASE_URL" -f database/seed.sql
```

Using Windows PowerShell:

```powershell
psql $env:DATABASE_URL -f database/migrations/001_initial_schema.sql
psql $env:DATABASE_URL -f database/seed.sql
```

*(For Supabase hosted projects, run the contents of `database/migrations/001_initial_schema.sql` followed by `database/seed.sql` in the Supabase SQL Editor.)*

### 2. Install & Start Both `client` and `server`

```bash
npm install
npm run dev
```

- Client runs on `http://localhost:3000`
- Server + Socket.io runs on `http://localhost:5000`

### 3. Verify Health Endpoint & Zero-Error Production Build

Verify `GET http://localhost:5000/api/health`:

```bash
curl -i http://localhost:5000/api/health
```

PowerShell equivalent:

```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/health
```

Expected JSON payload (`db` reports `"connected"` when PostgreSQL is reachable via `DATABASE_URL`, or `"disconnected"` otherwise):

```json
{
  "status": "ok",
  "db": "connected",
  "timestamp": "2026-12-09T09:00:00.000Z"
}
```

Verify strict TypeScript checking, linting, and production build across both workspaces:

```bash
npm run typecheck
npm run lint
npm run build
```

## 3. Observed Sprint 1 Verification Results

- `npm run typecheck`: Passed with 0 TypeScript errors across `@nextourney/server` and `@nextourney/client`.
- `npm run lint`: Passed with 0 ESLint errors across `@nextourney/server` and `@nextourney/client`.
- `npm run build`: Passed cleanly (`tsc -p tsconfig.json` for `server` and `next build` on Next.js 16.5.1 Turbopack for `client`, all static routes generated).
- `GET http://localhost:5000/api/health`: Verified HTTP `200` returning `{ "status": "ok", "db": "disconnected", "timestamp": "..." }` (PostgreSQL server not installed in local verification environment; graceful fallback verified both without `DATABASE_URL` and when pointing at an unreachable local Postgres port).
- `Socket.io`: Verified HTTP `200` Engine.IO v4 handshake on `/socket.io/?EIO=4&transport=polling`.
- Client Routes: Verified HTTP `200` on `/`, `/tournaments?game=Valorant&status=Ongoing`, `/watch-parties`, `/host`, `/login`, and `/register`.
