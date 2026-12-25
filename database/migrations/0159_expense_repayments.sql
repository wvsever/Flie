-- Migration 0159: expense money paid back (BC14, ADR 0037 amendment of 24 December 2026).
-- An administrator records on which day the company paid an approved receipt back to the person
-- who submitted it, for example with the wages or by transfer. Flie pays nothing and keeps no
-- account number. Null: nothing recorded, which also covers a receipt paid with the company's own
-- card. The three columns are set and cleared together, and go with the receipt.
ALTER TABLE expense_receipts ADD COLUMN repaid_on TEXT
  CHECK (repaid_on IS NULL OR repaid_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE expense_receipts ADD COLUMN repaid_by TEXT REFERENCES users (id);
ALTER TABLE expense_receipts ADD COLUMN repaid_at TEXT;
