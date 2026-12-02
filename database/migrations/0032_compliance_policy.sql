-- Migration 0032: two choices each company makes for itself about compliance records (BC1,
-- ADR 0025 third amendment). One row at most; without it both are off.
--   supervisors_see_contract_value: whether supervisors see the contract value of the projects
--     of the sites they supervise, among the facts an evaluation read.
--   export_includes_evidence: whether a person's data export lists the kept evaluations they
--     kept or recorded a status on.
CREATE TABLE compliance_policy (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  supervisors_see_contract_value INTEGER NOT NULL CHECK (supervisors_see_contract_value IN (0, 1)),
  export_includes_evidence INTEGER NOT NULL CHECK (export_includes_evidence IN (0, 1)),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_by TEXT REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;
