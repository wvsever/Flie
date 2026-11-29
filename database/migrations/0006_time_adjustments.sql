-- Migration 0006: reviewer corrections to internal time (ticket T3).
-- An adjustment adds a missing event or voids a mistaken one, with a reason.
-- Raw events stay unchanged; the effective timeline applies adjustments.

CREATE TABLE time_adjustments (
  -- Client-generated mutation UUID, so a retried correction is a replay.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('add', 'void')),
  event_type TEXT CHECK (event_type IS NULL OR event_type IN ('start', 'break', 'resume', 'stop')),
  occurred_at TEXT NOT NULL,
  worksite_id TEXT REFERENCES worksites (id),
  target_event_id TEXT REFERENCES time_events (id),
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 3 AND 500),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  CHECK ((kind = 'add' AND event_type IS NOT NULL AND target_event_id IS NULL)
      OR (kind = 'void' AND event_type IS NULL AND target_event_id IS NOT NULL))
) STRICT;

CREATE INDEX time_adjustments_worker_time ON time_adjustments (worker_id, occurred_at);
-- An event is voided at most once.
CREATE UNIQUE INDEX time_adjustments_void_once ON time_adjustments (target_event_id) WHERE kind = 'void';
