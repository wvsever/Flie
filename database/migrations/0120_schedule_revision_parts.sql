-- Migration 0120: large published plans in parts (F1, ADR 0011 amendment of 23 December 2026).
-- D1 holds at most 2 MB in one row, about 7,000 shifts as JSON. A published revision keeps its
-- first part in schedule_revisions.shifts, as before, and any further parts here, written in the
-- same transaction. Most plans need none. Immutable like the revision, and deleted with it.
CREATE TABLE schedule_revision_parts (
  revision_number INTEGER NOT NULL REFERENCES schedule_revisions (number),
  position INTEGER NOT NULL CHECK (position >= 2),
  shifts TEXT NOT NULL CHECK (json_valid(shifts)),
  PRIMARY KEY (revision_number, position)
) STRICT;
