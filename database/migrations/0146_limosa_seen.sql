-- Migration 0146: the day the company saw a posted worker's Limosa receipt (BC36 with BC4, ADR 0031
-- and ADR 0045 amendments of 23 December 2026; Programme Act (I) of 27 December 2006, art. 141).
-- One optional day per engagement, never the receipt, its number or a copy. Recorded only while the
-- company's administrator has switched the choice on; off by default.
ALTER TABLE engagements ADD COLUMN limosa_seen_on TEXT
  CHECK (limosa_seen_on IS NULL
    OR limosa_seen_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE company_choices
  ADD COLUMN limosa_seen INTEGER NOT NULL DEFAULT 0 CHECK (limosa_seen IN (0, 1));
ALTER TABLE company_choices ADD COLUMN limosa_seen_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN limosa_seen_changed_by TEXT REFERENCES users (id);
