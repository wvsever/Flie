-- Migration 0351: whether a vehicle has a tachograph that must be used, and the days it was last
-- downloaded and inspected (BC119, ADR 0248). Company data: no driver, no driving time, no place.
-- Drivers' cards are encrypted records about workers (migration 0320).
CREATE TABLE vehicle_tachographs (
  vehicle_id TEXT PRIMARY KEY REFERENCES vehicles (id) ON DELETE CASCADE,
  -- The company's own answer.
  needed INTEGER NOT NULL CHECK (needed IN (0, 1)),
  downloaded_on TEXT,
  inspected_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (needed = 1 OR (downloaded_on IS NULL AND inspected_on IS NULL))
) STRICT;
