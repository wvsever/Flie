-- Migration 0176: team work on site (BC51, ADR 0125), as a company choice that is off by default.
-- For the wage-tax exemption of art. 275/5, § 5 of the Income Tax Code 1992 the law asks for a list
-- per month and worker. Being on a site at the same time does not show team work (Antwerp Court of
-- Appeal, 6 May 2025, 2023/AR/1570), so an administrator confirms each team and its shared task.
--   outcome: 'team' (they worked together on the task), 'separate' (they did not) or 'unsure'.
--     Only 'team' counts, and only as far as the members' weeks are approved.
--   partner: someone in the team without hours in Flie: the manager or a self-employed person who
--     works with their own worker ('manager'), or a subcontractor's worker ('subcontractor').
--   learner: a student or a learner in alternating training, who does not make the two.
-- Personal data: in the person's data export, deleted on erasure (ADR 0013) and with the approved
-- time records of its week (ADR 0012). No wage, tax or amount is stored.
CREATE TABLE team_work_days (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  work_date TEXT NOT NULL CHECK (work_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  outcome TEXT NOT NULL CHECK (outcome IN ('team', 'separate', 'unsure')),
  task TEXT CHECK (length(task) BETWEEN 1 AND 200),
  partner TEXT CHECK (partner IN ('manager', 'subcontractor')),
  confirmed_by TEXT NOT NULL REFERENCES users (id),
  confirmed_at TEXT NOT NULL,
  -- A confirmed team says what it did together.
  CHECK (outcome <> 'team' OR task IS NOT NULL)
) STRICT;
CREATE INDEX team_work_days_date ON team_work_days (work_date, worksite_id);

CREATE TABLE team_work_members (
  team_work_id TEXT NOT NULL REFERENCES team_work_days (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 1440),
  learner INTEGER NOT NULL DEFAULT 0 CHECK (learner IN (0, 1)),
  PRIMARY KEY (team_work_id, worker_id)
) STRICT;
CREATE INDEX team_work_members_worker ON team_work_members (worker_id);

ALTER TABLE company_choices ADD COLUMN team_work INTEGER NOT NULL DEFAULT 0
  CHECK (team_work IN (0, 1));
ALTER TABLE company_choices ADD COLUMN team_work_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN team_work_changed_by TEXT REFERENCES users (id);
