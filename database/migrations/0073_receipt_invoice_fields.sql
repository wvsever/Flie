-- Migration 0073: the supplier's name and the invoice number on an expense receipt (BC14, ADR 0037
-- amendment of 6 December 2026). Both optional: the worker may type them on the phone, also
-- offline, or when sending a rejected receipt again; the approver may fill in or correct them at
-- approval, recorded in the approval's audit event. The export of the invoices for a period lists
-- them for an inspector (VAT Code art. 60; ADR 0045). Never required; a receipt without them is
-- submitted, decided and exported as before. One line of text each, trimmed by the server.
-- Business data about the purchase, not about the worker: they stay on an approved receipt when
-- its submitter is erased, as the amount and day do, and go with the receipt at its retention.
ALTER TABLE expense_receipts ADD COLUMN supplier_name TEXT
  CHECK (supplier_name IS NULL OR length(supplier_name) BETWEEN 1 AND 120);
ALTER TABLE expense_receipts ADD COLUMN invoice_number TEXT
  CHECK (invoice_number IS NULL OR length(invoice_number) BETWEEN 1 AND 60);

-- Whether the worker's receipt form asks for the supplier and the invoice number (decision of
-- 6 December 2026: a worker's screens stay simple; extra fields are off by default and switched on
-- by the administrator). 0, the default: only the office fills them in at review. 1: the worker's
-- form shows them, still optional. The server accepts them from a phone either way.
ALTER TABLE company_choices ADD COLUMN worker_invoice_fields INTEGER NOT NULL DEFAULT 0
  CHECK (worker_invoice_fields IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_invoice_fields_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN worker_invoice_fields_changed_by TEXT REFERENCES users (id);
