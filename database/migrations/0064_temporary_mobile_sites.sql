-- Migration 0064: whether a site is a temporary or mobile construction site (BC8, ADR 0039
-- amendment of 5 December 2026). A fact about the site, set in one tap by an administrator or
-- the site's supervisor: 'yes' or 'no'; without a row it is unknown. The browser reads it to
-- show basic safety training as applying by law (royal decree of 25 January 2001, arts. 50bis
-- to 50septies) once a safety professional's validation is recorded, and to work out a worker's
-- first day on a construction site. A table of its own rather than a column on worksites: a
-- restore recreates tables in their original order. No personal data.

CREATE TABLE worksite_temporary_mobile (
  worksite_id TEXT PRIMARY KEY REFERENCES worksites (id),
  answer TEXT NOT NULL CHECK (answer IN ('yes', 'no')),
  updated_at TEXT NOT NULL
) STRICT;
