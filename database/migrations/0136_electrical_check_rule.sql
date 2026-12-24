-- Migration 0136: the federal rules on having an electrical installation checked before use, beside a
-- project's certificate checklist (BC40, ADR 0079 and 0093), on the existing card and change stamp.
-- Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN federal_electrical_check INTEGER NOT NULL DEFAULT 0
  CHECK (federal_electrical_check IN (0, 1));
