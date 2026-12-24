-- Migration 0182: acceptance and guarantee dates on every project (BC65, ADR 0129).
-- What the office types from the contract and the signed acceptance record. A day nobody knows is
-- null. Every end that follows from a rule is worked out in the browser; none is stored.
--   single_acceptance: 1 when the contract has one acceptance, 0 when it has two, null not known.
--     With a single one, its day is final_on.
--   reserved: whether the acceptance was given with reservations; null not known.
-- A public works contract keeps its own acceptance days (public_contracts), so they are not typed
-- here for such a project. Project data; deleted with its archived project (ADR 0012).
CREATE TABLE project_acceptances (
  project_id TEXT PRIMARY KEY REFERENCES projects (id),
  contract_on TEXT CHECK (contract_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  single_acceptance INTEGER CHECK (single_acceptance IN (0, 1)),
  provisional_on TEXT CHECK (provisional_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reserved INTEGER CHECK (reserved IN (0, 1)),
  reservations TEXT CHECK (length(reservations) BETWEEN 1 AND 1000),
  final_on TEXT CHECK (final_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The end of the guarantee the contract itself gives.
  guarantee_ends_on TEXT CHECK (guarantee_ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (reservations IS NULL OR reserved = 1),
  CHECK (single_acceptance IS NOT 1 OR provisional_on IS NULL),
  CHECK (provisional_on IS NULL OR final_on IS NULL OR final_on >= provisional_on)
) STRICT;
CREATE INDEX project_acceptances_guarantee ON project_acceptances (guarantee_ends_on);

-- The last day of a warranty recorded on the certificate checklist (BC40).
ALTER TABLE project_certificates ADD COLUMN ends_on TEXT CHECK (ends_on IS NULL OR (
  kind = 'warranty' AND ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'));
CREATE INDEX project_certificates_ends ON project_certificates (ends_on) WHERE ends_on IS NOT NULL;
