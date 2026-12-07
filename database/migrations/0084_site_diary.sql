-- Migration 0084: the site diary's own entry per site and day (BC7 first slice, ADR 0051).
-- The diary page assembles hours, crew, work orders, photos and snags in the browser from records
-- Flie already keeps; only what nothing else records is stored here: the day's weather, picked
-- from a fixed list, and a short note by the site's supervisor or the office. One row per site
-- and day, changed under an optimistic version. Names are never copied: the author is a member id.
CREATE TABLE site_diary_entries (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  -- The local date in the company's time zone the entry describes.
  diary_date TEXT NOT NULL CHECK (length(diary_date) = 10),
  -- NULL while nobody recorded the weather.
  weather TEXT CHECK (weather IN ('dry', 'rain', 'wind', 'frost', 'snow', 'heat')),
  note TEXT NOT NULL DEFAULT '' CHECK (length(note) <= 1000),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  -- The member who last changed it, and when Flie received the change.
  updated_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (worksite_id, diary_date)
) STRICT;

-- Plan retention deletes entries by their day; the site's unique index serves the page.
CREATE INDEX site_diary_entries_date ON site_diary_entries (diary_date);
CREATE INDEX site_diary_entries_author ON site_diary_entries (updated_by);
