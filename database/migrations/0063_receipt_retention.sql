-- Migration 0063: decided expense receipts get a retention period of their own, in whole years,
-- apart from work-order photos (ADR 0037 amendment, accepted 5 December 2026). A receipt is deleted
-- after 31 December of that many years after the year it was decided. Seven by default: VAT Code
-- art. 60, Economic Law Code art. III.86 and Income Tax Code art. 315 keep such documents seven
-- years. Without a retention_policy row the default in backend/src/domain/expense-receipts.ts
-- applies; an administrator changes it under Settings → Record retention.
ALTER TABLE retention_policy ADD COLUMN receipt_years INTEGER NOT NULL DEFAULT 7
  CHECK (receipt_years BETWEEN 1 AND 30);

-- Receipts used to follow the photo period in days. An installation whose photo period is longer
-- than seven years keeps receipts at least as long: the photo period in whole years, rounded up
-- and capped at 30, so no receipt is deleted earlier than before this migration.
UPDATE retention_policy
SET receipt_years = (
  SELECT min(30, (p.retention_days + 364) / 365) FROM photo_policy p WHERE p.id = 1)
WHERE EXISTS (SELECT 1 FROM photo_policy p WHERE p.id = 1 AND p.retention_days > 7 * 365);

INSERT INTO retention_policy (id, receipt_years, version, updated_by, updated_at)
SELECT 1, min(30, (p.retention_days + 364) / 365), 1, p.updated_by, p.updated_at
FROM photo_policy p
WHERE p.id = 1 AND p.retention_days > 7 * 365
  AND NOT EXISTS (SELECT 1 FROM retention_policy WHERE id = 1);
