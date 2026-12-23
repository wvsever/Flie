-- Migration 0105: two more kinds of company document in the dossier (BC36, ADR 0031 amendment of
-- 23 December 2026): the ten-year liability insurance and the contractor recognition. Their name,
-- the insurer or the category and class, is optional; the other kinds keep their rules.
--
-- SQLite cannot change a CHECK in place, so the table is rebuilt with the same columns in the same
-- order and its rows copied. No table, trigger or view refers to it.

CREATE TABLE dossier_documents_next (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT REFERENCES workers (id),
  employer_id TEXT REFERENCES employers (id),
  kind TEXT NOT NULL CHECK (kind IN (
    'limosa', 'a1', 'work-permit', 'qualification',
    'liability-insurance', 'accident-insurance', 'ten-year-insurance', 'recognition', 'other')),
  -- The name of a qualification or of another document, the insurer of a ten-year insurance, or
  -- the category and class of a recognition.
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
  CHECK (kind IN ('ten-year-insurance', 'recognition')
    OR (kind IN ('qualification', 'other')) = (label IS NOT NULL)),
  CHECK (kind = 'a1' OR issuing_country IS NULL)
) STRICT;

INSERT INTO dossier_documents_next (id, worker_id, employer_id, kind, label, reference,
  issuing_country, valid_from, valid_until, note, checked_on, checked_by, withdrawn_on, version,
  created_at, updated_at)
SELECT id, worker_id, employer_id, kind, label, reference, issuing_country, valid_from, valid_until,
  note, checked_on, checked_by, withdrawn_on, version, created_at, updated_at
FROM dossier_documents;

DROP TABLE dossier_documents;
ALTER TABLE dossier_documents_next RENAME TO dossier_documents;

CREATE INDEX dossier_documents_worker ON dossier_documents (worker_id);
CREATE INDEX dossier_documents_employer ON dossier_documents (employer_id);
