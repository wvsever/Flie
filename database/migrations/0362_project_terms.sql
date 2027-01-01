-- Migration 0362: the term of a contract with a private customer (BC97, ADR 0222 amendment of
-- 1 January 2027). What the office reads in its contract and agrees with the customer. The days
-- used and the end of the term are worked out in the browser as advice; neither is stored.
-- No personal data: only how long the works may take and which days the customer accepted as bad
-- weather. Deleted with the archived project (ADR 0012).
CREATE TABLE project_terms (
  project_id TEXT PRIMARY KEY REFERENCES projects (id) ON DELETE CASCADE,
  term_count INTEGER NOT NULL CHECK (term_count BETWEEN 1 AND 3650),
  term_unit TEXT NOT NULL CHECK (term_unit IN ('working', 'calendar')),
  -- 1 when the company works on Saturdays on this contract, so that they count.
  saturdays INTEGER NOT NULL CHECK (saturdays IN (0, 1)),
  start_on TEXT NOT NULL CHECK (start_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Days the customer added to the term, in the term's own unit.
  extra_days INTEGER NOT NULL CHECK (extra_days BETWEEN 0 AND 3650),
  completed_on TEXT CHECK (completed_on >= start_on
    AND completed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The bad-weather days the customer accepted, as a JSON list of days in order.
  accepted_days TEXT NOT NULL CHECK (json_valid(accepted_days)),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;
