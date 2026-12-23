-- Migration 0141: notices of weekend and public-holiday work (BC22, ADR 0044 amendment of
-- 23 December 2026; accepted by the owner under D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776).
--
-- The letter to the social inspector of the royal decree of 30 May 1960, art. 2, as the office
-- printed it: one row per day the letter names. Flie sends nothing; the rows say what the letter
-- said and when the office gave it. No worker is named, only how many were planned.
CREATE TABLE weekend_work_notices (
  -- Chosen by the browser, so a repeated request is recognised; the same for each day of a letter.
  letter_id TEXT NOT NULL,
  work_date TEXT NOT NULL CHECK (work_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  day_kind TEXT NOT NULL CHECK (day_kind IN ('saturday', 'sunday', 'public-holiday')),
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL CHECK (ends_at > starts_at),
  crew INTEGER NOT NULL CHECK (crew BETWEEN 1 AND 5000),
  -- The day the letter was given, the office's inspector address and the ground it named.
  notified_on TEXT NOT NULL CHECK (notified_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  notified_to TEXT NOT NULL CHECK (length(notified_to) BETWEEN 1 AND 300),
  ground TEXT NOT NULL CHECK (length(ground) BETWEEN 1 AND 300),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  PRIMARY KEY (letter_id, work_date)
) STRICT;
CREATE INDEX weekend_work_notices_by_date ON weekend_work_notices (work_date);
CREATE INDEX weekend_work_notices_by_site ON weekend_work_notices (worksite_id);

-- Three more company arrangements: Saturday, Sunday or public-holiday work that is a regime in
-- the work rules, which needs no notice (Act of 6 April 1960, art. 5). SQLite cannot change a
-- CHECK, so the table of migration 0076 is built again with the same rows; nothing refers to it.
CREATE TABLE working_time_arrangements_new (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('normal-week', 'nine-hour-day', 'overtime-agreement',
    'saturday-agreement', 'saturday-in-rules', 'sunday-in-rules', 'holiday-in-rules')),
  worker_id TEXT REFERENCES workers (id),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND ends_on >= starts_on)),
  weekly_minutes INTEGER CHECK (weekly_minutes IS NULL OR weekly_minutes BETWEEN 60 AND 2399),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 160),
  created_at TEXT NOT NULL,
  CHECK ((kind IN ('overtime-agreement', 'saturday-agreement')) = (worker_id IS NOT NULL)),
  CHECK ((kind = 'normal-week') = (weekly_minutes IS NOT NULL))
) STRICT;
INSERT INTO working_time_arrangements_new (id, kind, worker_id, starts_on, ends_on,
    weekly_minutes, reference, created_at)
  SELECT id, kind, worker_id, starts_on, ends_on, weekly_minutes, reference, created_at
  FROM working_time_arrangements;
DROP TABLE working_time_arrangements;
ALTER TABLE working_time_arrangements_new RENAME TO working_time_arrangements;
CREATE INDEX working_time_arrangements_worker ON working_time_arrangements (worker_id);
