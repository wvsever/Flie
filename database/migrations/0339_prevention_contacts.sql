-- Migration 0339: whom a worker can turn to about safety and health (BC110, ADR 0235).
--
-- The contacts are encrypted (ADR 0153) in a table of their own: most are advisers of an external
-- service and no worker in Flie, so they fit neither registers about workers (0320) nor those about
-- another company (0281). worker_id is only there for an own worker, such as the confidential person,
-- so the record goes with that person's erasure. Used while the choice preventionContacts is on.
CREATE TABLE sealed_company_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  register TEXT NOT NULL CHECK (register IN ('prevention-contact')),
  worker_id TEXT REFERENCES workers (id),
  kept_from TEXT CHECK (kept_from IS NULL),
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX sealed_company_records_worker ON sealed_company_records (worker_id);

-- When the yearly notice was printed. contacts is a check number of the contacts on it, so the page
-- can say that one changed since; no name can be read from it.
CREATE TABLE prevention_notices (
  id TEXT PRIMARY KEY,
  printed_on TEXT NOT NULL,
  contacts TEXT NOT NULL CHECK (length(contacts) BETWEEN 1 AND 16),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX prevention_notices_day ON prevention_notices (printed_on);
