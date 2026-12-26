-- Migration 0284: the Peppol provider the company chose (BC38, ADR 0205, ADR 0206). One row at
-- most: which provider, how it is reached and, sealed, the keys its administrator typed. Without a
-- row nothing is exchanged.
CREATE TABLE e_invoice_connection (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  -- A provider Flie knows by name, or 'other', 'mail' or 'hand'.
  provider TEXT NOT NULL CHECK (length(provider) BETWEEN 1 AND 40),
  -- How its sends and received documents are recorded, per environment and address.
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 40),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 80),
  test INTEGER NOT NULL CHECK (test IN (0, 1)),
  -- Everything that is not secret, as JSON.
  settings TEXT NOT NULL CHECK (json_valid(settings) AND length(settings) <= 20000),
  -- The keys and passwords, encrypted (ADR 0153); null where the provider needs none.
  sealed TEXT CHECK (sealed IS NULL OR length(sealed) BETWEEN 1 AND 60000),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;

-- A send to a provider's test environment leaves the real one still to do, so each invoice can go
-- out once of either sort.
ALTER TABLE invoice_sends ADD COLUMN test INTEGER NOT NULL DEFAULT 0 CHECK (test IN (0, 1));
DROP INDEX invoice_sends_once;
CREATE UNIQUE INDEX invoice_sends_once ON invoice_sends (invoice_id, test) WHERE state <> 'refused';
