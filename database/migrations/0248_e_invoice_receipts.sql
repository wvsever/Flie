-- Migration 0248: which documents in the provider's inbox the office dealt with (BC38, ADR 0185),
-- so that each is offered once. No sender, number or amount: the provider keeps the document, and
-- the facts of a recorded one are in supplier_invoices.
CREATE TABLE e_invoice_receipts (
  provider TEXT NOT NULL CHECK (length(provider) BETWEEN 1 AND 40),
  -- The provider's own reference of the document.
  reference TEXT NOT NULL CHECK (length(reference) BETWEEN 1 AND 200),
  -- What it was recorded as; null when somebody set it aside.
  invoice_id TEXT REFERENCES supplier_invoices (id),
  handled_at TEXT NOT NULL,
  PRIMARY KEY (provider, reference)
) STRICT;

CREATE INDEX e_invoice_receipts_invoice ON e_invoice_receipts (invoice_id);
