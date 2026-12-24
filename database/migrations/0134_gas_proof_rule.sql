-- Migration 0134: per region, what the gas network operator asks before a new indoor installation is
-- used, beside a project's certificate checklist (BC40, ADR 0079 and 0093), on the existing card and
-- change stamp. Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_gas_proof INTEGER NOT NULL DEFAULT 0
  CHECK (regional_gas_proof IN (0, 1));
