-- Migration 0030: kept compliance evaluations (BC1, ADR 0025 amendment).
-- An administrator keeps what the compliance engine decided for one site, day and obligation,
-- with the stored facts it read and the rule version that decided it. The row never changes
-- when rules or facts change; whether it is stale is worked out when it is read. A person may
-- then record a status (confirmed, remarks, refused) with an optional reference. Nothing here
-- is set by an authority or claims its outcome. No personal data beyond the recording members.
CREATE TABLE compliance_evidence (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  evaluation_date TEXT NOT NULL CHECK (evaluation_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  obligation TEXT NOT NULL CHECK (obligation IN (
    'attendance-ciaw', 'attendance-ciao-construction', 'attendance-ciao-cleaning', 'declaration-of-works')),
  party TEXT NOT NULL CHECK (party IN ('company', 'person-on-site')),
  rule_version INTEGER CHECK (rule_version IS NULL OR rule_version >= 1),
  state TEXT NOT NULL CHECK (state IN ('required', 'not-applicable', 'unknown')),
  reason TEXT NOT NULL,
  next_action TEXT,
  inputs TEXT NOT NULL CHECK (json_valid(inputs)),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'remarks', 'refused')),
  status_reference TEXT CHECK (status_reference IS NULL OR length(status_reference) BETWEEN 1 AND 64),
  status_by TEXT REFERENCES users (id),
  status_at TEXT,
  status_mutation_id TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  -- Only a required obligation gets a status.
  CHECK (status = 'pending' OR state = 'required')
) STRICT;

CREATE INDEX compliance_evidence_day ON compliance_evidence (evaluation_date, worksite_id);
CREATE INDEX compliance_evidence_updated ON compliance_evidence (updated_at);
