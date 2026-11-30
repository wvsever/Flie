-- Migration 0023: a worksite's declaration of works for official attendance (BE2, ADR 0017).
-- Only what the provider resolver needs: activity, reference, amount and, for cleaning, the
-- subcontracting level, over a date range. Ranges of one site do not overlap (checked by the
-- application). No personal data.
CREATE TABLE site_declarations (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND ends_on >= starts_on)),
  activity TEXT NOT NULL CHECK (activity IN ('construction', 'ready-mixed-concrete', 'cleaning', 'other')),
  declaration_reference TEXT NOT NULL CHECK (length(declaration_reference) = 13),
  amount_excl_vat_cents INTEGER NOT NULL CHECK (amount_excl_vat_cents >= 0),
  subcontracting_levels INTEGER CHECK (
    (activity = 'cleaning' AND subcontracting_levels BETWEEN 0 AND 2)
    OR (activity <> 'cleaning' AND subcontracting_levels IS NULL)),
  version INTEGER NOT NULL DEFAULT 1,
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX site_declarations_site ON site_declarations (worksite_id, starts_on);
