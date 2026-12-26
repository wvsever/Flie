-- Migration 0289: what the office records about a work permit is kept encrypted (ADR 0209), as the
-- newer records about people are (ADR 0153): in the dossier, and in what an agent proposes for it.
--
-- Only new tables, so the previous Worker keeps working after a rollback. SQL cannot encrypt:
-- permits already in `dossier_documents` stay there until the nightly run has sealed them here
-- (d1-work-permits.ts). A later migration can take the kind out of that table's list.
CREATE TABLE sealed_work_permits (
  -- The same id as the document had, chosen by the browser.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id) ON DELETE CASCADE,
  -- Whether the office withdrew it: a withdrawn permit is not listed and does not count.
  withdrawn INTEGER NOT NULL DEFAULT 0 CHECK (withdrawn IN (0, 1)),
  -- Its reference, days, note and who saw the original.
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX sealed_work_permits_worker ON sealed_work_permits (worker_id);

-- The facts of a work permit an agent proposes. The proposal itself then says '(encrypted)' as its
-- source and has no reference or days, which is also how one without them has always looked.
CREATE TABLE sealed_permit_proposals (
  id TEXT PRIMARY KEY REFERENCES agent_proposals (id) ON DELETE CASCADE,
  sealed TEXT NOT NULL CHECK (sealed GLOB 'v1.*')
) STRICT;
