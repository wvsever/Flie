-- Migration 0063: decided expense receipts get a retention period of their own, apart from
-- work-order photos (ADR 0037 amendment, accepted 5 December 2026). Bookkeeping supporting
-- documents are kept seven years (VAT Code art. 60, Economic Law Code art. III.86), counted to the
-- end of the seventh year after the taxable period (Income Tax Code art. 315), so the default is
-- eight years, 2,922 days. An installation that already saved its photo settings gets the default
-- here; one that never did has no row, and the default in backend/src/domain/expense-receipts.ts
-- applies. The administrator changes it under Settings → Photo storage.
ALTER TABLE photo_policy ADD COLUMN receipt_retention_days INTEGER NOT NULL DEFAULT 2922
  CHECK (receipt_retention_days BETWEEN 30 AND 3650);
-- A company that already kept photos, and so receipts, longer than eight years keeps its period:
-- no receipt is deleted earlier than before this migration.
UPDATE photo_policy SET receipt_retention_days = retention_days WHERE retention_days > 2922;
