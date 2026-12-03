-- Migration 0052: read-only snag links per subcontractor (BC19 second slice, ADR 0040 amendment).
-- An administrator shares, for one site and one employer with snags there, a link that shows that
-- employer's snags on that site and nothing else. It follows the read-only project link (ADR 0029):
-- the token travels in the URL fragment and only its SHA-256 hash is stored; the expiry is a local
-- date (YYYY-MM-DD) in the company's time zone and the link works through it.
CREATE TABLE snag_links (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  employer_id TEXT NOT NULL REFERENCES employers (id),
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

CREATE INDEX snag_links_site ON snag_links (worksite_id, created_at);
-- The nightly retention run finds ended links by these.
CREATE INDEX snag_links_revoked ON snag_links (revoked_at) WHERE revoked_at IS NOT NULL;
CREATE INDEX snag_links_expiry ON snag_links (expires_on);
