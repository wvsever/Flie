-- Migration 0051: the company's choice for agency workers in the payroll file (BC15, ADR 0038,
-- amendment of 3 December 2026). One row at most; without it the default applies.
--   agency_workers: what the payroll file does with a day whose engagement is with a temporary
--     work agency: 'leave-out' (the default: left out and listed as paid by the agency), 'mark'
--     (in the file with the agency named in an extra column, and listed) or 'include' (in the
--     file like any other day).
CREATE TABLE payroll_policy (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  agency_workers TEXT NOT NULL CHECK (agency_workers IN ('leave-out', 'mark', 'include')),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_by TEXT REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;
