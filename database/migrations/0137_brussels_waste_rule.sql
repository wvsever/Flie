-- Migration 0137: the Brussels rules on sorting, carrying and tracing construction waste, as one more
-- rule a site's page can show (BC39, ADR 0093), on the existing card and change stamp. Off until the
-- company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_brussels_waste INTEGER NOT NULL DEFAULT 0
  CHECK (regional_brussels_waste IN (0, 1));
