-- Migration 0152: what each region asks after an archaeological find during the works, as one more
-- rule a site's page can show (BC39, ADR 0093), on the existing card and change stamp. Off until the
-- company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_finds INTEGER NOT NULL DEFAULT 0
  CHECK (regional_finds IN (0, 1));
