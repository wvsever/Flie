-- Migration 0054: resubmitting a rejected expense receipt (BC14, ADR 0037 amendment of
-- 3 December 2026). The worker who submitted a rejected receipt corrects its amount, day,
-- category, site, work order, note or photo and sends it again; it waits for a decision again
-- under the same id with the next version. Each rejection it had stays here, with what was
-- rejected and the reason, so the reviewer and the worker see the receipt's history. The
-- resubmission's client mutation id and a checksum of what it asked make a resend a replay and
-- anything else under the same mutation id a refusal. At most five resubmissions per receipt.
-- Personal data: the reason, who decided and the rejected details; deleted with the receipt
-- (photo retention after its final decision) and at the submitter's erasure.
CREATE TABLE expense_receipt_rejections (
  receipt_id TEXT NOT NULL REFERENCES expense_receipts (id),
  round INTEGER NOT NULL CHECK (round BETWEEN 1 AND 5),
  -- The details as they were rejected.
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  spent_on TEXT NOT NULL CHECK (spent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  amount_cents INTEGER NOT NULL CHECK (amount_cents BETWEEN 1 AND 10000000),
  category TEXT NOT NULL CHECK (category IN (
    'parking', 'fuel', 'toll', 'public-transport', 'small-material', 'tools', 'meal', 'other')),
  decision_reason TEXT NOT NULL CHECK (length(decision_reason) BETWEEN 1 AND 300),
  decided_by TEXT NOT NULL REFERENCES users (id),
  decided_at TEXT NOT NULL,
  -- The resubmission that ended this rejection.
  mutation_id TEXT NOT NULL UNIQUE,
  request_sha256 TEXT NOT NULL CHECK (length(request_sha256) = 64),
  resubmitted_at TEXT NOT NULL,
  PRIMARY KEY (receipt_id, round)
) STRICT;

CREATE INDEX expense_receipt_rejections_site ON expense_receipt_rejections (worksite_id);
