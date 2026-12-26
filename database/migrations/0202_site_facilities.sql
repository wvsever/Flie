-- Migration 0202: who provides the toilets, washing place, canteen and first aid on a site (BC80,
-- ADR 0149). One card per site, for the office: no person is named, and the numbers themselves are
-- worked out in the browser from the plan, never stored.
CREATE TABLE site_facilities (
  -- The card goes with its site.
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id) ON DELETE CASCADE,
  -- People of other companies on the site together with the crew, as the office counts them.
  other_workers INTEGER CHECK (other_workers IS NULL OR other_workers BETWEEN 0 AND 999),
  -- Whether the work is of a kind the sector agreement asks showers for; empty while not known.
  shower_work TEXT CHECK (shower_work IS NULL OR shower_work IN ('yes', 'no')),
  toilets_by TEXT CHECK (toilets_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other')),
  toilets_from TEXT CHECK (toilets_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  toilets_paper TEXT CHECK (length(toilets_paper) BETWEEN 1 AND 120),
  urinals_by TEXT CHECK (urinals_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other')),
  urinals_from TEXT CHECK (urinals_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  urinals_paper TEXT CHECK (length(urinals_paper) BETWEEN 1 AND 120),
  taps_by TEXT CHECK (taps_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other')),
  taps_from TEXT CHECK (taps_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  taps_paper TEXT CHECK (length(taps_paper) BETWEEN 1 AND 120),
  showers_by TEXT CHECK (showers_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other')),
  showers_from TEXT CHECK (showers_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  showers_paper TEXT CHECK (length(showers_paper) BETWEEN 1 AND 120),
  canteen_by TEXT CHECK (canteen_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other')),
  canteen_from TEXT CHECK (canteen_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  canteen_paper TEXT CHECK (length(canteen_paper) BETWEEN 1 AND 120),
  first_aid_by TEXT CHECK (first_aid_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other')),
  first_aid_from TEXT CHECK (first_aid_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  first_aid_paper TEXT CHECK (length(first_aid_paper) BETWEEN 1 AND 120),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX site_facilities_updated ON site_facilities (updated_at);
