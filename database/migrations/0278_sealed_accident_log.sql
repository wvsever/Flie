-- Migration 0278: the accident and first-aid log kept encrypted (BC37, ADR 0201, on ADR 0153). The
-- database holds only whose line it is, the site and until when it is kept; SQL cannot encrypt, so
-- the Worker moves the lines of accident_log here, sealed, and empties that table. It stays for the
-- previous Worker until a later release drops it.
CREATE TABLE accident_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  -- The place stays inside the sealed text when an old site is deleted.
  worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL,
  -- 31 December of the year of the accident: the company's years count from here.
  kept_from TEXT NOT NULL CHECK (kept_from GLOB '[0-9][0-9][0-9][0-9]-12-31'),
  -- The day, what happened and what the office decided: AES-256-GCM, bound to this column and id.
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX accident_records_worker ON accident_records (worker_id);
CREATE INDEX accident_records_site ON accident_records (worksite_id);
CREATE INDEX accident_records_kept ON accident_records (kept_from);
