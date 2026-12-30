-- Migration 0337: the fire prevention file of an own building (BC120, ADR 0233): where each of its
-- parts is, and the evacuation exercises held. A report counts people and names nobody. The yearly
-- checks are lines of premise_checks (0334).
CREATE TABLE fire_parts (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  premise_id TEXT NOT NULL REFERENCES own_premises (id) ON DELETE CASCADE,
  -- The eleven parts of art. III.3-24 of the Code on well-being at work, in its order.
  part TEXT NOT NULL CHECK (part IN ('risk-analysis', 'fire-service', 'procedures',
    'evacuation-plan', 'intervention-file', 'exercise-findings', 'equipment-list', 'check-days',
    'derogations', 'advice', 'information')),
  kept_place TEXT CHECK (kept_place IS NULL OR length(kept_place) BETWEEN 1 AND 160),
  updated_on TEXT,
  -- Why the part does not concern this building; it then leaves the list.
  not_for_us TEXT CHECK (not_for_us IS NULL OR length(not_for_us) BETWEEN 1 AND 200),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (premise_id, part),
  CHECK ((not_for_us IS NULL) = (kept_place IS NOT NULL)),
  CHECK (not_for_us IS NULL OR updated_on IS NULL)
) STRICT;

CREATE TABLE fire_drills (
  id TEXT PRIMARY KEY,
  premise_id TEXT NOT NULL REFERENCES own_premises (id) ON DELETE CASCADE,
  held_on TEXT NOT NULL,
  minutes INTEGER CHECK (minutes IS NULL OR minutes BETWEEN 0 AND 600),
  people INTEGER CHECK (people IS NULL OR people BETWEEN 0 AND 9999),
  findings TEXT CHECK (findings IS NULL OR length(findings) BETWEEN 1 AND 1500),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX fire_drills_premise ON fire_drills (premise_id, held_on);
