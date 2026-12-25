-- Migration 0205: pumping groundwater during works and its meter readings (BC88, ADR 0152). A
-- company choice, off by default. Flie calculates no levy and files no return.
CREATE TABLE pumping_jobs (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- The job and its readings go with the site.
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 80),
  -- The notification or permit, the day it was acknowledged or granted, and who holds it.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 80),
  acknowledged_on TEXT CHECK (acknowledged_on IS NULL OR acknowledged_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  holder TEXT CHECK (holder IS NULL OR length(holder) BETWEEN 1 AND 120),
  driller TEXT CHECK (driller IS NULL OR length(driller) BETWEEN 1 AND 120),
  started_on TEXT CHECK (started_on IS NULL OR started_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  stopped_on TEXT CHECK (stopped_on IS NULL OR stopped_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- All pumps together, in litres per hour.
  litres_per_hour INTEGER CHECK (litres_per_hour IS NULL OR litres_per_hour BETWEEN 0 AND 100000000),
  route TEXT CHECK (route IS NULL OR route IN ('sewer-plant', 'sewer', 'surface', 'soil', 'reuse', 'other')),
  consent_on TEXT CHECK (consent_on IS NULL OR consent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  consent_reference TEXT CHECK (consent_reference IS NULL OR length(consent_reference) BETWEEN 1 AND 80),
  -- The last calendar year of pumping whose return somebody checked.
  return_checked_year INTEGER CHECK (return_checked_year IS NULL OR return_checked_year BETWEEN 2000 AND 2199),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (stopped_on IS NULL OR (started_on IS NOT NULL AND stopped_on >= started_on))
) STRICT;
CREATE INDEX pumping_jobs_site ON pumping_jobs (worksite_id, started_on);
CREATE INDEX pumping_jobs_recorded_by ON pumping_jobs (recorded_by);

-- What a meter showed on a day. The site is repeated so one read by site gives the whole log.
CREATE TABLE pumping_readings (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  job_id TEXT NOT NULL REFERENCES pumping_jobs (id) ON DELETE CASCADE,
  meter TEXT NOT NULL CHECK (length(meter) BETWEEN 1 AND 40),
  read_on TEXT NOT NULL CHECK (read_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  litres INTEGER NOT NULL CHECK (litres BETWEEN 0 AND 1000000000000),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX pumping_readings_site ON pumping_readings (worksite_id, read_on);
CREATE INDEX pumping_readings_job ON pumping_readings (job_id);
CREATE INDEX pumping_readings_recorded_by ON pumping_readings (recorded_by);
