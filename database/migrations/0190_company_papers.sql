-- Migration 0190: the company's own papers with an end or notice day, and the office year (BC67,
-- ADR 0137). No column names a person. Days are typed by the office; Flie knows no term.
CREATE TABLE company_papers (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('insurance', 'lease', 'recognition', 'contract', 'permit', 'other')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  -- The insurer, lessor or authority: a company or service.
  other_party TEXT CHECK (other_party IS NULL OR length(other_party) BETWEEN 1 AND 100),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  starts_on TEXT,
  -- Null: a paper without an end.
  ends_on TEXT CHECK (ends_on IS NULL OR starts_on IS NULL OR ends_on >= starts_on),
  -- The last day to give notice, as the paper says.
  notice_by TEXT CHECK (notice_by IS NULL OR ends_on IS NULL OR notice_by <= ends_on),
  kept_place TEXT CHECK (kept_place IS NULL OR length(kept_place) BETWEEN 1 AND 100),
  sent_to TEXT CHECK (sent_to IS NULL OR length(sent_to) BETWEEN 1 AND 160),
  sent_on TEXT,
  -- The day it stopped mattering: notice given, ended or no longer needed.
  closed_on TEXT,
  -- The paper this one renews. A renewed paper is not reminded of any more.
  replaces_id TEXT UNIQUE REFERENCES company_papers (id) ON DELETE SET NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (replaces_id IS NULL OR replaces_id <> id)
) STRICT;

-- Yearly tasks the company adds to the lines Flie lists.
CREATE TABLE office_tasks (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  -- The month and day it is due each year, when the office typed one.
  due_month INTEGER CHECK (due_month IS NULL OR due_month BETWEEN 1 AND 12),
  due_day INTEGER CHECK (due_day IS NULL OR due_day BETWEEN 1 AND 31),
  first_year INTEGER NOT NULL CHECK (first_year BETWEEN 2020 AND 2100),
  last_year INTEGER CHECK (last_year IS NULL OR last_year BETWEEN first_year AND 2100),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((due_month IS NULL) = (due_day IS NULL))
) STRICT;

-- What was done about a line in a year: one of Flie's own lines or one the company added.
CREATE TABLE office_ticks (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL CHECK (year BETWEEN 2020 AND 2100),
  line TEXT CHECK (line IS NULL OR line IN ('replacement-days', 'training-plan', 'action-plan',
    'prevention-report')),
  task_id TEXT REFERENCES office_tasks (id) ON DELETE CASCADE,
  outcome TEXT NOT NULL CHECK (outcome IN ('done', 'not-needed')),
  done_on TEXT NOT NULL,
  -- Where the proof is kept; never the proof itself.
  proof TEXT CHECK (proof IS NULL OR length(proof) BETWEEN 1 AND 160),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((line IS NULL) <> (task_id IS NULL)),
  UNIQUE (year, line),
  UNIQUE (year, task_id)
) STRICT;
CREATE INDEX office_ticks_task ON office_ticks (task_id);

-- The weekly e-mail with counts, a company choice that is off by default: one row per week it was
-- sent or tried, so a repeated run sends it once.
CREATE TABLE office_mails (
  id TEXT PRIMARY KEY,
  -- The Monday of the week.
  week_start TEXT NOT NULL UNIQUE,
  send_key TEXT NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('pending', 'sent', 'failed')),
  failure TEXT,
  provider TEXT,
  provider_message_id TEXT,
  attempts INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
