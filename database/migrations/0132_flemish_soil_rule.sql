-- Migration 0132: the Flemish rules for excavated soil as one more regional site rule (BC39, ADR
-- 0093), on the existing card and change stamp. Off until the company decides. Advice only.
ALTER TABLE company_choices ADD COLUMN regional_flemish_soil INTEGER NOT NULL DEFAULT 0
  CHECK (regional_flemish_soil IN (0, 1));
