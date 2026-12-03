-- Migration 0047: snag list at handover (BC19, ADR 0037).
-- A snag is one defect on a site, recorded on the phone, often offline: its id is the one the
-- browser chose, so a repeated send finds the stored snag. It moves open -> fixed -> accepted and
-- can be reopened; every change is a row in snag_changes under the client's mutation id.
CREATE TABLE snags (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  -- Optional: the work order the defect belongs to, on the same site.
  work_order_id TEXT REFERENCES work_orders (id),
  location TEXT NOT NULL CHECK (length(location) BETWEEN 1 AND 200),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 1000),
  -- Who must fix it: the company itself or another employer. NULL while nobody is named.
  responsible_employer_id TEXT REFERENCES employers (id),
  state TEXT NOT NULL CHECK (state IN ('open', 'fixed', 'accepted')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  -- When the server received it, never a time the phone claims.
  recorded_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX snags_site ON snags (worksite_id, recorded_at);
CREATE INDEX snags_accepted ON snags (state, updated_at);
CREATE INDEX snags_work_order ON snags (work_order_id) WHERE work_order_id IS NOT NULL;

-- Append-only history. The id is the client's mutation id, so a replayed request finds its change.
CREATE TABLE snag_changes (
  id TEXT PRIMARY KEY,
  snag_id TEXT NOT NULL REFERENCES snags (id),
  action TEXT NOT NULL CHECK (action IN ('record', 'assign', 'fix', 'accept', 'reopen')),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  state_after TEXT NOT NULL CHECK (state_after IN ('open', 'fixed', 'accepted')),
  responsible_employer_id TEXT REFERENCES employers (id),
  version_after INTEGER NOT NULL,
  occurred_at TEXT NOT NULL
) STRICT;

CREATE INDEX snag_changes_snag ON snag_changes (snag_id, version_after);

-- Photos of a snag follow the work-order photo rules (ADR 0010): resized on the phone, private
-- objects under random keys, reserved before the object is written, and counted in the same
-- storage budget as work-order photos.
CREATE TABLE snag_photos (
  id TEXT PRIMARY KEY,
  snag_id TEXT NOT NULL REFERENCES snags (id),
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT
) STRICT;

CREATE INDEX snag_photos_snag ON snag_photos (snag_id, created_at);
CREATE INDEX snag_photos_reserved ON snag_photos (state, created_at);
CREATE INDEX snag_photos_uploader ON snag_photos (uploader_user_id);
