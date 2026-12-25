-- Migration 0216: who provides the changing rooms on a site (BC80, ADR 0149 amendment of
-- 24 December 2026), beside the other facilities of migration 0202 (sector agreement of
-- 10 March 2016, arts. 2, 14 and 15).
ALTER TABLE site_facilities ADD COLUMN changing_by TEXT
  CHECK (changing_by IN ('own', 'main-contractor', 'subcontractor', 'client', 'other'));
ALTER TABLE site_facilities ADD COLUMN changing_from TEXT
  CHECK (changing_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE site_facilities ADD COLUMN changing_paper TEXT
  CHECK (length(changing_paper) BETWEEN 1 AND 120);
