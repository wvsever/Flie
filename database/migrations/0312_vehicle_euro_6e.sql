-- Migration 0312: Euro 6e and 6e-bis for a light vehicle (BC21, ADR 0035 note of 29 December 2026;
-- Regulation (EU) 2017/1151, annex I, appendix 6, table 1). As with migration 0258, the step has its
-- own column because euro_standard's CHECK cannot change without rebuilding the table. It is set only
-- next to 'euro-6d', which is what an older Worker then shows.
ALTER TABLE vehicles ADD COLUMN euro_6e_step TEXT
  CHECK (euro_6e_step IS NULL OR euro_6e_step IN ('6e', '6e-bis'));
