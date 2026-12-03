-- Migration 0044: low-emission zones the company records, checked against planned vehicles
-- (BC21, ADR 0034). No zone rule ships with Flie: an administrator records each zone, and each
-- version of its criteria from a day, with the published source they read. A vehicle's emission
-- facts are typed from its papers. The check itself runs in the browser and is not stored; only
-- a plan kept against a warning is, with its reason and the rule version it answered.

-- What a vehicle's registration papers say; null until an administrator records it.
ALTER TABLE vehicles ADD COLUMN fuel TEXT
  CHECK (fuel IS NULL OR fuel IN ('diesel', 'petrol', 'gas', 'electric', 'hydrogen'));
ALTER TABLE vehicles ADD COLUMN vehicle_category TEXT
  CHECK (vehicle_category IS NULL OR vehicle_category IN ('m1', 'n1', 'n2', 'n3'));
ALTER TABLE vehicles ADD COLUMN euro_standard TEXT
  CHECK (euro_standard IS NULL OR euro_standard IN ('euro-0', 'euro-1', 'euro-2', 'euro-3',
    'euro-4', 'euro-5', 'euro-6', 'euro-6d-temp', 'euro-6d', 'euro-7'));

CREATE TABLE low_emission_zones (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- A site lies in at most one zone; without a row it is not checked. A table of its own rather
-- than a column on worksites: a restore recreates tables in their original order, and worksites
-- comes long before this migration's tables.
CREATE TABLE low_emission_zone_sites (
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id),
  zone_id TEXT NOT NULL REFERENCES low_emission_zones (id),
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX low_emission_zone_sites_zone ON low_emission_zone_sites (zone_id);

-- Versions of a zone's criteria. Never edited or deleted: a mistake is corrected by a new
-- version from the same day, and the one recorded last wins on that day.
CREATE TABLE low_emission_zone_rules (
  id TEXT PRIMARY KEY,
  zone_id TEXT NOT NULL REFERENCES low_emission_zones (id),
  effective_from TEXT NOT NULL CHECK (effective_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  source_title TEXT NOT NULL CHECK (length(source_title) BETWEEN 3 AND 200),
  source_url TEXT NOT NULL CHECK (source_url LIKE 'https://%' AND length(source_url) <= 500),
  source_checked_on TEXT NOT NULL CHECK (source_checked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- [{ fuel, categories: [..], access: 'allowed' | 'banned' | 'minimum', minimumEuro }], checked by the server.
  criteria TEXT NOT NULL CHECK (json_valid(criteria) AND json_type(criteria) = 'array'),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL
) STRICT;

CREATE INDEX low_emission_zone_rules_zone ON low_emission_zone_rules (zone_id, effective_from, recorded_at);

-- A plan kept against a "not allowed" warning: the vehicle, the site, the day, the rule version
-- the warning came from and why. A newer version warns again.
CREATE TABLE low_emission_exceptions (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  day TEXT NOT NULL CHECK (day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  rule_id TEXT NOT NULL REFERENCES low_emission_zone_rules (id),
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 3 AND 500),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL
) STRICT;

CREATE INDEX low_emission_exceptions_day ON low_emission_exceptions (day);
CREATE INDEX low_emission_exceptions_vehicle ON low_emission_exceptions (vehicle_id);
CREATE INDEX low_emission_exceptions_worksite ON low_emission_exceptions (worksite_id);
