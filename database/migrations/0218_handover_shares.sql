-- Migration 0218: the handover file shared with the customer (BC40, BC18, ADR 0164). Each time an
-- administrator shares it, the lines as shown are kept as a numbered version, so a later one can say
-- what changed. Withdrawing hides a version from the customer at once and empties its lines. A
-- customer can confirm having received a version; that is not an acceptance of the works. Goes with
-- the project.
CREATE TABLE handover_shares (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  number INTEGER NOT NULL CHECK (number BETWEEN 1 AND 50),
  sections TEXT NOT NULL CHECK (json_valid(sections)),
  lines TEXT NOT NULL CHECK (json_valid(lines)),
  line_count INTEGER NOT NULL CHECK (line_count BETWEEN 1 AND 2000),
  shared_by TEXT NOT NULL REFERENCES users (id),
  shared_at TEXT NOT NULL,
  withdrawn_at TEXT,
  UNIQUE (project_id, number)
) STRICT;

CREATE TABLE handover_receipts (
  share_id TEXT NOT NULL REFERENCES handover_shares (id) ON DELETE CASCADE,
  customer_id TEXT NOT NULL REFERENCES customers (id),
  received_at TEXT NOT NULL,
  PRIMARY KEY (share_id, customer_id)
) STRICT, WITHOUT ROWID;

CREATE INDEX handover_receipts_customer ON handover_receipts (customer_id);
