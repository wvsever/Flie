-- F1 first slice: work orders per worksite. See docs/adr/0009-work-orders.md.
-- A draft has no assignee; every later state has one.
CREATE TABLE work_orders (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  description TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 2000),
  planned_on TEXT NOT NULL,
  assignee_worker_id TEXT REFERENCES workers (id),
  state TEXT NOT NULL CHECK (state IN ('draft', 'assigned', 'in-progress', 'completed', 'accepted')),
  completion_note TEXT CHECK (completion_note IS NULL OR length(completion_note) <= 2000),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((state = 'draft') = (assignee_worker_id IS NULL))
) STRICT;

CREATE INDEX work_orders_site ON work_orders (worksite_id, planned_on);
CREATE INDEX work_orders_assignee ON work_orders (assignee_worker_id, planned_on);

-- Append-only history. The id is the client's mutation id, so a replayed request finds its change.
CREATE TABLE work_order_changes (
  id TEXT PRIMARY KEY,
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  action TEXT NOT NULL CHECK (action IN ('create', 'edit', 'assign', 'start', 'complete', 'accept', 'return')),
  actor_user_id TEXT NOT NULL REFERENCES users (id),
  version_after INTEGER NOT NULL,
  note TEXT,
  occurred_at TEXT NOT NULL
) STRICT;

CREATE INDEX work_order_changes_order ON work_order_changes (work_order_id, version_after);
