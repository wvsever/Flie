-- Migration 0195: yearly holiday days per worker as the office typed them (BC71, ADR 0142), as a
-- company choice that is off by default. Flie works out no entitlement: it subtracts approved
-- holiday and the building holiday in the browser and stores no balance.
--   half_days: the year's days, in halves, so 20 days is 40.
--   correction_half_days: days taken outside Flie (positive) or counted too many (negative).
-- Personal data: in the person's data export, deleted on erasure (ADR 0013) and with the plan of
-- its year (ADR 0012).
CREATE TABLE leave_allowances (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  year INTEGER NOT NULL CHECK (year BETWEEN 2020 AND 2100),
  half_days INTEGER NOT NULL CHECK (half_days BETWEEN 0 AND 120),
  correction_half_days INTEGER NOT NULL DEFAULT 0 CHECK (correction_half_days BETWEEN -120 AND 120),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (worker_id, year)
) STRICT;
CREATE INDEX leave_allowances_year ON leave_allowances (year);
