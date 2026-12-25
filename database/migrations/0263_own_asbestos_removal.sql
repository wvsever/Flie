-- Migration 0263: a company that removes asbestos itself (BC48, ADR 0198): the notice to the labour
-- inspectorate per work order and the trainings as safety qualifications; and the safety coordinator's
-- post-intervention file as a kind of project document (BC40, ADR 0198). Records and advice only: Flie
-- files no notice and stops no plan and no time record.

-- Used while the choices asbestosCheck and asbestosRemoval are on. No row: the order is not our own
-- removal work, or nobody said so.
CREATE TABLE work_order_asbestos_removals (
  work_order_id TEXT PRIMARY KEY REFERENCES work_orders (id),
  --   simple: only the simple operations of the Code, annex VI.3-2, A.
  --   other: any other technique.
  -- Null: taken back.
  method TEXT CHECK (method IS NULL OR method IN ('simple', 'other')),
  -- The day the notice was sent, and the first day of the works it states.
  notice_sent_on TEXT CHECK (notice_sent_on IS NULL OR length(notice_sent_on) = 10),
  notice_start_on TEXT CHECK (notice_start_on IS NULL OR length(notice_start_on) = 10),
  notice_reference TEXT CHECK (
    notice_reference IS NULL OR length(notice_reference) BETWEEN 1 AND 200
  ),
  -- The day of the inspectorate's written agreement to urgent works.
  agreed_on TEXT CHECK (agreed_on IS NULL OR length(agreed_on) = 10),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL,
  CHECK (method IS NOT NULL OR notice_sent_on IS NULL),
  CHECK ((notice_sent_on IS NULL) = (notice_start_on IS NULL)),
  CHECK (notice_sent_on IS NOT NULL OR (notice_reference IS NULL AND agreed_on IS NULL))
) STRICT;

-- SQLite cannot change a CHECK in place, so two tables are rebuilt with more kinds. No table, trigger
-- or view refers to either.
CREATE TABLE safety_qualifications_next (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('basic-safety', 'work-at-height', 'scaffolding',
    'forklift', 'crane', 'first-aid', 'diisocyanate-training',
    'road-signs', 'asbestos-training', 'asbestos-simple-training',
    'asbestos-refresher', 'other')),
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
  CHECK (kind NOT IN ('diisocyanate-training', 'asbestos-training', 'asbestos-simple-training',
    'asbestos-refresher') OR exemption_reason IS NULL)
) STRICT;

INSERT INTO safety_qualifications_next (id, worker_id, kind, label, issuer, reference, obtained_on,
  valid_until, exemption_reason, withdrawn_on, version, created_at, updated_at, exemption_ground, training_level)
SELECT id, worker_id, kind, label, issuer, reference, obtained_on, valid_until, exemption_reason,
  withdrawn_on, version, created_at, updated_at, exemption_ground, training_level
FROM safety_qualifications;

DROP TABLE safety_qualifications;
ALTER TABLE safety_qualifications_next RENAME TO safety_qualifications;
CREATE INDEX safety_qualifications_worker ON safety_qualifications (worker_id);

CREATE TABLE attached_files_next (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  public_event_id TEXT REFERENCES public_events (id) ON DELETE SET NULL,
  -- The work order whose fire permission it shows.
  work_order_id TEXT REFERENCES work_orders (id) ON DELETE SET NULL,
  project_id TEXT REFERENCES projects (id) ON DELETE SET NULL,
  -- Only for a project's document. The part is one of the energy evidence (BC62).
  document_kind TEXT CHECK (document_kind IS NULL
    OR document_kind IN ('product', 'as-built', 'manual', 'post-intervention',
      'other')),
  title TEXT CHECK (title IS NULL OR length(title) BETWEEN 1 AND 120),
  energy_part TEXT CHECK (energy_part IS NULL OR (document_kind = 'product' AND energy_part IN (
    'insulation', 'glazing', 'heating', 'hot-water', 'ventilation', 'sun-shading',
    'solar-water-heater', 'solar-panels', 'lighting'))),
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object; empty while a document is only announced.
  content_type TEXT CHECK (content_type IS NULL
    OR content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT CHECK (sha256 IS NULL OR length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  CHECK ((public_event_id IS NOT NULL) + (work_order_id IS NOT NULL) + (project_id IS NOT NULL) <= 1),
  CHECK (project_id IS NULL OR (document_kind IS NOT NULL AND title IS NOT NULL)),
  CHECK (state = 'reserved'
    OR (content_type IS NOT NULL AND size_bytes IS NOT NULL AND sha256 IS NOT NULL))
) STRICT;

INSERT INTO attached_files_next (id, public_event_id, work_order_id, project_id, document_kind, title, energy_part,
  object_key, content_type, size_bytes, sha256, state, created_at)
SELECT id, public_event_id, work_order_id, project_id, document_kind, title, energy_part,
  object_key, content_type, size_bytes, sha256, state, created_at
FROM attached_files;

DROP TABLE attached_files;
ALTER TABLE attached_files_next RENAME TO attached_files;
CREATE INDEX attached_files_event ON attached_files (public_event_id)
  WHERE public_event_id IS NOT NULL;
CREATE INDEX attached_files_order ON attached_files (work_order_id) WHERE work_order_id IS NOT NULL;
CREATE INDEX attached_files_project ON attached_files (project_id) WHERE project_id IS NOT NULL;
