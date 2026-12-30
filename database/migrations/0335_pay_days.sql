-- Migration 0335: the company's own pay days for social security, the stamps and VAT (BC105, ADR
-- 0231). A line in pay_lines switches one on, from a day; none is on by default. Flie knows the
-- days of a line, never an amount: the office types what the notice says.
CREATE TABLE pay_lines (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  line TEXT NOT NULL UNIQUE CHECK (line IN ('advance', 'balance', 'stamps', 'vat-month', 'vat-quarter')),
  first_on TEXT NOT NULL CHECK (first_on >= '2020-01-01'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- One pay day the office noted something about: an amount, a tick, or a day it typed itself
-- (an instalment of a payment plan, or another).
CREATE TABLE pay_days (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('advance', 'balance', 'stamps', 'vat-month', 'vat-quarter',
    'plan', 'other')),
  due_on TEXT NOT NULL,
  amount_cents INTEGER CHECK (amount_cents IS NULL OR amount_cents BETWEEN 0 AND 10000000000),
  -- Null while it is open.
  outcome TEXT CHECK (outcome IS NULL OR outcome IN ('done', 'not-needed')),
  done_on TEXT,
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 100),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((outcome IS NULL) = (done_on IS NULL))
) STRICT;
-- Two payment plans can share a day; a day of a line stands once.
CREATE UNIQUE INDEX pay_days_line ON pay_days (kind, due_on) WHERE kind NOT IN ('plan', 'other');
CREATE INDEX pay_days_due ON pay_days (due_on);
