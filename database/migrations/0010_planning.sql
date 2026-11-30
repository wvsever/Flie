-- F1 planning: draft shifts and absences that administrators edit freely, and
-- published schedule revisions that workers see. A revision is immutable: it
-- holds the shifts from its publication date on, as JSON, so a worker's view
-- and the change since the previous revision come from one row each.
CREATE TABLE shifts (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  shift_date TEXT NOT NULL,
  starts_at TEXT NOT NULL CHECK (starts_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  ends_at TEXT NOT NULL CHECK (ends_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  note TEXT NOT NULL DEFAULT '' CHECK (length(note) <= 500),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  CHECK (ends_at > starts_at)
) STRICT;

CREATE INDEX shifts_date ON shifts (shift_date, worker_id);

CREATE TABLE absences (
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  absence_date TEXT NOT NULL,
  starts_at TEXT NOT NULL CHECK (starts_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  ends_at TEXT NOT NULL CHECK (ends_at GLOB '[0-2][0-9]:[0-5][0-9]'),
  reason TEXT NOT NULL DEFAULT '' CHECK (length(reason) <= 200),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  CHECK (ends_at > starts_at)
) STRICT;

CREATE INDEX absences_date ON absences (absence_date, worker_id);

CREATE TABLE schedule_revisions (
  number INTEGER PRIMARY KEY,
  -- The client's mutation id, so a repeated publish returns the same revision.
  mutation_id TEXT NOT NULL UNIQUE,
  published_by TEXT NOT NULL REFERENCES users (id),
  published_at TEXT NOT NULL,
  from_date TEXT NOT NULL,
  shifts TEXT NOT NULL CHECK (json_valid(shifts))
) STRICT;
