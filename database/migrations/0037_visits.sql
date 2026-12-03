-- Migration 0037: visits the office confirms to a customer, and "I can't be there" (BC18, ADR 0029).
-- A visit is not derived from the published plan, so internal reshuffles never reach the customer.
-- The date is a local date (YYYY-MM-DD) in the worksite's time zone; the window is part of a day.
CREATE TABLE visits (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  visit_date TEXT NOT NULL CHECK (length(visit_date) = 10),
  time_window TEXT NOT NULL CHECK (time_window IN ('morning', 'afternoon', 'day')),
  state TEXT NOT NULL CHECK (state IN ('planned', 'confirmed', 'done', 'cancelled')),
  prepare_note TEXT CHECK (prepare_note IS NULL OR length(prepare_note) BETWEEN 1 AND 500),
  -- The date and window before the latest move; both or neither.
  moved_from_date TEXT CHECK (moved_from_date IS NULL OR length(moved_from_date) = 10),
  moved_from_window TEXT CHECK (
    moved_from_window IS NULL OR moved_from_window IN ('morning', 'afternoon', 'day')
  ),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((moved_from_date IS NULL) = (moved_from_window IS NULL))
) STRICT;

CREATE INDEX visits_project ON visits (project_id, visit_date);
CREATE INDEX visits_worksite ON visits (worksite_id, visit_date);

-- Append-only history. The id is the client's mutation id (the visit id for 'create'), so a
-- replayed request finds its change. Before and after values let the office read every move.
CREATE TABLE visit_changes (
  id TEXT PRIMARY KEY,
  visit_id TEXT NOT NULL REFERENCES visits (id),
  action TEXT NOT NULL CHECK (
    action IN ('create', 'confirm', 'move', 'editNote', 'done', 'cancel')
  ),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  version_after INTEGER NOT NULL CHECK (version_after >= 1),
  state_before TEXT CHECK (
    state_before IS NULL OR state_before IN ('planned', 'confirmed', 'done', 'cancelled')
  ),
  state_after TEXT NOT NULL CHECK (state_after IN ('planned', 'confirmed', 'done', 'cancelled')),
  date_before TEXT,
  window_before TEXT CHECK (
    window_before IS NULL OR window_before IN ('morning', 'afternoon', 'day')
  ),
  date_after TEXT NOT NULL,
  window_after TEXT NOT NULL CHECK (window_after IN ('morning', 'afternoon', 'day')),
  note_after TEXT CHECK (note_after IS NULL OR length(note_after) <= 500),
  occurred_at TEXT NOT NULL
) STRICT;

CREATE INDEX visit_changes_visit ON visit_changes (visit_id, version_after);

-- "I can't be there": a customer's note on a confirmed visit. The visit never changes by itself;
-- the office reads the flag and resolves it. One open flag per customer per visit.
CREATE TABLE visit_flags (
  id TEXT PRIMARY KEY,
  visit_id TEXT NOT NULL REFERENCES visits (id),
  customer_id TEXT NOT NULL REFERENCES customers (id),
  note TEXT NOT NULL CHECK (length(note) BETWEEN 1 AND 500),
  created_at TEXT NOT NULL,
  resolved_at TEXT,
  resolved_by TEXT REFERENCES users (id),
  -- The office's mutation id for resolving, so a repeated request finds its result.
  resolve_mutation_id TEXT UNIQUE,
  CHECK ((resolved_at IS NULL) = (resolved_by IS NULL)),
  CHECK ((resolved_at IS NULL) = (resolve_mutation_id IS NULL))
) STRICT;

CREATE UNIQUE INDEX visit_flags_open ON visit_flags (visit_id, customer_id)
  WHERE resolved_at IS NULL;
CREATE INDEX visit_flags_visit ON visit_flags (visit_id, created_at);
CREATE INDEX visit_flags_customer ON visit_flags (customer_id);
