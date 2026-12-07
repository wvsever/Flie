-- Migration 0092: ground works and utility plans, first slice (BC27, ADR 0057).
-- Records only, no rule: the office types a work order's KLIP request reference, request day and
-- plans-received day; a worker or supervisor records a cable or pipe the plans did not show, or
-- not where they showed it, with photos; the office records which organisation it told and when.
-- Flie calls no KLIP or operator service, stores no plans and blocks nothing.

-- One row per work order the office has looked at. `flagged` is the "mechanical ground works"
-- mark; the other fields are typed by the office and may stay empty.
CREATE TABLE work_order_ground_works (
  work_order_id TEXT PRIMARY KEY REFERENCES work_orders (id),
  flagged INTEGER NOT NULL CHECK (flagged IN (0, 1)),
  klip_reference TEXT CHECK (klip_reference IS NULL OR length(klip_reference) BETWEEN 1 AND 40),
  requested_on TEXT CHECK (requested_on IS NULL OR length(requested_on) = 10),
  plans_received_on TEXT CHECK (plans_received_on IS NULL OR length(plans_received_on) = 10),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;

-- A cable or pipe found on site that the plans did not show, or not where they showed it. The id
-- is the one the phone chose, so a resend from the outbox finds the stored finding. The time
-- recorded is when the server received it. No location is kept beyond the work order's site.
CREATE TABLE ground_findings (
  id TEXT PRIMARY KEY,
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  installation TEXT NOT NULL CHECK (
    installation IN ('electricity', 'gas', 'water', 'sewer', 'telecom', 'other', 'unknown')
  ),
  situation TEXT NOT NULL CHECK (situation IN ('not-on-plan', 'elsewhere')),
  -- How far from where the plan showed it, when the worker measured it.
  offset_cm INTEGER CHECK (offset_cm IS NULL OR offset_cm BETWEEN 0 AND 10000),
  damaged INTEGER NOT NULL CHECK (damaged IN (0, 1)),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 1000),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  -- The organisation the office told (never a person's name) and when, typed by the office.
  told_whom TEXT CHECK (told_whom IS NULL OR length(told_whom) BETWEEN 1 AND 200),
  told_at TEXT,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL,
  CHECK ((told_whom IS NULL) = (told_at IS NULL))
) STRICT;

CREATE INDEX ground_findings_work_order ON ground_findings (work_order_id, recorded_at);
CREATE INDEX ground_findings_site ON ground_findings (worksite_id, recorded_at);
CREATE INDEX ground_findings_recorder ON ground_findings (recorded_by);

-- Append-only history. The id is the client's mutation id, so a replayed request finds its change.
CREATE TABLE ground_finding_changes (
  id TEXT PRIMARY KEY,
  finding_id TEXT NOT NULL REFERENCES ground_findings (id),
  action TEXT NOT NULL CHECK (action IN ('record', 'report')),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  told_whom TEXT,
  told_at TEXT,
  version_after INTEGER NOT NULL,
  occurred_at TEXT NOT NULL
) STRICT;

CREATE INDEX ground_finding_changes_finding ON ground_finding_changes (finding_id, version_after);
CREATE INDEX ground_finding_changes_actor ON ground_finding_changes (actor_user_id);

-- Photos of a finding follow the work-order photo rules (ADR 0010): resized on the phone, private
-- objects under random keys, reserved before the object is written, and counted in the same
-- storage budget as the other photos.
CREATE TABLE ground_finding_photos (
  id TEXT PRIMARY KEY,
  finding_id TEXT NOT NULL REFERENCES ground_findings (id),
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT
) STRICT;

CREATE INDEX ground_finding_photos_finding ON ground_finding_photos (finding_id, created_at);
CREATE INDEX ground_finding_photos_reserved ON ground_finding_photos (state, created_at);
CREATE INDEX ground_finding_photos_uploader ON ground_finding_photos (uploader_user_id);
