-- Migration 0103: what the company's agents propose for the dossier (ADR 0071, step 2). A proposal
-- is not a record: nothing but the review page and the agent itself reads this table. Once decided,
-- withdrawn or expired, only the id, agent, kind, outcome and times stay.
CREATE TABLE agent_proposals (
  -- Chosen by the agent, so a repeated request is recognised. Never used as a document's id.
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL REFERENCES agents (id),
  state TEXT NOT NULL DEFAULT 'waiting'
    CHECK (state IN ('waiting', 'recorded', 'rejected', 'withdrawn', 'expired')),
  kind TEXT NOT NULL
    CHECK (kind IN ('limosa', 'a1', 'work-permit', 'qualification', 'liability-insurance', 'accident-insurance', 'other')),
  worker_id TEXT REFERENCES workers (id) ON DELETE CASCADE,
  employer_id TEXT REFERENCES employers (id) ON DELETE CASCADE,
  label TEXT CHECK (length(label) BETWEEN 1 AND 60),
  reference TEXT CHECK (length(reference) BETWEEN 1 AND 40),
  issuing_country TEXT CHECK (length(issuing_country) = 2),
  -- Left out when the agent could not read it; the administrator fills it in.
  valid_from TEXT,
  valid_until TEXT,
  -- Where the agent found it, in its own words.
  source TEXT CHECK (length(source) BETWEEN 1 AND 160),
  created_at TEXT NOT NULL,
  decided_at TEXT,
  -- The administrator who recorded or rejected it, or revoked the agent.
  decided_by TEXT REFERENCES users (id),
  CHECK ((state = 'waiting') = (decided_at IS NULL)),
  CHECK (
    (state = 'waiting' AND source IS NOT NULL AND (worker_id IS NULL) <> (employer_id IS NULL))
    OR (state <> 'waiting' AND coalesce(worker_id, employer_id, label, reference, issuing_country,
      valid_from, valid_until, source) IS NULL)
  )
) STRICT;

CREATE INDEX agent_proposals_state ON agent_proposals (state, created_at);
CREATE INDEX agent_proposals_agent ON agent_proposals (agent_id, state);
CREATE INDEX agent_proposals_worker ON agent_proposals (worker_id) WHERE worker_id IS NOT NULL;

-- The agent that did something, beside the member. At most one of the two is set.
ALTER TABLE audit_events ADD COLUMN actor_agent_id TEXT REFERENCES agents (id);
