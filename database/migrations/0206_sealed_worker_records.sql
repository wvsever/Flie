-- Migration 0206: records about workers that are kept encrypted (ADR 0153): flexi-jobs (BC89, ADR
-- 0154), student contracts (BC90, ADR 0155) and written requests (BC91, ADR 0156). Each register is
-- a company choice that is off by default.
--   sealed: everything the record says, encrypted by the server (`v1.<iv>.<ciphertext>`). What is
--     readable here is only what finding and deleting a record needs.
--   engagement_id: the engagement a flexi-job or student contract is about; at most one record each,
--     and it goes with the engagement.
--   kept_from: for a request, the last day of the year it was made in; the period for ended records
--     counts from it. The day of the letter itself is sealed. The same for a notice number.
-- The number on the RVA's receipt for a bad-weather notice (BC6, ADR 0091) is the fourth register;
-- it belongs to the existing choice weather_absences.
-- Personal data: in the person's data export, deleted on erasure with its audit events (ADR 0013).
CREATE TABLE sealed_worker_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  register TEXT NOT NULL CHECK (register IN ('flexi-job', 'student-contract', 'worker-request', 'weather-notice-number')),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  engagement_id TEXT REFERENCES engagements (id),
  kept_from TEXT CHECK (kept_from GLOB '[0-9][0-9][0-9][0-9]-12-31'),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (register, engagement_id),
  CHECK ((register IN ('worker-request', 'weather-notice-number')) = (engagement_id IS NULL)),
  CHECK ((engagement_id IS NULL) = (kept_from IS NOT NULL))
) STRICT;
CREATE INDEX sealed_worker_records_worker ON sealed_worker_records (worker_id);
CREATE INDEX sealed_worker_records_engagement ON sealed_worker_records (engagement_id);
