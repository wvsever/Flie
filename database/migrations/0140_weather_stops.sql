-- Migration 0140: weather stops recorded on site (BC6, ADR 0091; accepted by the owner under
-- D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776 on 6 December 2026).
--
-- A supervisor or administrator records that bad weather stopped the work at a site, with the
-- crew, the time and the kind of weather. Flie keeps the facts; it decides no wage, files nothing
-- and blocks nothing.
--   id: chosen by the phone, so a stop recorded offline is stored once.
--   kept_available: the crew was told to stay available for a sheltered task or was given
--     protective clothing (royal decree of 16 December 1981, art. 3).
--   withdrawn: recorded by mistake; it stays readable but counts nowhere.
CREATE TABLE weather_stops (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites(id),
  stop_date TEXT NOT NULL,
  weather TEXT NOT NULL CHECK (weather IN ('rain', 'wind', 'frost', 'snow', 'heat')),
  stopped_at TEXT NOT NULL,
  resumed_at TEXT CHECK (resumed_at IS NULL OR resumed_at > stopped_at),
  kept_available INTEGER NOT NULL DEFAULT 0 CHECK (kept_available IN (0, 1)),
  withdrawn INTEGER NOT NULL DEFAULT 0 CHECK (withdrawn IN (0, 1)),
  version INTEGER NOT NULL DEFAULT 1,
  recorded_by TEXT NOT NULL REFERENCES users(id),
  recorded_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX weather_stops_by_site ON weather_stops (worksite_id, stop_date);
CREATE INDEX weather_stops_by_date ON weather_stops (stop_date);

-- The crew of a stop. planned: the worker's planned times at the site that day in the published
-- plan when the stop was received, as JSON [{"startsAt":"07:30","endsAt":"16:00"}], so the lost
-- hours stay the same when the plan changes later.
CREATE TABLE weather_stop_workers (
  stop_id TEXT NOT NULL REFERENCES weather_stops(id),
  worker_id TEXT NOT NULL REFERENCES workers(id),
  planned TEXT NOT NULL,
  PRIMARY KEY (stop_id, worker_id)
);
CREATE INDEX weather_stop_workers_by_worker ON weather_stop_workers (worker_id);

-- Every change after the first record; id is the phone's mutation id, so a resend changes nothing.
CREATE TABLE weather_stop_changes (
  id TEXT PRIMARY KEY,
  stop_id TEXT NOT NULL REFERENCES weather_stops(id),
  action TEXT NOT NULL CHECK (action IN ('resume', 'keep-available', 'withdraw')),
  actor_user_id TEXT NOT NULL REFERENCES users(id),
  version_after INTEGER NOT NULL,
  occurred_at TEXT NOT NULL
);
CREATE INDEX weather_stop_changes_by_stop ON weather_stop_changes (stop_id);

-- Whether the company's normal activity is on the list of art. 1 of the royal decree of
-- 16 December 1981 (Settings > Company choices, ADR 0045). Null: not known, the default, which
-- only changes wording; 'no' also leaves the hours out of the payroll file.
ALTER TABLE company_choices ADD COLUMN weather_list_activity TEXT
  CHECK (weather_list_activity IS NULL OR weather_list_activity IN ('yes', 'no'));
ALTER TABLE company_choices ADD COLUMN weather_list_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN weather_list_changed_by TEXT REFERENCES users(id);
