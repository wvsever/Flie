-- Migration 0076: the company's working-time arrangements (BC22, ADR 0044 amendment of
-- 6 December 2026). Dated choices that change the wording of the working-time notes, never the
-- hours: the company's normal week, a 9-hour day under art. 20, § 1 of the Labour Act, and a
-- worker's voluntary overtime agreement (art. 25bis) or Saturday agreement (royal decree no. 213,
-- art. 7, § 2). Added and removed by administrators, each with an audit event; no upload, only
-- where the document is kept.
CREATE TABLE working_time_arrangements (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('normal-week', 'nine-hour-day', 'overtime-agreement',
    'saturday-agreement')),
  -- A worker's own agreement; null for the company's choices.
  worker_id TEXT REFERENCES workers (id),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Null while it runs with no end date.
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND ends_on >= starts_on)),
  -- The company's normal week in minutes, below the Act's 40 hours; only for 'normal-week'.
  weekly_minutes INTEGER CHECK (weekly_minutes IS NULL OR weekly_minutes BETWEEN 60 AND 2399),
  -- Where the signed document or the work rules are kept, as a person named it; optional.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 160),
  created_at TEXT NOT NULL,
  CHECK ((kind IN ('overtime-agreement', 'saturday-agreement')) = (worker_id IS NOT NULL)),
  CHECK ((kind = 'normal-week') = (weekly_minutes IS NOT NULL))
) STRICT;

CREATE INDEX working_time_arrangements_worker ON working_time_arrangements (worker_id);
