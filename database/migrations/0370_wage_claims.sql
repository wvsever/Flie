-- Migration 0370: one more register of encrypted records about workers (ADR 0153): the days of a
-- letter by which a creditor claims a worker's wage (BC82, ADR 0250). A company choice that is off
-- by default. A letter belongs to no engagement: kept_from is the last day of the year in which the
-- claim ended, or of the year 9999 while it runs.
--
-- SQLite cannot change a CHECK in place, so the table is rebuilt with the same columns in the same
-- order and its rows copied, as in migration 0320. No table, trigger or view refers to it.
CREATE TABLE sealed_worker_records_next (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  register TEXT NOT NULL CHECK (register IN ('flexi-job', 'student-contract', 'worker-request',
    'weather-notice-number', 'dimona-reference', 'permit-renewal', 'fitness-decision',
    'nine-points', 'away-stay', 'competent-person', 'driver-card', 'contract-kind',
    'long-service', 'wage-claim')),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  engagement_id TEXT REFERENCES engagements (id),
  kept_from TEXT CHECK (kept_from GLOB '[0-9][0-9][0-9][0-9]-12-31'),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (register, engagement_id),
  CHECK ((register IN ('worker-request', 'weather-notice-number', 'away-stay',
    'wage-claim')) = (engagement_id IS NULL)),
  CHECK ((engagement_id IS NULL) = (kept_from IS NOT NULL))
) STRICT;

INSERT INTO sealed_worker_records_next (id, register, worker_id, engagement_id, kept_from, sealed,
  version, created_at, updated_at)
SELECT id, register, worker_id, engagement_id, kept_from, sealed, version, created_at, updated_at
FROM sealed_worker_records;

DROP TABLE sealed_worker_records;
ALTER TABLE sealed_worker_records_next RENAME TO sealed_worker_records;

CREATE INDEX sealed_worker_records_worker ON sealed_worker_records (worker_id);
CREATE INDEX sealed_worker_records_engagement ON sealed_worker_records (engagement_id);
