-- Migration 0371: one payment reminder by e-mail can be about several late invoices of a customer
-- (BC66, ADR 0190 amendment). invoice_id stays the first of them; this holds the ids of the others
-- as a JSON list, and NULL for a letter about one record. Issued invoices are never deleted one by
-- one, so a list needs no table of its own. The previous Worker never reads or writes it.
ALTER TABLE letter_mails ADD COLUMN also_invoices TEXT
  CHECK (also_invoices IS NULL OR (kind = 'payment-reminder' AND json_valid(also_invoices)));
