-- Migration 0087: lending notes (BC26, ADR 0047 amendment of 6 December 2026, under the owner's
-- decision D-a7dc4e58-4870-44b3-b4a6-34c460e02b19). An administrator records that an own worker
-- is lent to another company: a link to the worker's Flie record (never a sign-in identifier or a
-- copied name), the borrowing company (an employer record or a Belgian company number), the first
-- and last day, and optionally the reference of the prior permission or of the user's notice
-- (Act of 24 July 1987, art. 32, § 1). No free text about the person and no copy of a document.
-- The Plan page treats a note covering a planned day as the answer to its lending question, as
-- advice only: the server decides nothing from a note and refuses nothing because of one.
CREATE TABLE lending_notes (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- The lent worker. Null once the person is erased or their worker row is deleted by the
  -- retention run: the company-level facts stay, the link goes (ADR 0013, ADR 0012 amendment).
  worker_id TEXT REFERENCES workers (id),
  -- The borrowing company: exactly one of an employer record and a company number (10 digits).
  borrower_employer_id TEXT REFERENCES employers (id),
  borrower_company_number TEXT CHECK (borrower_company_number IS NULL
    OR borrower_company_number GLOB '[01][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT NOT NULL CHECK (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND ends_on >= starts_on),
  -- What the reference is: the official's prior permission, or the user's notice in the two
  -- cases art. 32, § 1, second paragraph, allows. Null when nothing is recorded yet.
  reference_kind TEXT CHECK (reference_kind IS NULL OR reference_kind IN ('permission', 'notice')),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((borrower_employer_id IS NULL) <> (borrower_company_number IS NULL)),
  CHECK (reference IS NULL OR reference_kind IS NOT NULL)
) STRICT;

CREATE INDEX lending_notes_worker ON lending_notes (worker_id, starts_on);
CREATE INDEX lending_notes_ends ON lending_notes (ends_on);
