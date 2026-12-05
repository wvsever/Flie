-- Migration 0070: an administrator withdraws a low-emission day pass recorded by mistake (BC21,
-- ADR 0035 implementation note of 5 December 2026). The row stays, marked withdrawn, with an
-- optional reason (D-935cac80-74d5-4432-a859-66e6421db681: no note no duty asks for is required);
-- who withdrew it stays in the audit trail. A withdrawn pass no longer counts in the yearly count
-- and no longer clears a plan warning, so the rule "one pass per vehicle, zone and day" now holds
-- for passes not withdrawn only. SQLite cannot drop a table UNIQUE constraint in place, so the
-- table is rebuilt with the same columns, checks and indexes; nothing refers to it. Existing rows
-- are kept as they are.

CREATE TABLE low_emission_day_passes_new (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  zone_id TEXT NOT NULL REFERENCES low_emission_zones (id),
  day TEXT NOT NULL CHECK (day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 100),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  -- Set once when an administrator withdraws the pass; never cleared.
  withdrawn_at TEXT,
  -- Why, in the office's words; optional.
  withdrawal_reason TEXT CHECK (withdrawal_reason IS NULL OR length(withdrawal_reason) BETWEEN 1 AND 200),
  CHECK (withdrawn_at IS NOT NULL OR withdrawal_reason IS NULL)
) STRICT;
INSERT INTO low_emission_day_passes_new (id, vehicle_id, zone_id, day, reference, recorded_by,
  recorded_at)
SELECT id, vehicle_id, zone_id, day, reference, recorded_by, recorded_at
  FROM low_emission_day_passes;
DROP TABLE low_emission_day_passes;
ALTER TABLE low_emission_day_passes_new RENAME TO low_emission_day_passes;

-- One current pass per vehicle, zone and day; a withdrawn pass makes room for a new one.
CREATE UNIQUE INDEX low_emission_day_passes_current
  ON low_emission_day_passes (vehicle_id, zone_id, day) WHERE withdrawn_at IS NULL;
CREATE INDEX low_emission_day_passes_day ON low_emission_day_passes (day);
CREATE INDEX low_emission_day_passes_zone ON low_emission_day_passes (zone_id);
