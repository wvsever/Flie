-- Migration 0169: the company's log of privacy requests and data incidents (BC63, ADR 0119), as a
-- company choice, off by default. Dates and what the office decided; Flie notifies nobody.
--   request: someone asked for their data, a correction, erasure and so on (GDPR arts. 15 to 21).
--     worker_id when they are in Flie, otherwise who as typed.
--   incident: a personal data breach (arts. 33 and 34); authority says whether the authority was
--     notified, or why not.
-- Personal data: a request is in the worker's data export; erasure clears who and note of theirs
-- and keeps the dates (ADR 0013). A closed line goes after the company's own number of years.
ALTER TABLE company_choices ADD COLUMN privacy_log INTEGER NOT NULL DEFAULT 0
  CHECK (privacy_log IN (0, 1));
ALTER TABLE company_choices ADD COLUMN privacy_log_years INTEGER NOT NULL DEFAULT 5
  CHECK (privacy_log_years BETWEEN 1 AND 30);
ALTER TABLE company_choices ADD COLUMN privacy_log_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN privacy_log_changed_by TEXT REFERENCES users (id);

CREATE TABLE privacy_log (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('request', 'incident')),
  -- A request's day of receipt.
  received_on TEXT CHECK (received_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  request_type TEXT CHECK (request_type IN (
    'access', 'rectification', 'erasure', 'restriction', 'portability', 'objection', 'other')),
  worker_id TEXT REFERENCES workers (id),
  who TEXT CHECK (length(who) BETWEEN 1 AND 160),
  extended INTEGER NOT NULL DEFAULT 0 CHECK (extended IN (0, 1)),
  -- The instant the company became aware of an incident.
  noticed_at TEXT,
  authority TEXT CHECK (authority IN ('open', 'notified', 'not-needed')),
  authority_at TEXT,
  people_told_on TEXT CHECK (people_told_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  note TEXT CHECK (length(note) BETWEEN 1 AND 2000),
  closed_on TEXT CHECK (closed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (
    (kind = 'request' AND received_on IS NOT NULL AND request_type IS NOT NULL
      AND noticed_at IS NULL AND authority IS NULL AND people_told_on IS NULL)
    OR (kind = 'incident' AND noticed_at IS NOT NULL AND authority IS NOT NULL
      AND received_on IS NULL AND request_type IS NULL AND worker_id IS NULL AND who IS NULL
      AND extended = 0)),
  CHECK ((authority IS 'notified') = (authority_at IS NOT NULL)),
  CHECK (worker_id IS NULL OR who IS NULL)
) STRICT;

CREATE INDEX privacy_log_worker ON privacy_log (worker_id);
CREATE INDEX privacy_log_closed ON privacy_log (closed_on);
