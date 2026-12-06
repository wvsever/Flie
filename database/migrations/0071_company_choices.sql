-- Migration 0071: questions the law leaves open, answered by the company's administrator (ADR 0045).
-- One row at most; without it every choice has its default, the careful reading. A choice changes
-- advice, wording and defaults only: no check reads it to refuse a user's action. Each choice
-- records when it last changed and which member changed it; every save is also audited.
--   subcontractor_counting: who counts for the "one single subcontractor" exemption of the
--     declaration of works (art. 31 of the royal decree of 27 December 2007): 'every-level' (the
--     default, every subcontractor at any level, as art. 30bis, § 1, 4°, defines one) or
--     'direct-only' (only the company's direct subcontractors, a possible reading of art. 31).
--   agency_attendance: how temporary agency and posted workers' official attendance is
--     registered: 'rsz-service' (the default, in RSZ's own free service outside Flie, until a
--     simulation run settles whose company number goes on it) or 'flie' (like other workers).
--   withholding_years: how many years the company keeps a withholding check (1 to 30, 7 by
--     default); no law sets a period. Flie does not yet delete checks; the value is shown.
--   withholding_evidence: 'optional' (the default) or 'every-check' (a reminder on each check
--     recorded without evidence; it never stops a check from being saved).
--   invoice_archive: 0 (the default: Flie holds working copies, the company keeps its archive
--     elsewhere) or 1 (Flie keeps the invoice files it stores as the company's archive: VAT Code
--     art. 60, seven years from 1 January after the invoice date). Only expense receipts carry a
--     file today; a receipt approved while the choice is on gets archive_until below.
CREATE TABLE company_choices (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  subcontractor_counting TEXT NOT NULL DEFAULT 'every-level'
    CHECK (subcontractor_counting IN ('every-level', 'direct-only')),
  subcontractor_counting_changed_at TEXT,
  subcontractor_counting_changed_by TEXT REFERENCES users (id),
  agency_attendance TEXT NOT NULL DEFAULT 'rsz-service'
    CHECK (agency_attendance IN ('rsz-service', 'flie')),
  agency_attendance_changed_at TEXT,
  agency_attendance_changed_by TEXT REFERENCES users (id),
  withholding_years INTEGER NOT NULL DEFAULT 7 CHECK (withholding_years BETWEEN 1 AND 30),
  withholding_evidence TEXT NOT NULL DEFAULT 'optional'
    CHECK (withholding_evidence IN ('optional', 'every-check')),
  withholding_changed_at TEXT,
  withholding_changed_by TEXT REFERENCES users (id),
  invoice_archive INTEGER NOT NULL DEFAULT 0 CHECK (invoice_archive IN (0, 1)),
  invoice_archive_changed_at TEXT,
  invoice_archive_changed_by TEXT REFERENCES users (id),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;

-- The last day an approved receipt is kept as the company's invoice archive: 31 December of the
-- seventh year after the year it was spent, set at approval while invoice_archive is on. Until
-- then neither the retention run nor a person's erasure removes its image or record. Turning
-- the choice off later changes no date already set. Null: no archive period.
ALTER TABLE expense_receipts ADD COLUMN archive_until TEXT
  CHECK (archive_until IS NULL OR archive_until GLOB '[0-9][0-9][0-9][0-9]-12-31');
