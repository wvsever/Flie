-- Migration 0128: which regional site rules Flie shows (BC39, ADR 0093). Each rule has its own
-- choice; one card on Company choices holds them all, with one change stamp. The rules are advice:
-- no row about a site is stored, and nothing is refused.
--   regional_dust: the Flemish dust rules (ADR 0075), shown before this choice existed, so on.
--   regional_dewatering: the Flemish rules for lowering groundwater; off until the company decides.
ALTER TABLE company_choices ADD COLUMN regional_dust INTEGER NOT NULL DEFAULT 1
  CHECK (regional_dust IN (0, 1));
ALTER TABLE company_choices ADD COLUMN regional_dewatering INTEGER NOT NULL DEFAULT 0
  CHECK (regional_dewatering IN (0, 1));
ALTER TABLE company_choices ADD COLUMN regional_rules_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN regional_rules_changed_by TEXT REFERENCES users (id);
