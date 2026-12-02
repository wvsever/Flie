-- Migration 0034: customer signatures on completed work orders (E1, ADR 0027).
-- A signature is bound to one order version and to a snapshot of what the customer was shown,
-- with its SHA-256 digest. Rows are only inserted, never changed. The drawing is stored as stroke
-- points (at most 16 KB), so no object storage is needed. The signer's name and drawing are the
-- customer's personal data; rows go with their work order under accepted-work-order retention.
CREATE TABLE work_order_signatures (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  order_version INTEGER NOT NULL CHECK (order_version >= 1),
  signer_name TEXT NOT NULL CHECK (length(signer_name) BETWEEN 1 AND 80),
  strokes TEXT NOT NULL CHECK (length(strokes) <= 16384),
  snapshot TEXT NOT NULL CHECK (json_valid(snapshot)),
  digest TEXT NOT NULL CHECK (length(digest) = 64),
  captured_by TEXT NOT NULL REFERENCES users (id),
  signed_at TEXT NOT NULL,
  UNIQUE (work_order_id, order_version)
) STRICT;
