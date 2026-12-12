-- ORIGIN Website — Lakebase Postgres schema for form submissions
-- Tracks: school, student, contributor (Mentors/Partners), intern

CREATE TABLE IF NOT EXISTS submissions (
  id BIGSERIAL PRIMARY KEY,
  track TEXT NOT NULL CHECK (track IN ('school', 'student', 'contributor', 'intern')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  org TEXT NOT NULL,
  city TEXT NOT NULL,
  role TEXT,
  availability TEXT,
  portfolio TEXT,
  notes TEXT,
  consent BOOLEAN NOT NULL DEFAULT TRUE,
  dedup_hash TEXT NOT NULL,
  client_submitted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_submissions_track_created
  ON submissions (track, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_submissions_email_created
  ON submissions (LOWER(email), created_at DESC);

CREATE INDEX IF NOT EXISTS idx_submissions_dedup_created
  ON submissions (dedup_hash, created_at DESC);
