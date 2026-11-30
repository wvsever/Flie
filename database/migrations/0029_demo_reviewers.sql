-- Migration 0029: reviewers of an authenticated shared demo (DEMO-AUTH, ADR 0016 amendment).
-- A reviewer signs in with a real identity provider but is never a company member: the
-- business actor is the synthetic person the reviewer selects. Only a one-way hash of the
-- provider identity is kept, never a name, email address, claim or token. The tables stay
-- empty outside an authenticated demo, and the demo's nightly reset empties them.
CREATE TABLE demo_reviewers (
  id TEXT PRIMARY KEY,
  -- SHA-256 of issuer and subject: recognises a returning reviewer without storing who they are.
  identity_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
) STRICT;

CREATE TABLE demo_sessions (
  id_hash TEXT PRIMARY KEY,
  reviewer_id TEXT NOT NULL REFERENCES demo_reviewers (id),
  -- The selected synthetic person; null until the reviewer chooses one.
  persona_user_id TEXT REFERENCES users (id),
  -- Raised on every selection, so a tab still acting as the previous person is refused.
  persona_version INTEGER NOT NULL DEFAULT 0 CHECK (persona_version >= 0),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT
) STRICT;

CREATE INDEX demo_sessions_reviewer ON demo_sessions (reviewer_id);
