-- Migration 0101: the company's own agents (ADR 0071, step 1). An agent is not a member: it has no
-- role and no session. Its key is shown once and only the SHA-256 hash is kept. Each permission is
-- given on its own; an agent has at least one. Proposals come in a later migration.
CREATE TABLE agents (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 60),
  company_papers INTEGER NOT NULL CHECK (company_papers IN (0, 1)),
  worker_papers INTEGER NOT NULL CHECK (worker_papers IN (0, 1)),
  key_hash TEXT NOT NULL UNIQUE,
  key_expires_at TEXT NOT NULL,
  -- How long the key was asked to last, so a repeated request can be compared.
  key_days INTEGER NOT NULL CHECK (key_days BETWEEN 1 AND 365),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  -- Written at most once an hour.
  last_used_at TEXT,
  revoked_at TEXT,
  revoked_by TEXT REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  CHECK (company_papers + worker_papers >= 1),
  CHECK ((revoked_at IS NULL) = (revoked_by IS NULL))
) STRICT;
