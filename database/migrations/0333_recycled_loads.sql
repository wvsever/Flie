-- Migration 0333: a delivery of recycled or reused material (BC104, ADR 0229): its paper, what it is
-- used for, and a temporary layer that must be gone before handover. One mark per delivery, made by
-- the office, which goes with its delivery. It holds no personal data.
CREATE TABLE recycled_loads (
  delivery_id TEXT PRIMARY KEY REFERENCES purchase_deliveries (id) ON DELETE CASCADE,
  -- A delivery note of certified granulates, or a raw-material declaration; null while there is none.
  paper TEXT CHECK (paper IN ('delivery-note', 'declaration')),
  paper_reference TEXT CHECK (paper_reference IS NULL OR length(paper_reference) BETWEEN 1 AND 80),
  used_for TEXT NOT NULL CHECK (used_for IN ('access', 'foundation', 'fill', 'raise', 'other')),
  temporary INTEGER NOT NULL CHECK (temporary IN (0, 1)),
  -- Where it lies, in words.
  place TEXT CHECK (place IS NULL OR length(place) BETWEEN 1 AND 160),
  laid_on TEXT CHECK (laid_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- When the office plans the acceptance or the end of the site; a plan, so it may lie ahead.
  acceptance_on TEXT CHECK (acceptance_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- What became of a temporary layer: taken away, or used again on the same site.
  outcome TEXT CHECK (outcome IN ('removed', 'reused')),
  outcome_on TEXT CHECK (outcome_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((outcome IS NULL) = (outcome_on IS NULL)),
  CHECK (outcome IS NULL OR temporary = 1)
) STRICT;
CREATE INDEX recycled_loads_open ON recycled_loads (temporary) WHERE outcome IS NULL;
