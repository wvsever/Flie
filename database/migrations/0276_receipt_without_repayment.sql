-- Migration 0276: an expense receipt that needs no repayment (BC14, ADR 0037 amendment of
-- 26 December 2026). An administrator marks an approved receipt that the company paid itself, for
-- example with its own card, so that it leaves the list of what is still to pay back. Never set
-- together with a day of repayment. repaid_by and repaid_at (0159) say who marked it and when.
ALTER TABLE expense_receipts ADD COLUMN repayment_not_needed INTEGER NOT NULL DEFAULT 0
  CHECK (repayment_not_needed IN (0, 1)
    AND (repayment_not_needed = 0 OR repaid_on IS NULL));
