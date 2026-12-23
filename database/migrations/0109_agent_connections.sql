-- Migration 0109: agents an administrator connects by signing in (ADR 0076). Such an agent has no
-- key: key_hash holds the hash of a random value that is never shown, so no key can match it.
ALTER TABLE agents ADD COLUMN client_id TEXT CHECK (length(client_id) BETWEEN 1 AND 500);
-- One connection per administrator and assistant; connecting again renews it.
CREATE UNIQUE INDEX agents_connection ON agents (created_by, client_id)
  WHERE client_id IS NOT NULL AND revoked_at IS NULL;

-- What the OAuth library keeps: grants, hashes of tokens and assistants' published descriptions.
-- Never a token itself. Its keys start with the kind and, for grants and tokens, the agent's id.
CREATE TABLE oauth_records (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  metadata TEXT,
  -- Seconds since 1970; null never expires.
  expires_at INTEGER
) STRICT;
CREATE INDEX oauth_records_expiry ON oauth_records (expires_at) WHERE expires_at IS NOT NULL;
