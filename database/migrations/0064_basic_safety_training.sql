-- Migration 0064: basic safety training, sourced and advice only (BC8, ADR 0039 amendment of
-- 5 December 2026, as corrected after the AI second reading). Three additions, none of which a
-- person must fill in:
--
-- 1. Whether a site is a temporary or mobile construction site, set in one tap by an
--    administrator or the site's supervisor: 'yes' or 'no'; without a row it is unknown. On a
--    'yes' site the browser shows basic safety training as a duty in the royal decree of
--    25 January 2001, art. 50bis, and counts a worker's first day on a construction site.
--    A table of its own rather than a column on worksites: a restore recreates tables in their
--    original order. No personal data.
-- 2. The ground the company picked for an exemption from basic safety training, from the
--    decree (art. 50bis, § 2; art. 50septies) or the PC 124 agreement of 12 May 2022 (art. 6).
--    Flie records it and does not judge it; the reason text stays as before.
-- 3. Per worker, whether the company marked them as a blue-collar worker of a PC 124 employer,
--    and optionally the day they entered the construction sector, for the PC 124 refresher-due
--    date. Personal data: deleted with the worker and on erasure, and in their data export.

CREATE TABLE worksite_temporary_mobile (
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id),
  answer TEXT NOT NULL CHECK (answer IN ('yes', 'no')),
  updated_at TEXT NOT NULL
) STRICT;

ALTER TABLE safety_qualifications ADD COLUMN exemption_ground TEXT
  CHECK (exemption_ground IS NULL OR exemption_ground IN ('other-training', 'experience',
    'established-abroad', 'vca-certificate', 'constructiv', 'sector-experience'));

CREATE TABLE worker_safety_profiles (
  worker_id TEXT PRIMARY KEY REFERENCES workers (id),
  pc124_blue_collar INTEGER NOT NULL CHECK (pc124_blue_collar IN (0, 1)),
  sector_entry_on TEXT CHECK (sector_entry_on IS NULL OR
    sector_entry_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  updated_at TEXT NOT NULL
) STRICT;
