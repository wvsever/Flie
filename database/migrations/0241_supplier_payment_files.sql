-- Migration 0241: which supplier invoices went into a payment file for the bank, so that nobody puts
-- one in a second file by mistake (BC70, ADR 0179). Flie does not know whether the bank paid it. No
-- account number and no name: the file itself is made on the device and never stored.
CREATE TABLE supplier_payment_file_lines (
  -- Chosen by the browser, one per file, so a repeated request is recognised.
  file_id TEXT NOT NULL,
  invoice_id TEXT NOT NULL REFERENCES supplier_invoices (id),
  -- Euro cents asked of the bank.
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 20000000000),
  -- The day the bank was asked to pay.
  pay_on TEXT NOT NULL CHECK (length(pay_on) = 10),
  made_at TEXT NOT NULL,
  PRIMARY KEY (file_id, invoice_id)
) STRICT;

CREATE INDEX supplier_payment_file_lines_invoice ON supplier_payment_file_lines (invoice_id);
