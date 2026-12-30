-- Migration 0325: the term of a public works contract (BC97 and BC117, ADRs 0221 and 0222).
-- What the office reads in the contract documents and agrees with the authority. A fact nobody
-- typed is null. The days used, the end of the term, the estimate of a fine and the rights when
-- the authority is late are worked out in the browser as advice; none is stored.
-- No personal data: only whether the site stood still. Deleted with its contract, and so with the
-- archived project (ADR 0012).
CREATE TABLE public_terms (
  project_id TEXT PRIMARY KEY REFERENCES public_contracts (project_id) ON DELETE CASCADE,
  term_count INTEGER CHECK (term_count BETWEEN 1 AND 3650),
  term_unit TEXT CHECK (term_unit IN ('working', 'calendar')),
  -- 1 when the company works on Saturdays on this contract, so that they count.
  saturdays INTEGER NOT NULL CHECK (saturdays IN (0, 1)),
  start_letter_on TEXT CHECK (start_letter_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  start_on TEXT CHECK (start_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- 1 when the documents say that special techniques or materials are used, which gives works of
  -- class 5 or lower the longer period too (art. 76, § 2, 3°); null when nobody knows.
  large_works INTEGER CHECK (large_works IN (0, 1)),
  -- 1 when the term was an award criterion: the documents then set the fines (art. 86, § 2).
  term_criterion INTEGER NOT NULL CHECK (term_criterion IN (0, 1)),
  -- Days the authority added to the term in writing, in the term's own unit.
  extra_days INTEGER NOT NULL CHECK (extra_days BETWEEN 0 AND 3650),
  balance_paid_on TEXT CHECK (balance_paid_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The bad-weather days the authority accepted, as a JSON list of days in order.
  accepted_days TEXT NOT NULL CHECK (json_valid(accepted_days)),
  -- Each stop the authority ordered, as a JSON list of {from, restartedOn} in order.
  stoppages TEXT NOT NULL CHECK (json_valid(stoppages)),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  CHECK ((term_count IS NULL) = (term_unit IS NULL))
) STRICT;
