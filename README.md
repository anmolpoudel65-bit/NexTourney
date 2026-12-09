# NexTourney

A real-time web-based esports tournament management platform unifying bracket orchestration, live match streaming & synchronized watch parties, match proof verification, localized eSewa/Khalti payment reconciliation, and AI rulebook assistance.

## Monorepo Structure

```text
nextourney/
├── client/      # Next.js (App Router, TypeScript, Tailwind CSS)
├── server/      # Node.js + Express + TypeScript + Socket.io
├── database/    # PostgreSQL schema migrations and seed scripts
├── docs/        # Setup guides, .env templates, and sprint verification docs
└── package.json # Root npm workspaces & dev/build/lint/typecheck scripts
```

## Quick Start

1. Copy environment templates:
   - `server/.env.example` -> `server/.env`
   - `client/.env.example` -> `client/.env.local`
2. Apply PostgreSQL schema and seed data:
   - `psql "$DATABASE_URL" -f database/migrations/001_initial_schema.sql`
   - `psql "$DATABASE_URL" -f database/seed.sql`
3. Install dependencies and start both workspaces:
   - `npm install`
   - `npm run dev`

See [docs/README.md](docs/README.md) and [docs/sprint-1-verification.md](docs/sprint-1-verification.md) for full Sprint 1 architecture and verification commands.
