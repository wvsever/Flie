-- Migration 0340: keeping the work rules up to date (BC108, ADR 0236): which contents the office
-- ticked, each change with its dates, and on which site a copy lies. Company data typed by an
-- administrator; nobody is named, and who was sick or who made a remark is not kept.
CREATE TABLE work_rules_items (
  id TEXT PRIMARY KEY,
  -- An item of the browser's list, 'works-council', or 'review' for the last look at the whole.
  item TEXT NOT NULL UNIQUE CHECK (length(item) BETWEEN 1 AND 40),
  answer TEXT NOT NULL CHECK (answer IN ('yes', 'no', 'not-needed')),
  checked_on TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE work_rules_changes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  -- 'posting' waits fifteen days (art. 12); 'exempt' does not (art. 14).
  procedure TEXT NOT NULL CHECK (procedure IN ('posting', 'exempt')),
  posted_on TEXT,
  -- Whether a worker made a remark; NULL is not known yet.
  remarks TEXT CHECK (remarks IS NULL OR remarks IN ('yes', 'no')),
  -- Typed for an exempt change, or once remarks were settled.
  starts_on TEXT,
  -- The copy to the inspectorate, and the day every worker had one.
  sent_on TEXT,
  handed_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (posted_on IS NOT NULL OR starts_on IS NOT NULL)
) STRICT;

CREATE TABLE work_rules_copies (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL UNIQUE REFERENCES worksites (id) ON DELETE CASCADE,
  placed_on TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
