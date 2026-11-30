-- Migration 0026: holiday and absence requests (E2, first slice). See docs/adr/0024-absence-requests.md.
-- A worker asks for one or more consecutive days off, each whole or part of a day, in the
-- company's time zone, for a reason from a fixed list with no free text. An administrator
-- approves or refuses; the worker cancels while it is pending or before it starts.
CREATE TABLE absence_requests (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  category TEXT NOT NULL CHECK (category IN (
    'holiday', 'compensatory-rest', 'unpaid-leave', 'family-event', 'training', 'other-leave')),
  first_date TEXT NOT NULL,
  last_date TEXT NOT NULL,
  -- Elapsed minutes over all days, counted in the company's time zone (a DST day is 23 or 25 hours).
  minutes INTEGER NOT NULL CHECK (minutes > 0),
  state TEXT NOT NULL CHECK (state IN ('pending', 'approved', 'refused', 'cancelled')),
  decision_reason TEXT CHECK (decision_reason IS NULL OR decision_reason IN (
    'staffing', 'schedule-conflict', 'short-notice', 'worker-asked', 'entered-in-error', 'other')),
  decided_by TEXT REFERENCES users (id),
  decided_at TEXT,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  requested_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (last_date >= first_date)
) STRICT;

CREATE INDEX absence_requests_worker ON absence_requests (worker_id, first_date);
CREATE INDEX absence_requests_open ON absence_requests (last_date)
  WHERE state IN ('pending', 'approved');
-- Retention deletes requests whose last day is past the plan period.
CREATE INDEX absence_requests_last ON absence_requests (last_date);

-- One row per requested day: '00:00' to '24:00' is the whole day.
CREATE TABLE absence_request_days (
  request_id TEXT NOT NULL REFERENCES absence_requests (id),
  day_date TEXT NOT NULL,
  starts_at TEXT NOT NULL CHECK (starts_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  ends_at TEXT NOT NULL CHECK (ends_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  minutes INTEGER NOT NULL CHECK (minutes > 0),
  CHECK (ends_at > starts_at),
  PRIMARY KEY (request_id, day_date)
) STRICT;

-- Append-only history. The id is the client's mutation id, so a replayed request finds its change.
CREATE TABLE absence_request_changes (
  id TEXT PRIMARY KEY,
  request_id TEXT NOT NULL REFERENCES absence_requests (id),
  action TEXT NOT NULL CHECK (action IN ('request', 'approve', 'refuse', 'cancel')),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  reason TEXT,
  version_after INTEGER NOT NULL,
  occurred_at TEXT NOT NULL
) STRICT;

CREATE INDEX absence_request_changes_request ON absence_request_changes (request_id);

-- An approved request becomes planning absences, one per day, so the shift checks apply.
ALTER TABLE absences ADD COLUMN request_id TEXT REFERENCES absence_requests (id);
CREATE INDEX absences_request ON absences (request_id) WHERE request_id IS NOT NULL;
