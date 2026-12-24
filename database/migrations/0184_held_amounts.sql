-- Migration 0184: money held back and guarantees (BC68, ADR 0131): who holds which amount, on what
-- condition it comes free, when its release was asked and when it came. Typed by the office; Flie
-- pays, claims and calculates nothing. The guarantee of a public works contract is worked out on
-- its own page (BC25). Project data; deleted with its archived project (ADR 0012).
CREATE TABLE held_amounts (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  -- 'ours': somebody holds the company's money or guarantee. 'theirs': the company holds a
  -- subcontractor's.
  side TEXT NOT NULL CHECK (side IN ('ours', 'theirs')),
  -- Who holds it, or whose it is.
  party TEXT NOT NULL CHECK (length(party) BETWEEN 1 AND 120),
  form TEXT NOT NULL CHECK (form IN ('money', 'bank-guarantee', 'insurance', 'deposit')),
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 100000000000),
  -- 'breyne': the deposit of a home sold under the Breyne Act, released by halves (royal decree of
  -- 21 October 1971, art. 3). 'contract': only the contract says when.
  rule TEXT NOT NULL CHECK (rule IN ('breyne', 'contract')),
  condition TEXT CHECK (length(condition) BETWEEN 1 AND 300),
  reference TEXT CHECK (length(reference) BETWEEN 1 AND 60),
  held_on TEXT CHECK (held_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The last day of a bank guarantee, when it has one.
  ends_on TEXT CHECK (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX held_amounts_project ON held_amounts (project_id);

-- One request for release, of all or a part.
CREATE TABLE held_releases (
  id TEXT PRIMARY KEY,
  held_id TEXT NOT NULL REFERENCES held_amounts (id),
  part TEXT NOT NULL CHECK (part IN ('provisional', 'final', 'other')),
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 100000000000),
  asked_on TEXT NOT NULL CHECK (asked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The day it came free; null while there is no answer.
  released_on TEXT CHECK (released_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  created_at TEXT NOT NULL,
  CHECK (released_on IS NULL OR released_on >= asked_on)
) STRICT;
CREATE INDEX held_releases_held ON held_releases (held_id, asked_on);
