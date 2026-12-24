-- Migration 0197: apprentices and young workers (BC75, ADR 0144), as a company choice that is off
-- by default: the mentor, the school days and the agreement's days, for notes beside the plan.
--   school_days: weekdays at school as digits, Monday is 1; empty when there are none.
--   adult_on: the eighteenth birthday, only while it is ahead and the office wants the notes for
--     minors. It says when someone was born, so the server stores no day that has passed.
-- Personal data, often of minors: in the person's data export, deleted on erasure (ADR 0013) and,
-- once the agreement has ended, under the period for ended records (ADR 0012). No school, results,
-- parent or allowance is stored.
CREATE TABLE apprentices (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  mentor_worker_id TEXT REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('alternating', 'student', 'young-worker')),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on >= starts_on),
  school_days TEXT NOT NULL DEFAULT '' CHECK (length(school_days) <= 6),
  adult_on TEXT CHECK (adult_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (worker_id, starts_on),
  CHECK (mentor_worker_id <> worker_id)
) STRICT;
CREATE INDEX apprentices_mentor ON apprentices (mentor_worker_id);
