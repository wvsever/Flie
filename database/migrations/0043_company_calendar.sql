-- Migration 0043: the company's calendar of days off in planning (BC12, ADR 0032).
-- Public holidays, the sector's collective rest days and the building holiday, each a range of
-- local dates with the name the company gives it and where its dates come from. The project ships
-- no dates: an administrator enters each year's days by hand or from a file. No personal data.
CREATE TABLE calendar_entries (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('public-holiday', 'rest-day', 'building-holiday')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT NOT NULL CHECK (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND ends_on >= starts_on),
  -- Where the dates come from: the company's own decision or a published source a person named.
  origin TEXT NOT NULL CHECK (length(origin) BETWEEN 1 AND 200),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX calendar_entries_dates ON calendar_entries (starts_on, ends_on);

-- A shift planned on a day off carries the reason the administrator gave for it. Null when the
-- day was not off when the shift was planned; the calendar may change afterwards.
ALTER TABLE shifts ADD COLUMN day_off_reason TEXT
  CHECK (day_off_reason IS NULL OR length(day_off_reason) BETWEEN 1 AND 200);
