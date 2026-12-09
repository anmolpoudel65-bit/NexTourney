# NexTourney Documentation — Sprint 1

**NexTourney** is a full-stack real-time esports tournament management platform designed for grassroots, collegiate, and regional competitive gaming.

## Architecture Overview

| Workspace / Folder | Stack | Purpose |
| --- | --- | --- |
| `client/` | Next.js App Router, TypeScript, Tailwind CSS | Responsive dark esports UI, tournament hub with `?game=&status=` query sync, auth UI shells |
| `server/` | Node.js, Express, TypeScript, Socket.io, `pg` | REST API (`/api/health` with live `SELECT 1`), WebSocket connection & room lifecycle, PostgreSQL pool |
| `database/` | PostgreSQL SQL | `001_initial_schema.sql` (8 core tables + constraints + indexes) and `seed.sql` |
| `docs/` | Markdown & Env Templates | Setup documentation, `.env.example`, and Sprint 1 verification report |

## Design System Tokens (Sprint 1)

- **Surface Base:** `#0F172A` (Deep Slate)
- **Elevated Card Surface:** `#131F38` / `#1E293B`
- **Primary Accent:** `#2563EB` (Electric Blue)
- **Live / Status Accent:** `#0D9488` (Teal)

## Local Setup

1. **Install dependencies from root:**
   ```bash
   npm install
   ```
2. **Configure environment files:**
   - Copy `server/.env.example` to `server/.env` and update `DATABASE_URL`.
   - Copy `client/.env.example` to `client/.env.local`.
3. **Run PostgreSQL schema migration & seed script:**
   ```bash
   psql "$DATABASE_URL" -f database/migrations/001_initial_schema.sql
   psql "$DATABASE_URL" -f database/seed.sql
   ```
4. **Run both workspaces concurrently:**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:3000`
   - Backend API & Socket.io: `http://localhost:5000`
   - Health endpoint: `GET http://localhost:5000/api/health`
