-- Migration 0077: a site permit may be a signalling authorisation (BC16, ADR 0036 update of
-- 6 December 2026). Until now the office recorded it as another permit with its own name. The
-- page shows a dated, regional note for the kind as advice; Flie decides no duty from it. SQLite
-- cannot change a table CHECK in place, so the table is rebuilt with the same columns, checks and
-- index; nothing refers to it. Existing rows are kept as they are.

CREATE TABLE site_permits_new (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  kind TEXT NOT NULL CHECK (kind IN (
    'container', 'scaffold', 'crane', 'parking-ban', 'road-closure', 'signalling', 'other')),
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  authority TEXT CHECK (authority IS NULL OR length(authority) BETWEEN 1 AND 80),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  valid_from TEXT NOT NULL CHECK (valid_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT NOT NULL CHECK (valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND valid_until >= valid_from),
  conditions TEXT CHECK (conditions IS NULL OR length(conditions) BETWEEN 1 AND 500),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  notice_posted_on TEXT
    CHECK (notice_posted_on IS NULL OR notice_posted_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  start_letter_sent_on TEXT
    CHECK (start_letter_sent_on IS NULL OR start_letter_sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  must_start_by TEXT
    CHECK (must_start_by IS NULL OR must_start_by GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  CHECK ((kind = 'other') = (label IS NOT NULL))
) STRICT;
INSERT INTO site_permits_new (id, worksite_id, kind, label, authority, reference, valid_from,
  valid_until, conditions, version, created_at, updated_at, notice_posted_on,
  start_letter_sent_on, must_start_by)
SELECT id, worksite_id, kind, label, authority, reference, valid_from, valid_until, conditions,
  version, created_at, updated_at, notice_posted_on, start_letter_sent_on, must_start_by
FROM site_permits;
DROP TABLE site_permits;
ALTER TABLE site_permits_new RENAME TO site_permits;
CREATE INDEX site_permits_worksite ON site_permits (worksite_id, valid_until);
