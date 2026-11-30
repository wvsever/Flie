-- Migration 0014: retention of sessions, invitations and time records (ticket REL1).
-- One row at most. Without it, or with time_record_years NULL, no time record is ever deleted:
-- the company must choose the period from its own legal duty for working-time records.
CREATE TABLE retention_policy (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  time_record_years INTEGER CHECK (time_record_years IS NULL OR time_record_years BETWEEN 1 AND 30),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_by TEXT REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;

-- The nightly run finds expired sessions without reading every session.
CREATE INDEX sessions_expiry ON sessions (expires_at);
