-- Migration 0133: the Flemish rules for a rubble crusher on site as one more regional site rule
-- (BC39, ADR 0093), on the existing card and change stamp. Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_flemish_crusher INTEGER NOT NULL DEFAULT 0
  CHECK (regional_flemish_crusher IN (0, 1));
