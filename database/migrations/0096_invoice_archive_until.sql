-- Migration 0096: an issued invoice or credit note gets the last day of the company's invoice
-- archive (ADR 0068, amendment of 15 December 2026; ADR 0045 choice 6). VAT Code art. 60, § 3
-- keeps invoices seven years from 1 January of the year after their date
-- (legal-sources/vat-code-art-60.html), and art. 53, § 2 makes a correcting document count as an
-- invoice. While the company's invoice_archive choice is on, an invoice or credit note gets
-- 31 December of the seventh year after the year of issue when it is issued, or when the choice is
-- switched on. Switching it off changes no date already set. Null: a draft, or issued while the
-- archive was off. Flie deletes no issued invoice either way; the date says how long the company
-- relies on Flie's copy.
ALTER TABLE invoices ADD COLUMN archive_until TEXT
  CHECK (archive_until IS NULL OR (state = 'issued' AND archive_until GLOB '[0-9][0-9][0-9][0-9]-12-31'));

-- Invoices issued before this migration while the archive was already on.
UPDATE invoices
SET archive_until = printf('%04d-12-31', CAST(substr(issued_on, 1, 4) AS INTEGER) + 7)
WHERE state = 'issued' AND archive_until IS NULL
  AND EXISTS (SELECT 1 FROM company_choices WHERE id = 1 AND invoice_archive = 1);
