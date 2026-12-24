-- Migration 0196: trainings, who followed them and the refund asked from Constructiv (BC74,
-- ADR 0143), as a company choice that is off by default.
--   kind: the refund scheme as Constructiv's site names it; 'other' has none.
--   formal: a formal training, or an informal one; the yearly plan needs both.
--   planned_people: how many the office expects; the yearly plan names nobody.
--   plan_sent_on, plan_approved_on: the training plan sent to Constructiv that covers this one.
--   proof: where the proof of attendance is kept, never the document.
-- Personal data: a worker's hours are in their data export and go on erasure (ADR 0013); a
-- training goes whole under the period for ended records (ADR 0012). No amount is stored.
CREATE TABLE trainings (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  provider TEXT CHECK (length(provider) BETWEEN 1 AND 80),
  kind TEXT NOT NULL
    CHECK (kind IN ('in-company', 'weekday', 'winter', 'saturday', 'evening', 'other')),
  formal INTEGER NOT NULL CHECK (formal IN (0, 1)),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT NOT NULL CHECK (ends_on >= starts_on),
  planned_people INTEGER CHECK (planned_people BETWEEN 1 AND 500),
  plan_sent_on TEXT,
  plan_approved_on TEXT CHECK (plan_approved_on >= plan_sent_on),
  proof TEXT CHECK (length(proof) BETWEEN 1 AND 120),
  asked_on TEXT,
  outcome TEXT CHECK (outcome IN ('received', 'refused')),
  outcome_on TEXT CHECK (outcome_on >= asked_on),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (plan_approved_on IS NULL OR plan_sent_on IS NOT NULL),
  CHECK ((outcome IS NULL) = (outcome_on IS NULL)),
  CHECK (outcome IS NULL OR asked_on IS NOT NULL)
) STRICT;
CREATE INDEX trainings_end ON trainings (ends_on);

CREATE TABLE training_attendance (
  training_id TEXT NOT NULL REFERENCES trainings (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  training_date TEXT NOT NULL,
  minutes INTEGER NOT NULL CHECK (minutes BETWEEN 15 AND 720),
  PRIMARY KEY (training_id, worker_id, training_date)
) STRICT;
CREATE INDEX training_attendance_worker ON training_attendance (worker_id);
