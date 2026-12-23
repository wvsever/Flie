-- Migration 0131: the wage category of a manual worker, from a date (BC35, ADR 0077). The employer
-- decides it (PC 124 agreement of 12 June 2014 on worker categories, art. 12); an administrator
-- records it, and the payroll file repeats it on the worker's lines. No wage is stored, and
-- nothing reads it to refuse anything.
--   category: 'I' to 'IV' as in arts. 4 to 9, or 'foreman' (meestergast, art. 13); null records that
--     from this date the company states none.
--   crew_leader: 1 for a ploegbaas (art. 14), who keeps a category of their own.
-- Personal data: in the person's data export, deleted on erasure (ADR 0013) and with a former
-- worker (ADR 0012).
CREATE TABLE wage_categories (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  category TEXT CHECK (category IN ('I', 'I-A', 'II', 'II-A', 'III', 'IV', 'foreman')),
  crew_leader INTEGER NOT NULL DEFAULT 0 CHECK (crew_leader IN (0, 1)),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL,
  CHECK (crew_leader = 0 OR (category IS NOT NULL AND category <> 'foreman'))
) STRICT;

-- One value per worker and start date.
CREATE UNIQUE INDEX wage_categories_worker_start ON wage_categories (worker_id, starts_on);
