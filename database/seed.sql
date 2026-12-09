-- ============================================================================
-- NexTourney Development Seed Data
-- Idempotent seed script for local development and Sprint verification.
-- NOTE: Password hashes below are placeholder non-login bcrypt format strings
--       for Sprint 1 schema validation; Sprint 2 replaces these with live hashes.
-- ============================================================================

INSERT INTO users (id, full_name, email, password_hash, role, avatar_url)
VALUES
  ('11111111-1111-4111-8111-111111111101', 'Aarav Shrestha', 'organizer@nextourney.dev', '$2b$10$sprint1PlaceholderOrganizerHash00000000000000000000', 'ORGANIZER', NULL),
  ('11111111-1111-4111-8111-111111111102', 'Sujan Gurung', 'captain.val@nextourney.dev', '$2b$10$sprint1PlaceholderPlayerOneHash00000000000000000000', 'PLAYER', NULL),
  ('11111111-1111-4111-8111-111111111103', 'Nisha Tamang', 'captain.pubg@nextourney.dev', '$2b$10$sprint1PlaceholderPlayerTwoHash00000000000000000000', 'PLAYER', NULL),
  ('11111111-1111-4111-8111-111111111104', 'Bikash Adhikari', 'referee@nextourney.dev', '$2b$10$sprint1PlaceholderRefereeHash0000000000000000000000', 'REFEREE', NULL),
  ('11111111-1111-4111-8111-111111111105', 'Anmol Poudel', 'admin@nextourney.dev', '$2b$10$sprint1PlaceholderAdminHash000000000000000000000000', 'ADMIN', NULL)
ON CONFLICT (email) DO NOTHING;

INSERT INTO teams (id, captain_id, name, tag, game_title, roster_json)
VALUES
  (
    '22222222-2222-4222-8222-222222222201',
    '11111111-1111-4111-8111-111111111102',
    'Kathmandu Phantoms',
    'KTM',
    'Valorant',
    '[{"ign":"PhantomSujan","role":"Duelist"},{"ign":"RiftKiran","role":"Controller"},{"ign":"ApexRohan","role":"Initiator"},{"ign":"SageBinod","role":"Sentinel"},{"ign":"ViperPrakash","role":"Flex"}]'::jsonb
  ),
  (
    '22222222-2222-4222-8222-222222222202',
    '11111111-1111-4111-8111-111111111103',
    'Pokhara Apex',
    'PKR',
    'Valorant',
    '[{"ign":"NishaAim","role":"Duelist"},{"ign":"LakeSideOp","role":"Sentinel"},{"ign":"AnnapurnaSmoke","role":"Controller"},{"ign":"DashDipak","role":"Initiator"},{"ign":"FlexSagar","role":"Flex"}]'::jsonb
  ),
  (
    '22222222-2222-4222-8222-222222222203',
    '11111111-1111-4111-8111-111111111103',
    'Himalayan Drop',
    'HMD',
    'PUBG Mobile',
    '[{"ign":"NishaIGL","role":"IGL"},{"ign":"SniperManish","role":"Sniper"},{"ign":"RushSuraj","role":"Assaulter"},{"ign":"SupportBibek","role":"Support"}]'::jsonb
  ),
  (
    '22222222-2222-4222-8222-222222222204',
    '11111111-1111-4111-8111-111111111102',
    'Everest Legends',
    'EVR',
    'MLBB',
    '[{"ign":"SujanJungler","role":"Jungle"},{"ign":"MidAayush","role":"Mid"},{"ign":"GoldSabin","role":"Gold"},{"ign":"ExpNabin","role":"EXP"},{"ign":"RoamKushal","role":"Roam"}]'::jsonb
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO tournaments (id, organizer_id, title, game_title, format, entry_fee_npr, max_teams, status, rulebook_text, starts_at)
VALUES
  (
    '33333333-3333-4333-8333-333333333301',
    '11111111-1111-4111-8111-111111111101',
    'Kathmandu Valorant Open — Season 1',
    'Valorant',
    'SINGLE_ELIM',
    1500,
    16,
    'ONGOING',
    'Standard 5v5 competitive ruleset. Map veto 15 minutes prior to match start. Screenshot proof required within 10 minutes of match completion.',
    NOW() - INTERVAL '2 days'
  ),
  (
    '33333333-3333-4333-8333-333333333302',
    '11111111-1111-4111-8111-111111111101',
    'Nepal Collegiate League of Legends Cup',
    'League of Legends',
    'DOUBLE_ELIM',
    2000,
    8,
    'UPCOMING',
    'Summoner''s Rift Tournament Draft. Pause limit 10 minutes per team per match. Roster lock 24 hours before kickoff.',
    NOW() + INTERVAL '5 days'
  ),
  (
    '33333333-3333-4333-8333-333333333303',
    '11111111-1111-4111-8111-111111111101',
    'Himalayan PUBG Mobile Squad Showdown',
    'PUBG Mobile',
    'SWISS',
    1000,
    32,
    'ONGOING',
    'TPP Squad Erangel & Miramar rotation. Emulators prohibited. Placement and kill proof screenshot mandatory.',
    NOW() - INTERVAL '1 day'
  ),
  (
    '33333333-3333-4333-8333-333333333304',
    '11111111-1111-4111-8111-111111111101',
    'MLBB Campus Championship',
    'MLBB',
    'ROUND_ROBIN',
    500,
    12,
    'UPCOMING',
    '5v5 Draft Pick custom lobby. Emote spam allowed; unsportsmanlike chat strictly penalized.',
    NOW() + INTERVAL '9 days'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO registrations (id, tournament_id, team_id, payment_status, checked_in)
VALUES
  ('44444444-4444-4444-8444-444444444401', '33333333-3333-4333-8333-333333333301', '22222222-2222-4222-8222-222222222201', 'VERIFIED', TRUE),
  ('44444444-4444-4444-8444-444444444402', '33333333-3333-4333-8333-333333333301', '22222222-2222-4222-8222-222222222202', 'VERIFIED', TRUE),
  ('44444444-4444-4444-8444-444444444403', '33333333-3333-4333-8333-333333333303', '22222222-2222-4222-8222-222222222203', 'PENDING', FALSE)
ON CONFLICT (tournament_id, team_id) DO NOTHING;

INSERT INTO payments (id, registration_id, provider, transaction_uuid, ref_id, amount_npr, status, verified_at)
VALUES
  ('55555555-5555-4555-8555-555555555501', '44444444-4444-4444-8444-444444444401', 'ESEWA', 'NX-TXN-20261209-001', 'ESEWA-REF-9001', 1500, 'COMPLETE', NOW() - INTERVAL '3 days'),
  ('55555555-5555-4555-8555-555555555502', '44444444-4444-4444-8444-444444444402', 'KHALTI', 'NX-TXN-20261209-002', 'KHALTI-REF-9002', 1500, 'COMPLETE', NOW() - INTERVAL '3 days'),
  ('55555555-5555-4555-8555-555555555503', '44444444-4444-4444-8444-444444444403', 'ESEWA', 'NX-TXN-20261209-003', NULL, 1000, 'PENDING', NULL)
ON CONFLICT (transaction_uuid) DO NOTHING;

INSERT INTO matches (id, tournament_id, round_no, match_no, team_a_id, team_b_id, score_a, score_b, winner_id, status, proof_url)
VALUES
  ('66666666-6666-4666-8666-666666666601', '33333333-3333-4333-8333-333333333301', 1, 1, '22222222-2222-4222-8222-222222222201', '22222222-2222-4222-8222-222222222202', 11, 9, NULL, 'LIVE', NULL)
ON CONFLICT (tournament_id, round_no, match_no) DO NOTHING;

INSERT INTO watch_rooms (id, match_id, host_user_id, stream_mode, media_url, is_playing, timestamp_sec)
VALUES
  ('77777777-7777-4777-8777-777777777701', '66666666-6666-4666-8666-666666666601', '11111111-1111-4111-8111-111111111101', 'HLS_VOD', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', TRUE, 142.50)
ON CONFLICT (match_id) DO NOTHING;

INSERT INTO dispute_tickets (id, match_id, raised_by, reason, evidence_url, status, resolution_note, resolved_by)
VALUES
  ('88888888-8888-4888-8888-888888888801', '66666666-6666-4666-8666-666666666601', '11111111-1111-4111-8111-111111111103', 'Round 14 technical timeout exceeded 3-minute pause window.', NULL, 'OPEN', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
