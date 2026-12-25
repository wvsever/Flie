-- Migration 0187: following up a quotation the customer has not answered (BC69, ADR 0134).
-- Administrators only. It belongs to one version, so an amended quotation starts without dates.
CREATE TABLE quotation_follow_ups (
  revision_id TEXT PRIMARY KEY REFERENCES quotation_revisions (id),
  -- The last day the price holds, as the office told the customer.
  valid_until TEXT CHECK (valid_until IS NULL OR length(valid_until) = 10),
  ask_again_on TEXT CHECK (ask_again_on IS NULL OR length(ask_again_on) = 10),
  -- Why a refused version was lost. A choice from a list: no text about the customer.
  lost_reason TEXT CHECK (lost_reason IS NULL OR lost_reason IN ('price', 'timing',
    'other-contractor', 'postponed', 'cancelled', 'no-answer', 'other')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;
