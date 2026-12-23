-- Migration 0111: a manual worker's daily travel (BC35, ADR 0077 amendment). The sector's travel
-- agreement (PC 124, 30 September 2019, 156421/CO/124) pays by means of travel and by the
-- kilometres actually travelled that day, there and back. An administrator records both; Flie
-- stores no address, route or amount, and nothing reads it to refuse anything.
--   role: how the worker travelled, by the article that sets the allowance: 'train' (art. 5, § 2),
--     'own' (§ 3), 'passenger' (carried in a company vehicle, § 3), 'driver-alone' (§ 4),
--     'driver-staff' (§ 5), 'driver-other' (§ 6) or 'bicycle' (art. 6).
--   kilometre_tenths: the day's total for that role, in tenths of a kilometre.
-- Personal data: in the person's data export, deleted on erasure (ADR 0013) and with the approved
-- time records of its week (ADR 0012).
CREATE TABLE travel_days (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  travel_date TEXT NOT NULL CHECK (travel_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  role TEXT NOT NULL CHECK (role IN (
    'train', 'own', 'passenger', 'driver-alone', 'driver-staff', 'driver-other', 'bicycle')),
  kilometre_tenths INTEGER NOT NULL CHECK (kilometre_tenths BETWEEN 1 AND 20000),
  created_at TEXT NOT NULL
) STRICT;

-- One total per worker, day and role; a mixed trip has one row per role (art. 4).
CREATE UNIQUE INDEX travel_days_worker_date_role ON travel_days (worker_id, travel_date, role);
CREATE INDEX travel_days_date ON travel_days (travel_date);
