-- Migration 0100: economic unemployment on the plan, per worker (BC42 Part B, ADR 0064, accepted
-- by the owner on 16 December 2026, D-8decdb08-01de-49df-bb37-6c2b38d7e1bf).
--
-- 1. The absence kind: a planned absence may be a day of "no work, economic reasons". Supervisors
--    set it for the workers of the sites they supervise, administrators for anyone; the worker's
--    screens do not change. Existing absences are 'other'. Kept and deleted with the plan.
ALTER TABLE absences ADD COLUMN kind TEXT NOT NULL DEFAULT 'other'
  CHECK (kind IN ('other', 'economic_unemployment'));

-- 2. The notice record, as the office states it: Flie never claims a notice was given or an RVA
--    message received. The id is chosen by the browser, so a repeated request is recognised.
--    Kept with the plan's retention period after its last day; on erasure a worker is unlinked,
--    and a letter that named only them goes.
CREATE TABLE economic_unemployment_notices (
  id TEXT PRIMARY KEY,
  -- Full suspension or partial work (royal decree of 30 July 2010, art. 2).
  kind TEXT NOT NULL CHECK (kind IN ('full', 'partial')),
  first_day TEXT NOT NULL CHECK (first_day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  last_day TEXT NOT NULL CHECK (
    last_day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND last_day >= first_day),
  -- A posting for a site or for the company, or a letter per worker (art. 2).
  form TEXT NOT NULL CHECK (form IN ('posting_site', 'posting_company', 'letter')),
  worksite_id TEXT REFERENCES worksites (id),
  -- The day the office states the notice was given; NULL until it says so.
  notice_date TEXT CHECK (
    notice_date IS NULL OR notice_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The RVA's unique communication number and its date, typed by the office (royal decree of
  -- 14 November 2011, arts. 2 and 3); never checked with the RVA.
  rva_number TEXT CHECK (rva_number IS NULL OR length(rva_number) BETWEEN 1 AND 40),
  rva_date TEXT CHECK (
    rva_date IS NULL OR rva_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((form = 'posting_site') = (worksite_id IS NOT NULL))
) STRICT;

CREATE INDEX economic_unemployment_notices_last_day ON economic_unemployment_notices (last_day);

-- The workers a notice concerns.
CREATE TABLE economic_unemployment_notice_workers (
  notice_id TEXT NOT NULL REFERENCES economic_unemployment_notices (id),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  PRIMARY KEY (notice_id, worker_id)
) STRICT;

CREATE INDEX economic_unemployment_notice_workers_worker
  ON economic_unemployment_notice_workers (worker_id);
