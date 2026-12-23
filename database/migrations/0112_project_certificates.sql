-- Migration 0112: a project's certificate checklist (BC40, ADR 0079). The office records which
-- certificates and warranties others issued for a project, by reference, or that one does not
-- apply. A kind with no row is "not recorded": Flie decides no duty and never keeps a copy.
--   state: 'present' with optional reference, issuer and day; 'not-applicable' with none of them.
--   label: the name of a warranty or another document; null for the listed kinds.
-- Company and project data. Deleted with its archived project (ADR 0012).
CREATE TABLE project_certificates (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  kind TEXT NOT NULL CHECK (kind IN (
    'electrical-inspection', 'gas-installer', 'gas-inspection', 'energy-performance',
    'airtightness', 'asbestos', 'demolition', 'warranty', 'other')),
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  state TEXT NOT NULL CHECK (state IN ('present', 'not-applicable')),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  issuer TEXT CHECK (issuer IS NULL OR length(issuer) BETWEEN 1 AND 80),
  issued_on TEXT CHECK (issued_on IS NULL OR issued_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL,
  CHECK ((kind IN ('warranty', 'other')) = (label IS NOT NULL)),
  CHECK (state = 'present' OR (label IS NULL AND reference IS NULL AND issuer IS NULL AND issued_on IS NULL))
) STRICT;

CREATE INDEX project_certificates_project ON project_certificates (project_id);
-- One line per listed kind; warranties and other documents are told apart by their name.
CREATE UNIQUE INDEX project_certificates_kind
  ON project_certificates (project_id, kind) WHERE label IS NULL;
