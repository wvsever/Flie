-- Migration 0004: internal time events and site-link corrections (ticket T1).
-- Events are immutable. A pending site is linked by a correction row, never
-- by editing the event. This is internal timekeeping, not statutory attendance.

CREATE TABLE time_events (
  -- Client-generated mutation UUID; a replay of the same id returns the original outcome.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  sequence INTEGER NOT NULL CHECK (sequence >= 1),
  event_type TEXT NOT NULL CHECK (event_type IN ('start', 'break', 'resume', 'stop')),
  occurred_at TEXT NOT NULL,
  received_at TEXT NOT NULL,
  worksite_id TEXT REFERENCES worksites (id),
  source TEXT NOT NULL DEFAULT 'app' CHECK (source IN ('app')),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  UNIQUE (worker_id, sequence)
) STRICT;

CREATE INDEX time_events_worker_time ON time_events (worker_id, occurred_at);

CREATE TABLE time_corrections (
  -- Client-generated mutation UUID, as for events.
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES time_events (id),
  kind TEXT NOT NULL CHECK (kind IN ('link-site')),
  worksite_id TEXT REFERENCES worksites (id),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  reason TEXT NOT NULL DEFAULT '' CHECK (length(reason) <= 500),
  created_at TEXT NOT NULL,
  -- A pending site is linked once; changing it again is a supervisor correction (T3).
  UNIQUE (event_id, kind)
) STRICT;
