-- Migration 0153: the Flemish and the Walloon rules on construction waste, as two more rules a site's
-- page can show (BC39, ADR 0093), beside the Brussels one of migration 0137, on the existing card and
-- change stamp. Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_flemish_waste INTEGER NOT NULL DEFAULT 0
  CHECK (regional_flemish_waste IN (0, 1));
ALTER TABLE company_choices ADD COLUMN regional_walloon_waste INTEGER NOT NULL DEFAULT 0
  CHECK (regional_walloon_waste IN (0, 1));
