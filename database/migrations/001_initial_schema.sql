-- ============================================================================
-- NexTourney Initial PostgreSQL Schema Migration (001)
-- Sprint 1 — Core relational entities, constraints, foreign keys, and indexes
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users & Role-Based Access Control
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'PLAYER'
    CHECK (role IN ('PLAYER', 'ORGANIZER', 'REFEREE', 'ADMIN')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Teams & Rosters
CREATE TABLE IF NOT EXISTS teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  captain_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  name VARCHAR(100) NOT NULL,
  tag VARCHAR(16) NOT NULL,
  game_title VARCHAR(80) NOT NULL,
  roster_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tournaments
CREATE TABLE IF NOT EXISTS tournaments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organizer_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  title VARCHAR(160) NOT NULL,
  game_title VARCHAR(80) NOT NULL,
  format VARCHAR(20) NOT NULL
    CHECK (format IN ('SINGLE_ELIM', 'DOUBLE_ELIM', 'SWISS', 'ROUND_ROBIN')),
  entry_fee_npr INTEGER NOT NULL DEFAULT 0 CHECK (entry_fee_npr >= 0),
  max_teams INTEGER NOT NULL CHECK (max_teams >= 2),
  status VARCHAR(20) NOT NULL DEFAULT 'UPCOMING'
    CHECK (status IN ('UPCOMING', 'ONGOING', 'COMPLETED')),
  rulebook_text TEXT NOT NULL DEFAULT '',
  starts_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Tournament Registrations
CREATE TABLE IF NOT EXISTS registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  payment_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
    CHECK (payment_status IN ('PENDING', 'VERIFIED', 'REJECTED')),
  checked_in BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (tournament_id, team_id)
);

-- 5. Localized Payments (eSewa / Khalti / Manual Slip)
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id UUID NOT NULL REFERENCES registrations(id) ON DELETE CASCADE,
  provider VARCHAR(20) NOT NULL
    CHECK (provider IN ('ESEWA', 'KHALTI', 'MANUAL')),
  transaction_uuid VARCHAR(120) UNIQUE,
  ref_id VARCHAR(120) UNIQUE,
  amount_npr INTEGER NOT NULL CHECK (amount_npr >= 0),
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'COMPLETE', 'FAILED')),
  verified_at TIMESTAMPTZ
);

-- 6. Bracket Matches
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  round_no INTEGER NOT NULL CHECK (round_no >= 1),
  match_no INTEGER NOT NULL CHECK (match_no >= 1),
  team_a_id UUID REFERENCES teams(id) ON DELETE SET NULL,
  team_b_id UUID REFERENCES teams(id) ON DELETE SET NULL,
  score_a INTEGER NOT NULL DEFAULT 0 CHECK (score_a >= 0),
  score_b INTEGER NOT NULL DEFAULT 0 CHECK (score_b >= 0),
  winner_id UUID REFERENCES teams(id) ON DELETE SET NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'SCHEDULED'
    CHECK (status IN ('SCHEDULED', 'LIVE', 'DISPUTED', 'COMPLETED')),
  proof_url TEXT,
  UNIQUE (tournament_id, round_no, match_no),
  CHECK (team_a_id IS NULL OR team_b_id IS NULL OR team_a_id <> team_b_id)
);

-- 7. Synchronized Watch Party & Live Stream Rooms
CREATE TABLE IF NOT EXISTS watch_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL UNIQUE REFERENCES matches(id) ON DELETE CASCADE,
  host_user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  stream_mode VARCHAR(20) NOT NULL
    CHECK (stream_mode IN ('LIVE_WEBRTC', 'HLS_VOD')),
  media_url TEXT,
  is_playing BOOLEAN NOT NULL DEFAULT FALSE,
  timestamp_sec NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (timestamp_sec >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Match Dispute Tickets
CREATE TABLE IF NOT EXISTS dispute_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  raised_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  reason TEXT NOT NULL,
  evidence_url TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'OPEN'
    CHECK (status IN ('OPEN', 'RESOLVED')),
  resolution_note TEXT,
  resolved_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Query Performance Indexes
CREATE INDEX IF NOT EXISTS idx_teams_captain_id ON teams (captain_id);
CREATE INDEX IF NOT EXISTS idx_tournaments_game_status ON tournaments (game_title, status);
CREATE INDEX IF NOT EXISTS idx_tournaments_starts_at ON tournaments (starts_at);
CREATE INDEX IF NOT EXISTS idx_registrations_tournament_id ON registrations (tournament_id);
CREATE INDEX IF NOT EXISTS idx_payments_registration_id ON payments (registration_id);
CREATE INDEX IF NOT EXISTS idx_matches_tournament_round ON matches (tournament_id, round_no, match_no);
CREATE INDEX IF NOT EXISTS idx_dispute_tickets_match_status ON dispute_tickets (match_id, status);
