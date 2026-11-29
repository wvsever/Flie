-- Migration 0003: employers, workers, engagements, projects, worksites and assignments (ticket I2).
-- Records are archived or ended, never deleted, so history and approved exports keep resolving.
-- Dates are local calendar dates (YYYY-MM-DD) in the company's time zone; ranges are inclusive.

CREATE TABLE employers (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 120),
  own_company INTEGER NOT NULL DEFAULT 0 CHECK (own_company IN (0, 1)),
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- A worker may exist without a login (user_id NULL), e.g. a subcontractor's employee.
CREATE TABLE workers (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 120),
  user_id TEXT UNIQUE REFERENCES users (id),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE engagements (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  employer_id TEXT NOT NULL REFERENCES employers (id),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND ends_on >= starts_on)),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX engagements_worker ON engagements (worker_id, starts_on);

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 120),
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE worksites (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects (id),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 120),
  address TEXT NOT NULL DEFAULT '' CHECK (length(address) <= 300),
  timezone TEXT NOT NULL,
  -- Optional, for on-device site suggestions only. Never a worker's position.
  latitude REAL CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90),
  longitude REAL CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180),
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((latitude IS NULL) = (longitude IS NULL))
) STRICT;

CREATE INDEX worksites_state ON worksites (state, label);

CREATE TABLE assignments (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  site_role TEXT NOT NULL CHECK (site_role IN ('crew', 'supervisor')),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND ends_on >= starts_on)),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX assignments_worker ON assignments (worker_id, starts_on);
CREATE INDEX assignments_worksite ON assignments (worksite_id, starts_on);
