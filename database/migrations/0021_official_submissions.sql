-- Migration 0021: official attendance submissions (BE2, ADR 0017). One row per logical
-- submission, keyed by the client's mutation id, stored before anything is sent. No national
-- register number or other provider identifier is kept here.
CREATE TABLE official_submissions (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL CHECK (provider IN ('ciaw', 'ciao')),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  declaration_reference TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('in', 'out', 'presence')),
  occurred_at TEXT NOT NULL,
  registration_date TEXT NOT NULL,
  state TEXT NOT NULL
    CHECK (state IN ('prepared', 'dispatching', 'received', 'rejected', 'outcome-unknown')),
  lease_until TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  -- Present only with the provider's positive receipt.
  receipt_reference TEXT CHECK ((state = 'received') = (receipt_reference IS NOT NULL)),
  problems TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(problems)),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX official_submissions_worker ON official_submissions (worker_id, created_at);
CREATE INDEX official_submissions_site ON official_submissions (worksite_id);
