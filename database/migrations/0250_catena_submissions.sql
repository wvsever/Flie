-- Migration 0250: subcontractors declared in RSZ's Catena (BC33, ADR 0187). One row per company of
-- a chain that an administrator declared, written before anything is sent, so that a lost answer
-- is looked up and never sent twice. Only an installation that can declare writes here.
CREATE TABLE catena_submissions (
  -- Chosen by the browser. Catena has no field for it, so it stops a repeat in Flie only.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  party_id TEXT NOT NULL REFERENCES project_chain_parties (id),
  -- What was sent: the contract and the line of the company that hired, both Catena's ids.
  contract_reference TEXT NOT NULL CHECK (length(contract_reference) BETWEEN 15 AND 40),
  parent_id TEXT NOT NULL CHECK (length(parent_id) BETWEEN 1 AND 200),
  company_number TEXT NOT NULL CHECK (length(company_number) = 10),
  starts_on TEXT NOT NULL CHECK (length(starts_on) = 10),
  ends_on TEXT CHECK (ends_on IS NULL OR ends_on >= starts_on),
  -- Codes of RSZ's reference data, as JSON lists.
  activities TEXT NOT NULL CHECK (json_valid(activities)),
  risks TEXT NOT NULL CHECK (json_valid(risks)),
  --   unconfirmed: sent or about to be; nobody knows what came of it.
  --   declared: Catena gave it an id, or a person found it there.
  --   refused: RSZ refused it, or nothing was sent. absent: a person looked and it is not there.
  state TEXT NOT NULL CHECK (state IN ('unconfirmed', 'declared', 'refused', 'absent')),
  -- The last part of RSZ's problem type, or why there was no answer; never RSZ's own words.
  failure TEXT CHECK (failure IS NULL OR length(failure) BETWEEN 1 AND 64),
  relationship_id TEXT CHECK (relationship_id IS NULL OR length(relationship_id) BETWEEN 1 AND 200),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((state = 'declared') = (relationship_id IS NOT NULL))
) STRICT;

-- A company in the chain is declared once; again only after a refusal, or when it is not there.
CREATE UNIQUE INDEX catena_submissions_once ON catena_submissions (party_id)
  WHERE state IN ('unconfirmed', 'declared');
CREATE INDEX catena_submissions_project ON catena_submissions (project_id, created_at);
