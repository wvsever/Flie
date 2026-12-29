-- Migration 0318: what the office spent on a vehicle (BC45, ADR 0215): one line per invoice or
-- receipt, typed by an administrator. Company data: who drove is never on it. An amount is what the
-- company counts, in cents, and never below zero.
CREATE TABLE vehicle_costs (
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN
    ('fuel', 'service', 'tyres', 'insurance', 'tax', 'inspection', 'lease', 'other')),
  cost_on TEXT NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 0 AND 100000000),
  -- The odometer that day, in the vehicle's own unit.
  reading INTEGER CHECK (reading IS NULL OR reading BETWEEN 0 AND 999999),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 100),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX vehicle_costs_vehicle ON vehicle_costs (vehicle_id);
CREATE INDEX vehicle_costs_day ON vehicle_costs (cost_on);
