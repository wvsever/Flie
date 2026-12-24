-- Migration 0188: what settled a supplier's invoice (BC70, ADR 0135): a payment recorded in Flie
-- (counterparty_payments), a credit note from the same supplier, or a payment on a typed day that
-- was not recorded there. One payment can settle several invoices, and an invoice can be settled in
-- parts. Kept as long as the invoice, and gone earlier with the payment it names.
CREATE TABLE supplier_invoice_settlements (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES supplier_invoices (id),
  -- The payment's first entry; its latest correction counts.
  payment_id TEXT REFERENCES counterparty_payments (id),
  credit_note_id TEXT REFERENCES supplier_invoices (id),
  paid_on TEXT CHECK (paid_on IS NULL OR length(paid_on) = 10),
  -- Euro cents with VAT, what was withheld for RSZ, tax or RSVZ included.
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 20000000000),
  recorded_at TEXT NOT NULL,
  CHECK ((payment_id IS NOT NULL) + (credit_note_id IS NOT NULL) + (paid_on IS NOT NULL) = 1)
) STRICT;

CREATE INDEX supplier_invoice_settlements_invoice ON supplier_invoice_settlements (invoice_id);
CREATE INDEX supplier_invoice_settlements_payment ON supplier_invoice_settlements (payment_id);
CREATE INDEX supplier_invoice_settlements_credit ON supplier_invoice_settlements (credit_note_id);
