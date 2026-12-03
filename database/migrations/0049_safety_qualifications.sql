-- Migration 0049: safety qualifications and the qualifications a company requires on a site
-- (BC8, ADR 0039). An administrator records each worker's safety training and qualifications as
-- a reference and the days it is valid, or an exemption with a reason, never a copy. Per site
-- the company chooses which kinds it requires there; Flie ships no rule saying which training a
-- site needs. Validity and the plan's warnings are worked out in the browser and not stored.

CREATE TABLE safety_qualifications (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('basic-safety', 'work-at-height', 'scaffolding',
    'forklift', 'crane', 'first-aid', 'other')),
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
  CHECK (kind <> 'other' OR label IS NOT NULL),
  -- An exemption is not a certificate: it has no issuer or reference.
  CHECK (exemption_reason IS NULL OR (issuer IS NULL AND reference IS NULL))
) STRICT;

CREATE INDEX safety_qualifications_worker ON safety_qualifications (worker_id);

-- The kinds the company requires on a site, a company choice. A table of its own rather than a
-- column on worksites: a restore recreates tables in their original order. Without a row the
-- site requires nothing and the plan gives no warning for it.
CREATE TABLE worksite_safety_requirements (
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id),
  -- ["basic-safety", ...] in the fixed order, checked by the server; never 'other'.
  kinds TEXT NOT NULL CHECK (json_valid(kinds) AND json_type(kinds) = 'array'),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;
