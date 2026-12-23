-- Migration 0101: one list of the company's own tax codes (ADR 0067 and ADR 0068, amendments of
-- 23 December 2026). Quotations (0094) and invoices (0095) each had their own list. An accepted
-- quotation line can now be billed on an invoice, so both choose from the same codes. Every row
-- is a code an administrator typed. This migration ships no rate and changes none.
--
-- This is the expand and migrate step (docs/deployment.md, Migrations and rollback): the previous
-- Worker keeps working on this schema. invoice_tax_codes holds the list, because it also has the
-- printed statement, and quotation_tax_codes, which quotation_lines refers to, holds the same
-- codes. A later release rebuilds quotation_lines and drops quotation_tax_codes.

-- 1. A quotation code joins the list, unless a code with its label, rate and state is there.
INSERT INTO invoice_tax_codes (id, label, rate_basis_points, invoice_note, active, version, created_at, updated_at)
SELECT q.id, q.label, q.rate_basis_points, NULL, q.state = 'active', q.version, q.created_at, q.updated_at
FROM quotation_tax_codes q
WHERE NOT EXISTS (
  SELECT 1 FROM invoice_tax_codes t
  WHERE t.label = q.label AND t.rate_basis_points = q.rate_basis_points
    AND t.active = (q.state = 'active'));

-- 2. Every code of the list may be named by a quotation line.
INSERT INTO quotation_tax_codes (id, label, rate_basis_points, state, version, created_at, updated_at)
SELECT t.id, t.label, t.rate_basis_points, CASE t.active WHEN 1 THEN 'active' ELSE 'archived' END,
  t.version, t.created_at, t.updated_at
FROM invoice_tax_codes t
WHERE t.id NOT IN (SELECT id FROM quotation_tax_codes);

-- 3. Lines that named a double name the code that stays. Only the reference changes: the label,
-- rate and amount on the line, which an accepted version keeps for good, are not touched.
UPDATE quotation_lines SET tax_code_id = (
  SELECT t.id FROM quotation_tax_codes q JOIN invoice_tax_codes t
    ON t.label = q.label AND t.rate_basis_points = q.rate_basis_points
      AND t.active = (q.state = 'active')
  WHERE q.id = quotation_lines.tax_code_id
  ORDER BY t.created_at, t.id LIMIT 1)
WHERE tax_code_id NOT IN (SELECT id FROM invoice_tax_codes);

DELETE FROM quotation_tax_codes WHERE id NOT IN (SELECT id FROM invoice_tax_codes);
