-- Migration 0127: an optional yearly count of a manual worker's kilometres (BC35, ADR 0077
-- amendment). From 2026 the PC 124 travel agreement of 5 February 2026 (201204/CO/124, art. 5)
-- gives a mobility day from 28,500 km a year with a mobility allowance. The count reads
-- travel_days; nothing new is stored about a worker. Off by default: the company decides.
ALTER TABLE company_choices ADD COLUMN mobility_count INTEGER NOT NULL DEFAULT 0
  CHECK (mobility_count IN (0, 1));
ALTER TABLE company_choices ADD COLUMN mobility_count_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN mobility_count_changed_by TEXT REFERENCES users (id);
