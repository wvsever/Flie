-- Migration 0091: the welcome of a new worker and an agency worker's workstation sheet (BC44,
-- ADR 0056, under the owner's acceptance D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776). Both belong to
-- one engagement, the worker's new engagement or agency assignment, and go with it.
--
-- A welcome record says who organised the welcome (the member who recorded it, whose name the
-- printed statement carries), which experienced colleague accompanies the newcomer and on which
-- day the information and instructions were given. Nothing else: no free text, no copy of what
-- was said, no signature image. The ready-to-start check (BC11, ADR 0032) shows "welcome not
-- recorded" for a new engagement without one, as advice: nothing is held because of it.
CREATE TABLE welcome_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- One welcome per engagement. Deleted before its engagement by the retention run (ADR 0012)
  -- and with the person on erasure (ADR 0013).
  engagement_id TEXT NOT NULL UNIQUE REFERENCES engagements (id),
  -- The experienced colleague. Null once the retention run deleted that former worker's row;
  -- an erased colleague keeps the row under the neutral label.
  accompanied_by_worker_id TEXT REFERENCES workers (id),
  welcomed_on TEXT NOT NULL CHECK (welcomed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The organiser: the administrator or site supervisor who recorded it.
  organiser_user_id TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX welcome_records_colleague ON welcome_records (accompanied_by_worker_id);

-- The workstation sheet of an agency worker (Code of well-being at work, art. X.2-3, § 2 and
-- X.2-11, § 2): its identification number and date, never its content, and whether health
-- surveillance applies as a single yes, no or unknown, never a health fact. Administrators only.
CREATE TABLE workstation_sheets (
  engagement_id TEXT PRIMARY KEY REFERENCES engagements (id),
  sheet_number TEXT NOT NULL CHECK (length(sheet_number) BETWEEN 1 AND 40),
  sheet_date TEXT CHECK (sheet_date IS NULL
    OR sheet_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  health_surveillance TEXT NOT NULL DEFAULT 'unknown'
    CHECK (health_surveillance IN ('yes', 'no', 'unknown')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
