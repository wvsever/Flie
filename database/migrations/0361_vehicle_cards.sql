-- Migration 0361: which vehicle a fuel card, charging card or toll device belongs to (BC45, ADR
-- 0215), so that the office does not choose it again for every file. Only a fingerprint (SHA-256,
-- made in the browser) is kept, never the number. Company data: no driver is asked for.
CREATE TABLE vehicle_cards (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id) ON DELETE CASCADE,
  fingerprint TEXT NOT NULL UNIQUE
    CHECK (length(fingerprint) = 64 AND fingerprint NOT GLOB '*[^0-9a-f]*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX vehicle_cards_vehicle ON vehicle_cards (vehicle_id);
