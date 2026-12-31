-- Migration 0357: more photos of goods that arrived damaged (BC116, ADR 0225 amendment). They join
-- the photos of the site's records. SQLite cannot change a CHECK in place, so that table is rebuilt
-- with a fourth owner; no table, trigger or view refers to it. A report can go together with its
-- order; its photos then name no owner, and the nightly run deletes the files and the rows.
CREATE TABLE site_log_photos_next (
  id TEXT PRIMARY KEY,
  -- What the photo belongs to: one of the four.
  pollution_event_id TEXT REFERENCES pollution_events (id),
  sign_record_id TEXT REFERENCES sign_records (id),
  street_record_id TEXT REFERENCES street_records (id) ON DELETE SET NULL,
  damaged_delivery_id TEXT REFERENCES delivery_damages (delivery_id) ON DELETE SET NULL,
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT,
  CHECK ((pollution_event_id IS NOT NULL) + (sign_record_id IS NOT NULL)
    + (street_record_id IS NOT NULL) + (damaged_delivery_id IS NOT NULL) <= 1)
) STRICT;

INSERT INTO site_log_photos_next (id, pollution_event_id, sign_record_id, street_record_id,
  uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
SELECT id, pollution_event_id, sign_record_id, street_record_id, uploader_user_id, object_key,
  content_type, size_bytes, sha256, state, created_at, stored_at
FROM site_log_photos;

DROP TABLE site_log_photos;
ALTER TABLE site_log_photos_next RENAME TO site_log_photos;

CREATE INDEX site_log_photos_pollution ON site_log_photos (pollution_event_id, created_at);
CREATE INDEX site_log_photos_sign ON site_log_photos (sign_record_id, created_at);
CREATE INDEX site_log_photos_street ON site_log_photos (street_record_id, created_at);
CREATE INDEX site_log_photos_damage ON site_log_photos (damaged_delivery_id, created_at);
CREATE INDEX site_log_photos_reserved ON site_log_photos (state, created_at);
CREATE INDEX site_log_photos_uploader ON site_log_photos (uploader_user_id);
