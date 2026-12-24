-- Migration 0135: the federal rules on asbestos before and during works, as one more rule a site's
-- page can show (BC39, ADR 0093), on the existing card and change stamp. Unlike the others it holds
-- in every region. Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN federal_asbestos INTEGER NOT NULL DEFAULT 0
  CHECK (federal_asbestos IN (0, 1));
