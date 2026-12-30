-- Migration 0350: the temporary electricity connection of a site (BC112, ADR 0247), a company
-- choice that is off by default. Company data: no person has a field. It goes with its site.
CREATE TABLE site_power_cards (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  recorded_by TEXT NOT NULL REFERENCES users (id),
  -- Which amount per day of delay the Flemish decree names for it; null when not known.
  kind TEXT CHECK (kind IN ('temporary', 'other', 'study', 'dwelling')),
  -- The number of the accepted quote or the invoice: a claim must name it.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 80),
  asked_on TEXT,
  -- The day agreed with the operator, from which a delay counts.
  promised_on TEXT,
  connected_on TEXT,
  claimed_on TEXT,
  checked_on TEXT,
  -- Where the inspection report is, or its number.
  report TEXT CHECK (report IS NULL OR length(report) BETWEEN 1 AND 120),
  end_asked_on TEXT,
  ended_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX site_power_cards_site ON site_power_cards (worksite_id);
CREATE INDEX site_power_cards_recorded_by ON site_power_cards (recorded_by);
