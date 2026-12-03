-- Migration 0035: the customer's e-mail address and e-mailed copies (E1, ADR 0028).
-- The address is optional, the customer's own, and kept with the signature to send their copy.
-- A server send records the recipient and the provider's answer; rows go with their work order.
ALTER TABLE work_order_signatures ADD COLUMN signer_email TEXT
  CHECK (signer_email IS NULL OR length(signer_email) BETWEEN 3 AND 254);

CREATE TABLE signature_emails (
  -- Chosen by the browser, so a repeated request is recognised and sends nothing.
  id TEXT PRIMARY KEY,
  signature_id TEXT NOT NULL REFERENCES work_order_signatures (id),
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  recipient TEXT NOT NULL CHECK (length(recipient) BETWEEN 3 AND 254),
  state TEXT NOT NULL CHECK (state IN ('sent', 'failed')),
  provider TEXT NOT NULL,
  provider_message_id TEXT,
  error TEXT,
  requested_by TEXT NOT NULL REFERENCES users (id),
  requested_at TEXT NOT NULL
) STRICT;

CREATE INDEX signature_emails_signature ON signature_emails (signature_id, requested_at);
CREATE INDEX signature_emails_order ON signature_emails (work_order_id);
