-- Migration 0155: the contractor's own asbestos check before a job, and a find during it (BC48,
-- ADR 0096; Code of well-being at work, art. VI.3-10). Records and advice only: Flie identifies no
-- material, sends nothing and stops no plan and no time record.

-- What the office knows about one work order. No row: nobody looked at it yet.
CREATE TABLE work_order_asbestos (
  work_order_id TEXT PRIMARY KEY REFERENCES work_orders (id),
  --   inventory: the customer's inventory was received.
  --   identified: an earlier identification or a laboratory result is used.
  --   none-suspect: no suspect material is touched in this job.
  --   no-existing: the job touches nothing that already stood there.
  --   doubt: nobody is sure.
  -- Null: an earlier answer was taken back.
  answer TEXT CHECK (
    answer IS NULL OR answer IN ('inventory', 'identified', 'none-suspect', 'no-existing', 'doubt')
  ),
  answered_on TEXT CHECK (answered_on IS NULL OR length(answered_on) = 10),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 200),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL,
  CHECK ((answer IS NULL) = (answered_on IS NULL)),
  CHECK (answer IS NOT NULL OR reference IS NULL)
) STRICT;

-- A finding on site is a cable or pipe (ADR 0066) or material that may hold asbestos. The second
-- keeps installation 'unknown' and situation 'not-on-plan', which say nothing about it.
ALTER TABLE ground_findings ADD COLUMN subject TEXT NOT NULL DEFAULT 'ground'
  CHECK (subject IN ('ground', 'asbestos'));

-- What followed a suspect material: the analysis, and the decision to resume, both typed by the
-- office. Who the office told, and when, stays on the finding.
CREATE TABLE asbestos_finding_outcomes (
  finding_id TEXT PRIMARY KEY REFERENCES ground_findings (id),
  result TEXT CHECK (result IS NULL OR result IN ('asbestos', 'not-in-sample')),
  result_on TEXT CHECK (result_on IS NULL OR length(result_on) = 10),
  result_reference TEXT CHECK (
    result_reference IS NULL OR length(result_reference) BETWEEN 1 AND 200
  ),
  restart_on TEXT CHECK (restart_on IS NULL OR length(restart_on) = 10),
  -- A role or an organisation, never a person's name.
  restart_by TEXT CHECK (restart_by IS NULL OR length(restart_by) BETWEEN 1 AND 200),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL,
  CHECK ((result IS NULL) = (result_on IS NULL)),
  CHECK (result IS NOT NULL OR result_reference IS NULL),
  CHECK ((restart_on IS NULL) = (restart_by IS NULL))
) STRICT;

-- Company choices added from here on (ADR 0045, amendment of 24 December 2026). company_choices has
-- 81 columns and D1 allows 100 a table, so a new choice is a row here, not columns there. A choice
-- without a row has its default. The API's field name and card name are the keys; the server checks
-- the values before it writes them. Both follow the version of the row in company_choices.
CREATE TABLE company_choice_values (
  name TEXT PRIMARY KEY CHECK (length(name) BETWEEN 1 AND 60),
  -- A yes or no as 1 or 0, a number or a text; null for an answer taken back.
  value ANY
) STRICT;
CREATE TABLE company_choice_cards (
  card TEXT PRIMARY KEY CHECK (length(card) BETWEEN 1 AND 60),
  changed_at TEXT NOT NULL,
  changed_by TEXT REFERENCES users (id)
) STRICT;
