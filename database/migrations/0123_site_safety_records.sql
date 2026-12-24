-- Migration 0123: references to a site's risk assessments and the toolbox talks held there (BC37,
-- from BC8, ADR 0089). What it was about, the day and where the office keeps it: never a copy, an
-- attendance list or a person's name. A line is corrected by removing it and recording it again.
-- Site data, deleted with its site under ended-record retention.
CREATE TABLE site_safety_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN ('risk-assessment', 'toolbox-talk')),
  subject TEXT NOT NULL CHECK (length(subject) BETWEEN 1 AND 120),
  -- Where the office keeps it, such as a file number.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  -- The day the assessment was made or the talk was held.
  done_on TEXT NOT NULL CHECK (done_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- When the company itself wants to look at an assessment again; Flie sets no period.
  review_on TEXT CHECK (review_on IS NULL OR (kind = 'risk-assessment'
    AND review_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND review_on >= done_on)),
  -- When Flie received it, shown beside the day it is about.
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX site_safety_records_worksite ON site_safety_records (worksite_id, done_on);
