-- Migration 0232: the invoice an amount was held back from (BC68, ADR 0172). Picked by the office:
-- one of the company's own issued invoices when the customer holds the money, a subcontractor's when
-- the company does. A subcontractor's invoice is deleted on its own period, and the link with it.
ALTER TABLE held_amounts ADD COLUMN invoice_id TEXT REFERENCES invoices (id);
ALTER TABLE held_amounts
  ADD COLUMN supplier_invoice_id TEXT REFERENCES supplier_invoices (id) ON DELETE SET NULL;
CREATE INDEX held_amounts_invoice ON held_amounts (invoice_id) WHERE invoice_id IS NOT NULL;
CREATE INDEX held_amounts_supplier_invoice
  ON held_amounts (supplier_invoice_id) WHERE supplier_invoice_id IS NOT NULL;
