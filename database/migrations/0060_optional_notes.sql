-- Migration 0060: three notes no duty asks for become optional (D-935cac80-74d5-4432-a859-66e6421db681):
-- who issued a site permit (ADR 0036 amendment of 4 December 2026), where a calendar entry's
-- dates come from (ADR 0033 amendment) and the evidence of a withholding check that the service
-- answered (ADR 0041 amendment). The office types them when they help. SQLite cannot drop a
-- NOT NULL or a table CHECK in place, so the three tables are rebuilt with the same columns, the
-- other checks and their indexes; nothing refers to any of them. Existing rows are kept as they are.

CREATE TABLE site_permits_new (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN (
    'container', 'scaffold', 'crane', 'parking-ban', 'road-closure', 'other')),
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  -- The municipality or road authority that issued it, in the company's words; optional.
  authority TEXT CHECK (authority IS NULL OR length(authority) BETWEEN 1 AND 80),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  valid_from TEXT NOT NULL CHECK (valid_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT NOT NULL CHECK (valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND valid_until >= valid_from),
  conditions TEXT CHECK (conditions IS NULL OR length(conditions) BETWEEN 1 AND 500),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((kind = 'other') = (label IS NOT NULL))
) STRICT;
INSERT INTO site_permits_new (id, worksite_id, kind, label, authority, reference, valid_from,
  valid_until, conditions, version, created_at, updated_at)
SELECT id, worksite_id, kind, label, authority, reference, valid_from, valid_until, conditions,
  version, created_at, updated_at FROM site_permits;
DROP TABLE site_permits;
ALTER TABLE site_permits_new RENAME TO site_permits;
CREATE INDEX site_permits_worksite ON site_permits (worksite_id, valid_until);

CREATE TABLE calendar_entries_new (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('public-holiday', 'rest-day', 'building-holiday')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT NOT NULL CHECK (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND ends_on >= starts_on),
  -- Where the dates come from, as a person named it; optional.
  origin TEXT CHECK (origin IS NULL OR length(origin) BETWEEN 1 AND 200),
  created_at TEXT NOT NULL
) STRICT;
INSERT INTO calendar_entries_new (id, kind, name, starts_on, ends_on, origin, created_at)
SELECT id, kind, name, starts_on, ends_on, origin, created_at FROM calendar_entries;
DROP TABLE calendar_entries;
ALTER TABLE calendar_entries_new RENAME TO calendar_entries;
CREATE INDEX calendar_entries_dates ON calendar_entries (starts_on, ends_on);

CREATE TABLE withholding_checks_new (
  id TEXT PRIMARY KEY,
  company_number TEXT NOT NULL CHECK (length(company_number) = 10
    AND company_number GLOB '[01][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'),
  counterparty_name TEXT CHECK (counterparty_name IS NULL OR length(counterparty_name) BETWEEN 1 AND 120),
  checked_at TEXT NOT NULL CHECK (checked_at GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]T*Z'),
  outcome TEXT NOT NULL CHECK (outcome IN ('obligation', 'no-obligation', 'unavailable')),
  -- The official evidence as copied, when the person kept it; optional for every outcome.
  evidence_reference TEXT CHECK (evidence_reference IS NULL OR length(evidence_reference) BETWEEN 1 AND 200),
  checked_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL
) STRICT;
INSERT INTO withholding_checks_new (id, company_number, counterparty_name, checked_at, outcome,
  evidence_reference, checked_by, recorded_at)
SELECT id, company_number, counterparty_name, checked_at, outcome, evidence_reference, checked_by,
  recorded_at FROM withholding_checks;
DROP TABLE withholding_checks;
ALTER TABLE withholding_checks_new RENAME TO withholding_checks;
CREATE INDEX withholding_checks_company ON withholding_checks (company_number, checked_at);
