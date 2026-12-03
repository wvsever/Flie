-- Migration 0041: the subcontractor and posted-worker dossier, recorded by hand (BC4, ADR 0031).
-- A person records documents for a worker or an employer: a reference and the days it is valid,
-- never a copy. Each engagement gets a posting status a person sets; Flie infers none, and no
-- rule reads any of it yet. A worker's documents go with the worker.
ALTER TABLE engagements ADD COLUMN posting_status TEXT NOT NULL DEFAULT 'unknown'
  CHECK (posting_status IN ('unknown', 'domestic', 'posted', 'exempt'));
ALTER TABLE engagements ADD COLUMN posting_note TEXT
  CHECK (posting_note IS NULL OR length(posting_note) BETWEEN 1 AND 160);

CREATE TABLE dossier_documents (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT REFERENCES workers (id),
  employer_id TEXT REFERENCES employers (id),
  kind TEXT NOT NULL CHECK (kind IN (
    'limosa', 'a1', 'work-permit', 'qualification',
    'liability-insurance', 'accident-insurance', 'other')),
  -- The name of a qualification or of another document.
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  -- Only for an A1 certificate: the two-letter code of the country that issued it.
  issuing_country TEXT CHECK (issuing_country IS NULL OR (length(issuing_country) = 2
    AND issuing_country GLOB '[A-Z][A-Z]')),
  valid_from TEXT NOT NULL CHECK (valid_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT CHECK (valid_until IS NULL OR (
    valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND valid_until >= valid_from)),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 160),
  -- The day a person saw the original, and the member who recorded that, as in the audit trail.
  checked_on TEXT CHECK (checked_on IS NULL OR checked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  checked_by TEXT,
  withdrawn_on TEXT CHECK (withdrawn_on IS NULL OR withdrawn_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((worker_id IS NULL) <> (employer_id IS NULL)),
  CHECK ((worker_id IS NOT NULL) = (kind IN ('limosa', 'a1', 'work-permit', 'qualification'))),
  CHECK ((kind IN ('qualification', 'other')) = (label IS NOT NULL)),
  CHECK (kind = 'a1' OR issuing_country IS NULL)
) STRICT;

CREATE INDEX dossier_documents_worker ON dossier_documents (worker_id);
CREATE INDEX dossier_documents_employer ON dossier_documents (employer_id);
