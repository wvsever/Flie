-- Migration 0026: company vehicles, dated vehicle assignments and trips from odometer readings
-- (E3, ADR 0019). Mileage comes from two readings a person types; there is no location data.
-- A trip keeps the readings as recorded; a correction changes the current readings, with a
-- reason, and is kept as its own row. Overlap and order checks are in the application; the
-- insert also re-checks overlap so two concurrent trips cannot both pass.
CREATE TABLE vehicles (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 80),
  plate TEXT CHECK (plate IS NULL OR length(plate) BETWEEN 1 AND 20),
  odometer_unit TEXT NOT NULL CHECK (odometer_unit IN ('km', 'mi')),
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE vehicle_assignments (
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND ends_on >= starts_on)),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX vehicle_assignments_vehicle ON vehicle_assignments (vehicle_id, starts_on);
CREATE INDEX vehicle_assignments_worker ON vehicle_assignments (worker_id, starts_on);

CREATE TABLE vehicle_trips (
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  trip_date TEXT NOT NULL CHECK (trip_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- As the worker recorded them; never changed.
  recorded_start_reading INTEGER NOT NULL CHECK (recorded_start_reading >= 0),
  recorded_end_reading INTEGER NOT NULL CHECK (recorded_end_reading >= recorded_start_reading),
  -- The readings in force: the recorded ones, or those of the latest correction.
  start_reading INTEGER NOT NULL CHECK (start_reading >= 0),
  end_reading INTEGER NOT NULL CHECK (end_reading >= start_reading),
  purpose TEXT CHECK (purpose IS NULL OR purpose IN ('site', 'supplies', 'client', 'other')),
  worksite_id TEXT REFERENCES worksites (id),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX vehicle_trips_vehicle ON vehicle_trips (vehicle_id, start_reading);
CREATE INDEX vehicle_trips_date ON vehicle_trips (trip_date);
CREATE INDEX vehicle_trips_worker ON vehicle_trips (worker_id, trip_date);

CREATE TABLE vehicle_trip_corrections (
  id TEXT PRIMARY KEY,
  trip_id TEXT NOT NULL REFERENCES vehicle_trips (id),
  previous_start_reading INTEGER NOT NULL,
  previous_end_reading INTEGER NOT NULL,
  start_reading INTEGER NOT NULL CHECK (start_reading >= 0),
  end_reading INTEGER NOT NULL CHECK (end_reading >= start_reading),
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 3 AND 500),
  corrected_by TEXT NOT NULL REFERENCES users (id),
  corrected_at TEXT NOT NULL
) STRICT;

CREATE INDEX vehicle_trip_corrections_trip ON vehicle_trip_corrections (trip_id, corrected_at);

-- Retention of trips and their corrections: NULL until an administrator chooses a period, and
-- while it is NULL no trip is deleted.
ALTER TABLE retention_policy ADD COLUMN mileage_years INTEGER
  CHECK (mileage_years IS NULL OR mileage_years BETWEEN 1 AND 30);
