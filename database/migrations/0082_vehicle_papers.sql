-- Migration 0082: a vehicle's papers, recorded by hand (BC45, ADR 0049). An administrator types
-- the "valid until" date of the periodic inspection certificate and, for a vehicle that needs
-- one, an exceptional-transport authorisation with its reference and category. A reference and
-- dates, never a copy of the document. Flie computes no inspection interval and no validity from
-- a category, checks nothing with an inspection station or road authority, and blocks no trip:
-- the Overview reminds the office and the Plan notes a planned vehicle whose certificate ended.
CREATE TABLE vehicle_papers (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id),
  kind TEXT NOT NULL CHECK (kind IN ('inspection-certificate', 'exceptional-transport')),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  -- The category an exceptional-transport authorisation states (1 to 4), as typed; never read.
  category INTEGER CHECK (category IS NULL OR category BETWEEN 1 AND 4),
  valid_until TEXT NOT NULL CHECK (valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (kind = 'exceptional-transport' OR category IS NULL)
) STRICT;

CREATE INDEX vehicle_papers_vehicle ON vehicle_papers (vehicle_id, valid_until);
