-- Migration 0130: two more regional site rules (BC39, ADR 0093), each with its own choice on the
-- existing card and change stamp. Off until the company decides. Advice only.
--   regional_walloon_soil: excavated soil that leaves a site in Wallonia.
--   regional_brussels_soil: excavated soil used in or on the ground in Brussels.
ALTER TABLE company_choices ADD COLUMN regional_walloon_soil INTEGER NOT NULL DEFAULT 0
  CHECK (regional_walloon_soil IN (0, 1));
ALTER TABLE company_choices ADD COLUMN regional_brussels_soil INTEGER NOT NULL DEFAULT 0
  CHECK (regional_brussels_soil IN (0, 1));
