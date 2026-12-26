-- Migration 0204: the signs around our work: who answers, the rounds and the calls (BC87, ADR 0151),
-- a company choice that is off by default; photos of a round and of pollution (BC84, ADR 0150); and
-- the training "road signs" as a safety qualification (BC8, ADR 0039).

-- What a record says (a name, a number, a round, a call) is personal data and only in `sealed`,
-- encrypted (ADR 0153). Beside it stands what finding and deleting a record needs.
CREATE TABLE sign_records (
  -- Chosen by the phone, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN ('contact', 'round', 'call')),
  -- A contact who is one of the crew, so erasing them removes it.
  worker_id TEXT REFERENCES workers (id) ON DELETE CASCADE,
  recorded_by TEXT NOT NULL REFERENCES users (id),
  -- The day the keeping period counts from.
  counts_from TEXT NOT NULL CHECK (counts_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (kind = 'contact' OR worker_id IS NULL)
) STRICT;
CREATE INDEX sign_records_site ON sign_records (worksite_id, kind);
CREATE INDEX sign_records_worker ON sign_records (worker_id);
CREATE INDEX sign_records_recorded_by ON sign_records (recorded_by);
CREATE INDEX sign_records_counts ON sign_records (counts_from);

-- Photos follow the work-order photo rules (ADR 0010) and count in the same storage budget.
CREATE TABLE site_log_photos (
  id TEXT PRIMARY KEY,
  -- What the photo belongs to: exactly one of the two.
  pollution_event_id TEXT REFERENCES pollution_events (id),
  sign_record_id TEXT REFERENCES sign_records (id),
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT,
  CHECK ((pollution_event_id IS NULL) <> (sign_record_id IS NULL))
) STRICT;
CREATE INDEX site_log_photos_pollution ON site_log_photos (pollution_event_id, created_at);
CREATE INDEX site_log_photos_sign ON site_log_photos (sign_record_id, created_at);
CREATE INDEX site_log_photos_reserved ON site_log_photos (state, created_at);
CREATE INDEX site_log_photos_uploader ON site_log_photos (uploader_user_id);

-- SQLite cannot change a CHECK in place, so the table is rebuilt with one more kind. No table,
-- trigger or view refers to it.
CREATE TABLE safety_qualifications_next (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('basic-safety', 'work-at-height', 'scaffolding',
    'forklift', 'crane', 'first-aid', 'diisocyanate-training',
    'road-signs', 'other')),
  -- The name of the course or certificate; required for 'other'.
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  issuer TEXT CHECK (issuer IS NULL OR length(issuer) BETWEEN 1 AND 60),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  -- The day it was obtained, or from which an exemption applies.
  obtained_on TEXT NOT NULL CHECK (obtained_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT CHECK (valid_until IS NULL OR (
    valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND valid_until >= obtained_on)),
  -- Set for an exemption: why the worker is exempt, as the company recorded it.
  exemption_reason TEXT CHECK (exemption_reason IS NULL OR length(exemption_reason) BETWEEN 1 AND 160),
  withdrawn_on TEXT CHECK (withdrawn_on IS NULL OR withdrawn_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  exemption_ground TEXT CHECK (exemption_ground IS NULL OR exemption_ground IN ('other-training',
    'experience', 'established-abroad', 'vca-certificate', 'constructiv', 'sector-experience',
    'agency-safety-pass')),
  -- The level the certificate of a diisocyanate training names; which one a task needs is the
  -- office's to decide.
  training_level TEXT CHECK (training_level IS NULL
    OR training_level IN ('general', 'intermediate', 'advanced')),
  CHECK (kind <> 'other' OR label IS NOT NULL),
  -- An exemption is not a certificate: it has no issuer or reference.
  CHECK (exemption_reason IS NULL OR (issuer IS NULL AND reference IS NULL)),
  CHECK (kind = 'diisocyanate-training' OR training_level IS NULL),
  CHECK (kind <> 'diisocyanate-training' OR exemption_reason IS NULL)
) STRICT;

INSERT INTO safety_qualifications_next (id, worker_id, kind, label, issuer, reference, obtained_on,
  valid_until, exemption_reason, withdrawn_on, version, created_at, updated_at, exemption_ground, training_level)
SELECT id, worker_id, kind, label, issuer, reference, obtained_on, valid_until, exemption_reason,
  withdrawn_on, version, created_at, updated_at, exemption_ground, training_level
FROM safety_qualifications;

DROP TABLE safety_qualifications;
ALTER TABLE safety_qualifications_next RENAME TO safety_qualifications;
CREATE INDEX safety_qualifications_worker ON safety_qualifications (worker_id);
