-- Migration 0214: derogations and individual permits for low-emission zones (BC21, ADR 0035
-- amendment of 5 December 2026). The office records a decision of the authority once it is
-- granted: the vehicle, the zone, and the first and last day written on it. On those days the
-- Plan page shows it in place of the warning; it warns again after the last day. Flie requests
-- nothing, does not confirm the decision and never shows the vehicle as allowed.
CREATE TABLE low_emission_derogations (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  zone_id TEXT NOT NULL REFERENCES low_emission_zones (id),
  first_day TEXT NOT NULL CHECK (first_day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  last_day TEXT NOT NULL CHECK (last_day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 100),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  -- Set once when an administrator withdraws a record made by mistake; never cleared.
  withdrawn_at TEXT,
  withdrawal_reason TEXT CHECK (withdrawal_reason IS NULL OR length(withdrawal_reason) BETWEEN 1 AND 200),
  CHECK (last_day >= first_day),
  CHECK (withdrawn_at IS NOT NULL OR withdrawal_reason IS NULL)
) STRICT;

CREATE INDEX low_emission_derogations_last_day ON low_emission_derogations (last_day);
CREATE INDEX low_emission_derogations_vehicle ON low_emission_derogations (vehicle_id);
CREATE INDEX low_emission_derogations_zone ON low_emission_derogations (zone_id);
