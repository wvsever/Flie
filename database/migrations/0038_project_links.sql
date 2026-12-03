-- Migration 0038: read-only project links for customers without an account (BC18, ADR 0029).
-- An administrator shares a link for a small job; anyone holding it sees the project's confirmed
-- visits and nothing else. The token travels in the URL fragment; only its SHA-256 hash is stored.
-- The expiry is a local date (YYYY-MM-DD) in the company's time zone; the link works through it.
CREATE TABLE project_links (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 80),
  token_hash TEXT NOT NULL UNIQUE,
  expires_on TEXT NOT NULL CHECK (length(expires_on) = 10),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  revoked_at TEXT,
  revoked_by TEXT REFERENCES users (id),
  open_count INTEGER NOT NULL DEFAULT 0 CHECK (open_count >= 0),
  last_opened_at TEXT,
  CHECK ((revoked_at IS NULL) = (revoked_by IS NULL))
) STRICT;

CREATE INDEX project_links_project ON project_links (project_id, created_at);
-- The nightly retention run finds ended links by these.
CREATE INDEX project_links_revoked ON project_links (revoked_at) WHERE revoked_at IS NOT NULL;
CREATE INDEX project_links_expiry ON project_links (expires_on);
