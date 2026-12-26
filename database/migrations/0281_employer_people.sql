-- Migration 0281: people at a company, kept encrypted (ADR 0153): its working partners and helpers
-- as registered in the KBO (BC4) and its contact persons (BC36), both ADR 0203. They are no workers
-- in Flie. Each register is a company choice that is off by default.
--   sealed: everything the record says, encrypted by the server (`v1.<iv>.<ciphertext>`), the name
--     included. What is readable here is only what finding and deleting a record needs.
--   kept_from: the last day of a working partner's activity, from which the period for ended
--     records counts; none while it runs, and never for a contact person.
-- A record also goes when its company has been archived for that period.
CREATE TABLE sealed_employer_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  register TEXT NOT NULL CHECK (register IN ('working-partner', 'company-contact')),
  employer_id TEXT NOT NULL REFERENCES employers (id),
  kept_from TEXT CHECK (kept_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (register = 'working-partner' OR kept_from IS NULL)
) STRICT;
CREATE INDEX sealed_employer_records_employer ON sealed_employer_records (employer_id);
