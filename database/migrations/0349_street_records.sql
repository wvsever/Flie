-- Migration 0349: beside a street permit, the letter to the neighbours (BC103, ADR 0245) and the
-- signs that keep parking places free (BC123, ADR 0246), with a photo of those signs. Two company
-- choices, both off by default.

-- What a record says (a contact's name and number, days, hours) stands only in `sealed`, encrypted
-- (ADR 0153). It belongs to a permit and goes with it.
CREATE TABLE street_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  permit_id TEXT NOT NULL REFERENCES site_permits (id) ON DELETE CASCADE,
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('letter', 'parking')),
  -- The contact in a letter who is one of the crew, so erasing them removes it.
  worker_id TEXT REFERENCES workers (id) ON DELETE CASCADE,
  recorded_by TEXT NOT NULL REFERENCES users (id),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (kind = 'letter' OR worker_id IS NULL)
) STRICT;
CREATE INDEX street_records_site ON street_records (worksite_id, kind);
CREATE INDEX street_records_permit ON street_records (permit_id);
CREATE INDEX street_records_worker ON street_records (worker_id);
CREATE INDEX street_records_recorded_by ON street_records (recorded_by);

-- SQLite cannot change a CHECK in place, so the photos' table is rebuilt with a third owner. No
-- table, trigger or view refers to it. A street record can go together with its permit; its photo
-- then names no owner, and the nightly run deletes the file and the row.
CREATE TABLE site_log_photos_next (
  id TEXT PRIMARY KEY,
  -- What the photo belongs to: one of the three.
  pollution_event_id TEXT REFERENCES pollution_events (id),
  sign_record_id TEXT REFERENCES sign_records (id),
  street_record_id TEXT REFERENCES street_records (id) ON DELETE SET NULL,
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT,
  CHECK ((pollution_event_id IS NOT NULL) + (sign_record_id IS NOT NULL)
    + (street_record_id IS NOT NULL) <= 1)
) STRICT;

INSERT INTO site_log_photos_next (id, pollution_event_id, sign_record_id, uploader_user_id,
  object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
SELECT id, pollution_event_id, sign_record_id, uploader_user_id, object_key, content_type,
  size_bytes, sha256, state, created_at, stored_at
FROM site_log_photos;

DROP TABLE site_log_photos;
ALTER TABLE site_log_photos_next RENAME TO site_log_photos;

CREATE INDEX site_log_photos_pollution ON site_log_photos (pollution_event_id, created_at);
CREATE INDEX site_log_photos_sign ON site_log_photos (sign_record_id, created_at);
CREATE INDEX site_log_photos_street ON site_log_photos (street_record_id, created_at);
CREATE INDEX site_log_photos_reserved ON site_log_photos (state, created_at);
CREATE INDEX site_log_photos_uploader ON site_log_photos (uploader_user_id);
