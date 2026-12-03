-- Migration 0039: erasing customers, and retention of customers and visits (BC18, ADR 0029
-- amendment "Ending access, export and erasure").
-- An erased customer keeps its row under a neutral label ("Former customer 3") until ended-record
-- retention deletes it; its email column then holds a fixed marker, never shown, because the
-- column stays NOT NULL rather than rebuilding a table other tables refer to.
ALTER TABLE customers ADD COLUMN erased_at TEXT;

CREATE INDEX customers_deactivated ON customers (deactivated_at) WHERE state = 'deactivated';

-- The label counter gains a third kind. SQLite cannot change a CHECK in place, so the small
-- table is rebuilt; nothing refers to it.
CREATE TABLE erasure_labels_new (
  kind TEXT PRIMARY KEY CHECK (kind IN ('worker', 'member', 'customer')),
  last_number INTEGER NOT NULL CHECK (last_number >= 0)
) STRICT;
INSERT INTO erasure_labels_new (kind, last_number) SELECT kind, last_number FROM erasure_labels;
INSERT INTO erasure_labels_new (kind, last_number) VALUES ('customer', 0);
DROP TABLE erasure_labels;
ALTER TABLE erasure_labels_new RENAME TO erasure_labels;
