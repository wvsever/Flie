-- Migration 0110: the first-aid card on the worker's phone (BC44, ADR 0065 amendment of 23 December
-- 2026). The administrator switches it on under Settings, Company choices; off by default.
--   worker_first_aid: Today shows the company's first-aid card to everyone with a worker record.
ALTER TABLE company_choices ADD COLUMN worker_first_aid INTEGER NOT NULL DEFAULT 0
  CHECK (worker_first_aid IN (0, 1));

-- What the card says, as the administrator typed it: one row at most, each text optional ('').
--   reach: where or how the people who give first aid can be reached.
--   box_place: where the first-aid box is.
--   prevention: the prevention advisers' contacts.
--   work_rules_place: where the work rules can be read.
CREATE TABLE first_aid_card (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  reach TEXT NOT NULL CHECK (length(reach) <= 300),
  box_place TEXT NOT NULL CHECK (length(box_place) <= 300),
  prevention TEXT NOT NULL CHECK (length(prevention) <= 300),
  work_rules_place TEXT NOT NULL CHECK (length(work_rules_place) <= 300),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;

-- Who gives first aid: a link to the worker, so the name is read when shown and goes with the
-- person. Erasure and the retention run delete the row.
CREATE TABLE first_aid_card_workers (
  worker_id TEXT PRIMARY KEY REFERENCES workers (id),
  position INTEGER NOT NULL CHECK (position BETWEEN 0 AND 19)
) STRICT;
