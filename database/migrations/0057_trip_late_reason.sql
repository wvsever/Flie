-- Migration 0057: a trip an administrator records for a worker after the worker's own seven-day
-- window keeps the reason it was recorded late (ADR 0021, amendment of 4 December 2026). NULL for
-- every trip a worker recorded; the trip's other checks are unchanged.
ALTER TABLE vehicle_trips ADD COLUMN late_reason TEXT
  CHECK (late_reason IS NULL OR length(late_reason) BETWEEN 3 AND 500);
