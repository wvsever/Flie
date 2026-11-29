-- Migration 0005: weekly timesheet approval (ticket T3).
-- A timesheet row exists once a week is submitted or approved. Approval is
-- bound to the revision of the underlying events and keeps a snapshot, so an
-- export is reproducible and later corrections cannot change approved totals.

CREATE TABLE timesheets (
  worker_id TEXT NOT NULL REFERENCES workers (id),
  week_start TEXT NOT NULL CHECK (week_start GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  state TEXT NOT NULL CHECK (state IN ('draft', 'submitted', 'approved')),
  revision TEXT NOT NULL,
  submitted_at TEXT,
  approved_by TEXT REFERENCES users (id),
  approved_at TEXT,
  -- JSON snapshot of the approved totals; the source of exports.
  snapshot TEXT CHECK (snapshot IS NULL OR json_valid(snapshot)),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (worker_id, week_start)
) STRICT;

CREATE INDEX timesheets_week ON timesheets (week_start, state);
