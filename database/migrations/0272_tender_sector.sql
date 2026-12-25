-- Migration 0272: whether a public tender is in the special sectors: water, energy, transport and
-- postal services (BC58, ADR 0126). Two legal amounts differ there. A tender recorded before is
-- "unknown", never guessed from the authority's name.
ALTER TABLE quotation_tenders ADD COLUMN special_sectors TEXT NOT NULL DEFAULT 'unknown'
  CHECK (special_sectors IN ('yes', 'no', 'unknown'));
