-- Migration 0342: quartz, hardwood and diesel dust (BC94, ADR 0238): which of them the company's work
-- makes with the measures it chose, and the yearly dust instruction as a safety qualification. Nothing
-- is asked anywhere while the first table is empty; no list says who was exposed to what.
CREATE TABLE dust_kinds (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL UNIQUE CHECK (kind IN ('quartz', 'hardwood', 'diesel')),
  -- Which work makes it, in the company's own words; printed on the note.
  work TEXT CHECK (work IS NULL OR length(work) BETWEEN 1 AND 200),
  water TEXT CHECK (water IS NULL OR water IN ('yes', 'no')),
  extraction TEXT CHECK (extraction IS NULL OR extraction IN ('yes', 'no')),
  vacuum TEXT CHECK (vacuum IS NULL OR vacuum IN ('yes', 'no')),
  mask TEXT CHECK (mask IS NULL OR mask IN ('ffp2', 'ffp3', 'half-mask', 'powered', 'other')),
  -- The last risk analysis; NULL is not recorded.
  analysis_on TEXT CHECK (analysis_on IS NULL OR length(analysis_on) = 10),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- SQLite cannot change a CHECK in place, so the table is rebuilt with one more kind, as in 0263. No
-- table, trigger or view refers to it.
CREATE TABLE safety_qualifications_next (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('basic-safety', 'work-at-height', 'scaffolding',
    'forklift', 'crane', 'first-aid', 'diisocyanate-training',
    'road-signs', 'asbestos-training', 'asbestos-simple-training',
    'asbestos-refresher', 'dust-instruction', 'other')),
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
    'asbestos-refresher', 'dust-instruction') OR exemption_reason IS NULL)
) STRICT;

INSERT INTO safety_qualifications_next (id, worker_id, kind, label, issuer, reference, obtained_on,
  valid_until, exemption_reason, withdrawn_on, version, created_at, updated_at, exemption_ground, training_level)
SELECT id, worker_id, kind, label, issuer, reference, obtained_on, valid_until, exemption_reason,
  withdrawn_on, version, created_at, updated_at, exemption_ground, training_level
FROM safety_qualifications;

DROP TABLE safety_qualifications;
ALTER TABLE safety_qualifications_next RENAME TO safety_qualifications;
CREATE INDEX safety_qualifications_worker ON safety_qualifications (worker_id);
