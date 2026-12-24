-- Migration 0138: per region, what a contractor hands over for the energy performance declaration and
-- when that declaration is due, beside a project's certificate checklist (BC40, ADR 0079 and 0093), on
-- the existing card and change stamp. Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_energy_papers INTEGER NOT NULL DEFAULT 0
  CHECK (regional_energy_papers IN (0, 1));
