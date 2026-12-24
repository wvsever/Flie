-- Migration 0179: the state of the street and the neighbours before and after the work, and access
-- over a neighbour's land (BC54, ADR 0127). A company choice, off by default: a photo tied to an
-- address can say something about the people who live there. No name of a neighbour is stored.
ALTER TABLE company_choices ADD COLUMN neighbour_photos INTEGER NOT NULL DEFAULT 0
  CHECK (neighbour_photos IN (0, 1));
ALTER TABLE company_choices ADD COLUMN neighbour_photo_years INTEGER NOT NULL DEFAULT 5
  CHECK (neighbour_photo_years BETWEEN 1 AND 30);
ALTER TABLE company_choices ADD COLUMN neighbour_interiors INTEGER NOT NULL DEFAULT 0
  CHECK (neighbour_interiors IN (0, 1));
ALTER TABLE company_choices ADD COLUMN neighbour_photos_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN neighbour_photos_changed_by TEXT REFERENCES users (id);

-- One round of photos on a site, before or after the work.
CREATE TABLE condition_rounds (
  -- Chosen by the phone, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN ('before', 'after')),
  taken_on TEXT NOT NULL CHECK (taken_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  remarks TEXT CHECK (remarks IS NULL OR length(remarks) BETWEEN 1 AND 500),
  -- The day the other party was invited, whether it was there, and the day the signed report came back.
  invited_on TEXT CHECK (invited_on IS NULL OR invited_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  other_present INTEGER CHECK (other_present IN (0, 1)),
  signed_on TEXT CHECK (signed_on IS NULL OR signed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX condition_rounds_site ON condition_rounds (worksite_id, taken_on);
CREATE INDEX condition_rounds_recorded_by ON condition_rounds (recorded_by);

-- One place in a round, such as "number 14, front wall", with its remark.
CREATE TABLE condition_places (
  id TEXT PRIMARY KEY,
  round_id TEXT NOT NULL REFERENCES condition_rounds (id),
  place TEXT NOT NULL CHECK (length(place) BETWEEN 1 AND 120),
  remark TEXT CHECK (remark IS NULL OR length(remark) BETWEEN 1 AND 300),
  interior INTEGER NOT NULL CHECK (interior IN (0, 1)),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL
) STRICT;

CREATE INDEX condition_places_round ON condition_places (round_id, recorded_at);
CREATE INDEX condition_places_recorded_by ON condition_places (recorded_by);

-- Photos follow the work-order photo rules (ADR 0010) and count in the same storage budget.
CREATE TABLE condition_photos (
  id TEXT PRIMARY KEY,
  place_id TEXT NOT NULL REFERENCES condition_places (id),
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  -- When the photo was taken, by the phone's own clock; created_at is when the server received it.
  taken_at TEXT,
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT
) STRICT;

CREATE INDEX condition_photos_place ON condition_photos (place_id, created_at);
CREATE INDEX condition_photos_reserved ON condition_photos (state, created_at);
CREATE INDEX condition_photos_uploader ON condition_photos (uploader_user_id);

-- A notice for access over a neighbour's land (Civil Code, art. 3.67, § 2), sent by the client.
CREATE TABLE site_access_notices (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  address TEXT NOT NULL CHECK (length(address) BETWEEN 1 AND 200),
  purpose TEXT NOT NULL CHECK (length(purpose) BETWEEN 1 AND 300),
  from_on TEXT NOT NULL CHECK (from_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  until_on TEXT NOT NULL CHECK (until_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND until_on >= from_on),
  area TEXT CHECK (area IS NULL OR length(area) BETWEEN 1 AND 300),
  protection TEXT CHECK (protection IS NULL OR length(protection) BETWEEN 1 AND 300),
  sent_on TEXT CHECK (sent_on IS NULL OR sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  answer TEXT CHECK (answer IN ('agreed', 'refused')),
  answered_on TEXT CHECK (answered_on IS NULL OR answered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  restored_on TEXT CHECK (restored_on IS NULL OR restored_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((answer IS NULL) = (answered_on IS NULL))
) STRICT;

CREATE INDEX site_access_notices_site ON site_access_notices (worksite_id, from_on);
