-- Migration 0036: customers who follow their own projects (BC18, ADR 0029).
-- A customer is not a member: separate records, invitations and sessions, and no role.
-- The email address is the office's contact data; it is never used to sign in. Access comes
-- from accepting an invitation, which binds the provider's issuer and subject.
CREATE TABLE customers (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 120),
  email TEXT NOT NULL CHECK (length(email) BETWEEN 3 AND 254),
  state TEXT NOT NULL CHECK (state IN ('active', 'deactivated')),
  oidc_issuer TEXT,
  oidc_subject TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deactivated_at TEXT,
  CHECK ((oidc_issuer IS NULL) = (oidc_subject IS NULL))
) STRICT;

CREATE UNIQUE INDEX customers_oidc_identity ON customers (oidc_issuer, oidc_subject)
  WHERE oidc_issuer IS NOT NULL;

-- Invitation links carry a random token in the URL fragment; only its SHA-256 hash is stored.
CREATE TABLE customer_invitations (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers (id),
  token_hash TEXT NOT NULL UNIQUE,
  state TEXT NOT NULL CHECK (state IN ('pending', 'accepted', 'revoked')),
  expires_at TEXT NOT NULL,
  invited_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX customer_invitations_customer ON customer_invitations (customer_id, state);

-- A sign-in flow started from a customer invitation names it here.
ALTER TABLE auth_flows ADD COLUMN customer_invitation_id TEXT REFERENCES customer_invitations (id);

-- Customer sessions, separate from members' sessions. The cookie holds a random token; only its
-- hash is stored. Staff endpoints never look here, so a customer session cannot reach them.
CREATE TABLE customer_sessions (
  id_hash TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers (id),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT
) STRICT;

CREATE INDEX customer_sessions_customer ON customer_sessions (customer_id);
CREATE INDEX customer_sessions_expiry ON customer_sessions (expires_at);

-- Which projects a customer may see, from and until local dates (YYYY-MM-DD, inclusive).
-- An open end means until the office ends it or the project is archived.
CREATE TABLE customer_project_access (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers (id),
  project_id TEXT NOT NULL REFERENCES projects (id),
  starts_on TEXT NOT NULL,
  ends_on TEXT,
  granted_by TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (ends_on IS NULL OR ends_on >= starts_on)
) STRICT;

CREATE INDEX customer_project_access_customer ON customer_project_access (customer_id, project_id);
CREATE INDEX customer_project_access_project ON customer_project_access (project_id);
