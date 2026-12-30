-- Migration 0336: what the office arranged when the company neared 20 or 50 people (BC115, ADR
-- 0232), only while the company choice headcountNotice is on. The number of people itself is
-- estimated from the engagements each time and never stored.
CREATE TABLE headcount_ticks (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  line TEXT NOT NULL UNIQUE CHECK (line IN ('own-adviser', 'disconnection', 'committee', 'adviser-course')),
  outcome TEXT NOT NULL CHECK (outcome IN ('done', 'not-needed')),
  done_on TEXT NOT NULL,
  -- Who was asked or where the paper is; never a name.
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 160),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
