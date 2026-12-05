-- Migration 0065: day passes, weight classes and estimated standards for low-emission zones
-- (BC21, ADR 0035 amendment of 5 December 2026). Still no zone rule ships with Flie: the office
-- types each fact from the papers and the source it read. The check stays in the browser and
-- advises only; nothing here refuses a plan.

-- What a vehicle's registration papers say; null until an administrator records it. The N1
-- weight class (I, II or III) follows the reference mass; the first registration date lets the
-- browser estimate a Euro standard when none is recorded, marked as estimated.
ALTER TABLE vehicles ADD COLUMN n1_class TEXT
  CHECK (n1_class IS NULL OR n1_class IN ('i', 'ii', 'iii'));
ALTER TABLE vehicles ADD COLUMN first_registered_on TEXT
  CHECK (first_registered_on IS NULL
    OR first_registered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');

-- The region whose instrument the zone follows, which names the table an estimate is read from.
-- Null: not recorded, and no estimate where the regions' tables differ.
ALTER TABLE low_emission_zones ADD COLUMN region TEXT
  CHECK (region IS NULL OR region IN ('flanders', 'brussels', 'wallonia'));

-- The number of day passes per vehicle and calendar year as the office read it in the source;
-- null when not recorded, and then the limit is shown as unknown. Flie never refuses a pass.
ALTER TABLE low_emission_zone_rules ADD COLUMN day_passes_per_year INTEGER
  CHECK (day_passes_per_year IS NULL OR day_passes_per_year BETWEEN 0 AND 366);

-- A day pass the company bought from the authority, recorded after the fact. Flie buys nothing
-- and does not confirm that a pass is valid. One pass per vehicle, zone and day.
CREATE TABLE low_emission_day_passes (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  zone_id TEXT NOT NULL REFERENCES low_emission_zones (id),
  day TEXT NOT NULL CHECK (day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 100),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  UNIQUE (vehicle_id, zone_id, day)
) STRICT;

CREATE INDEX low_emission_day_passes_day ON low_emission_day_passes (day);
CREATE INDEX low_emission_day_passes_zone ON low_emission_day_passes (zone_id);
