-- Migration 0166: what a payroll office needs beside hours, category and travel (BC35, ADR 0118),
-- as company choices, each off by default. An administrator records facts; Flie stores no rate and
-- no amount, and nothing reads them to refuse anything.
ALTER TABLE company_choices ADD COLUMN pay_special_work INTEGER NOT NULL DEFAULT 0
  CHECK (pay_special_work IN (0, 1));
ALTER TABLE company_choices ADD COLUMN pay_shift_hours INTEGER NOT NULL DEFAULT 0
  CHECK (pay_shift_hours IN (0, 1));
ALTER TABLE company_choices ADD COLUMN pay_own_tools INTEGER NOT NULL DEFAULT 0
  CHECK (pay_own_tools IN (0, 1));
ALTER TABLE company_choices ADD COLUMN pay_records_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN pay_records_changed_by TEXT REFERENCES users (id);

-- The time a worker spent on work for which PC 124 agreement 123049/CO/124 sets a supplement.
--   supplement: the kind of work, by its id in Flie's list of that agreement's supplements.
--   case_no: which of the cases the text names (such as the height), from 0.
-- Personal data: in the person's data export, deleted on erasure (ADR 0013) and with the approved
-- time records of its week (ADR 0012).
CREATE TABLE supplement_hours (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  work_date TEXT NOT NULL CHECK (work_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  supplement TEXT NOT NULL CHECK (length(supplement) BETWEEN 1 AND 40),
  case_no INTEGER NOT NULL CHECK (case_no BETWEEN 0 AND 9),
  minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 1440),
  created_at TEXT NOT NULL
) STRICT;

-- One total per worker, day and case.
CREATE UNIQUE INDEX supplement_hours_worker_date_kind
  ON supplement_hours (worker_id, work_date, supplement, case_no);
CREATE INDEX supplement_hours_date ON supplement_hours (work_date);
