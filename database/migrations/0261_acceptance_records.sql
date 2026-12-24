-- Migration 0261: acceptance records of a project (BC65, ADR 0194): of the whole works or of one
-- phase or building, copied from a signed paper or signed on the screen. A record never changes;
-- an administrator removes a wrong one and makes another.
CREATE TABLE acceptance_records (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  -- The phase or building; NULL is the whole works.
  part TEXT CHECK (part IS NULL OR length(part) BETWEEN 1 AND 120),
  kind TEXT NOT NULL CHECK (kind IN ('provisional', 'final', 'single')),
  accepted_on TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('without', 'with', 'refused')),
  -- The reservations, or the reason of a refusal.
  remarks TEXT CHECK (remarks IS NULL OR length(remarks) BETWEEN 1 AND 1000),
  -- The open snags named in the record, as JSON texts: they stay as they were that day.
  snags TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(snags)),
  -- Only when signed on the screen: both names, both drawings and exactly what was shown with its
  -- digest, sealed with the installation's key (ADR 0153).
  sealed TEXT,
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX acceptance_records_project ON acceptance_records (project_id, accepted_on);
