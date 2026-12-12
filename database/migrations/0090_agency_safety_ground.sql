-- Migration 0090: a fifth ground for an exemption from basic safety training (BC8, ADR 0039,
-- owner decision of 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4). The PC 124
-- agreement of 12 May 2022, art. 6, fifth dash, also counts a worker who meets the conditions of
-- art. 3 of the agreement of 4 December 2014 on agency work in construction (125614/CO/124):
-- 'agency-safety-pass'. Flie records the ground picked and does not judge it.
--
-- The column's CHECK lists the allowed grounds, and SQLite cannot change a CHECK in place, so the
-- column is replaced: a new column with the wider CHECK, the values copied, the old one dropped
-- and the new one renamed. No index, trigger or view refers to it; the column stays last, so
-- backups and the demo seed keep their column order. Existing values are kept as they are.

ALTER TABLE safety_qualifications ADD COLUMN exemption_ground_next TEXT
  CHECK (exemption_ground_next IS NULL OR exemption_ground_next IN ('other-training',
    'experience', 'established-abroad', 'vca-certificate', 'constructiv', 'sector-experience',
    'agency-safety-pass'));
UPDATE safety_qualifications SET exemption_ground_next = exemption_ground
  WHERE exemption_ground IS NOT NULL;
ALTER TABLE safety_qualifications DROP COLUMN exemption_ground;
ALTER TABLE safety_qualifications RENAME COLUMN exemption_ground_next TO exemption_ground;
