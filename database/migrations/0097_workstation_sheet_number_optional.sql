-- Migration 0097: a workstation sheet's number becomes optional (BC44, ADR 0065 amendment of
-- 15 December 2026). The user company draws up a sheet only for an agency worker on a post with
-- compulsory health surveillance (Codex art. X.2-3, § 2), so an administrator must be able to
-- record "health surveillance: no" without inventing a sheet number. A number, when given, keeps
-- its 1 to 40 characters.
--
-- SQLite cannot drop NOT NULL in place, and the column is not the last one, so the table is
-- rebuilt with the same columns in the same order and its rows copied. No index, trigger or view
-- refers to it, and no table references it.

CREATE TABLE workstation_sheets_next (
  engagement_id TEXT PRIMARY KEY REFERENCES engagements (id),
  sheet_number TEXT CHECK (sheet_number IS NULL OR length(sheet_number) BETWEEN 1 AND 40),
  sheet_date TEXT CHECK (sheet_date IS NULL
    OR sheet_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  health_surveillance TEXT NOT NULL DEFAULT 'unknown'
    CHECK (health_surveillance IN ('yes', 'no', 'unknown')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

INSERT INTO workstation_sheets_next (engagement_id, sheet_number, sheet_date, health_surveillance,
  version, created_at, updated_at)
SELECT engagement_id, sheet_number, sheet_date, health_surveillance, version, created_at, updated_at
FROM workstation_sheets;

DROP TABLE workstation_sheets;
ALTER TABLE workstation_sheets_next RENAME TO workstation_sheets;
