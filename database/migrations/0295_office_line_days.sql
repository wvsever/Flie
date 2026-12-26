-- Migration 0295: the day a company chooses for one of Flie's own yearly lines (BC67, ADR 0137
-- amendment of 26 December 2026), so that it is reminded of like the company's own lines. Flie
-- proposes no day: it does not know which of the lines the company owes. No row means no day.
CREATE TABLE office_line_days (
  id TEXT PRIMARY KEY,
  line TEXT NOT NULL UNIQUE CHECK (line IN ('replacement-days', 'training-plan', 'action-plan',
    'prevention-report')),
  due_month INTEGER NOT NULL CHECK (due_month BETWEEN 1 AND 12),
  due_day INTEGER NOT NULL CHECK (due_day BETWEEN 1 AND 31),
  -- The first year it counts for, so that a day chosen late says nothing about earlier years.
  first_year INTEGER NOT NULL CHECK (first_year BETWEEN 2020 AND 2100),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
