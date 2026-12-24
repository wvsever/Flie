-- Migration 0125: a day off may apply to one site or to the sites of one region instead of the
-- whole company (BC12, ADR 0033 amendment of 23 December 2026). Both null: the whole company, as
-- every entry before this migration. Never both.
ALTER TABLE calendar_entries ADD COLUMN worksite_id TEXT REFERENCES worksites(id);
ALTER TABLE calendar_entries ADD COLUMN region TEXT
  CHECK (region IS NULL OR (region IN ('flanders', 'brussels', 'wallonia') AND worksite_id IS NULL));
