-- Migration 0145: a log of accidents and first aid, a company choice that is off by default (BC37, from
-- BC8, ADR 0112). It is data about a named worker's health, so administrators only, with its own
-- number of years. It holds the facts the insurer's form asks that an office can know, and no
-- injury, care, incapacity, pay, health fund or witness name.
ALTER TABLE company_choices ADD COLUMN accident_log INTEGER NOT NULL DEFAULT 0
  CHECK (accident_log IN (0, 1));
ALTER TABLE company_choices ADD COLUMN accident_years INTEGER NOT NULL DEFAULT 10
  CHECK (accident_years BETWEEN 1 AND 30);
ALTER TABLE company_choices ADD COLUMN accident_log_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN accident_log_changed_by TEXT REFERENCES users (id);

CREATE TABLE accident_log (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  -- The place stays in words when an old site is deleted.
  worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL,
  place TEXT NOT NULL CHECK (length(place) BETWEEN 1 AND 200),
  happened_on TEXT NOT NULL CHECK (happened_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Local clock time.
  happened_at TEXT NOT NULL CHECK (happened_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  -- The day the employer learned of it.
  told_on TEXT NOT NULL CHECK (told_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND told_on >= happened_on),
  commuting INTEGER NOT NULL CHECK (commuting IN (0, 1)),
  activity TEXT NOT NULL CHECK (length(activity) BETWEEN 1 AND 300),
  event TEXT NOT NULL CHECK (length(event) BETWEEN 1 AND 500),
  -- Codes of the protective equipment worn, as a JSON array in the form's order.
  protection TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(protection) AND length(protection) <= 300),
  police TEXT NOT NULL CHECK (police IN ('yes', 'no', 'unknown')),
  third_party TEXT NOT NULL CHECK (third_party IN ('yes', 'no', 'unknown')),
  witnesses TEXT NOT NULL CHECK (witnesses IN ('yes', 'no', 'unknown')),
  measures TEXT CHECK (measures IS NULL OR length(measures) BETWEEN 1 AND 300),
  -- What the office decided: not yet, first aid only (not declared), or to declare.
  handling TEXT NOT NULL CHECK (handling IN ('undecided', 'first-aid', 'declare')),
  -- The day the employer learned that first aid was not enough after all.
  worsened_on TEXT CHECK (worsened_on IS NULL OR (handling = 'declare'
    AND worsened_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND worsened_on >= happened_on)),
  declared_on TEXT CHECK (declared_on IS NULL OR (handling = 'declare'
    AND declared_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND declared_on >= happened_on)),
  insurer_reference TEXT CHECK (insurer_reference IS NULL OR length(insurer_reference) BETWEEN 1 AND 60),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX accident_log_worker ON accident_log (worker_id);
CREATE INDEX accident_log_day ON accident_log (happened_on);
