-- Migration 0002: members, sign-in flows, sessions, invitations and audit (ticket I1).
-- One installation is one company (ADR 0002): no table has a tenant column.

ALTER TABLE company_settings ADD COLUMN version INTEGER NOT NULL DEFAULT 1;

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 120),
  role TEXT NOT NULL CHECK (role IN ('employee', 'supervisor', 'admin')),
  status TEXT NOT NULL CHECK (status IN ('active', 'deactivated')),
  -- The OIDC issuer and subject pair is bound when the member first signs in.
  oidc_issuer TEXT,
  oidc_subject TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deactivated_at TEXT,
  CHECK ((oidc_issuer IS NULL) = (oidc_subject IS NULL))
) STRICT;

CREATE UNIQUE INDEX users_oidc_identity ON users (oidc_issuer, oidc_subject) WHERE oidc_issuer IS NOT NULL;

-- Invitation links carry a random token; only its SHA-256 hash is stored.
CREATE TABLE invitations (
  id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 120),
  role TEXT NOT NULL CHECK (role IN ('employee', 'supervisor', 'admin')),
  state TEXT NOT NULL CHECK (state IN ('pending', 'accepted', 'revoked')),
  expires_at TEXT NOT NULL,
  invited_by TEXT NOT NULL REFERENCES users (id),
  accepted_user_id TEXT REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX invitations_state ON invitations (state, created_at);

-- Pending authorization-code flows (state, PKCE verifier and nonce), short-lived.
CREATE TABLE auth_flows (
  state_hash TEXT PRIMARY KEY,
  code_verifier TEXT NOT NULL,
  nonce TEXT NOT NULL,
  invitation_id TEXT REFERENCES invitations (id),
  expires_at TEXT NOT NULL
) STRICT;

-- Server-managed sessions. The cookie holds a random token; only its hash is stored.
CREATE TABLE sessions (
  id_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT
) STRICT;

CREATE INDEX sessions_user ON sessions (user_id);

CREATE TABLE audit_events (
  id TEXT PRIMARY KEY,
  actor_user_id TEXT REFERENCES users (id),
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  metadata TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(metadata))
) STRICT;

CREATE INDEX audit_events_resource ON audit_events (resource_type, resource_id, occurred_at);
