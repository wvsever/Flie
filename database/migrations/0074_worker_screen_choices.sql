-- Migration 0074: which extra cards a worker's phone shows (ADR 0045 amendment of 6 December 2026,
-- accepted by the owner). Checking in and out is the worker's main task, so each extra worker
-- feature is off by default and the administrator switches it on under Settings, Company choices.
-- One card on that page holds the six values, with one change stamp; every save is audited.
--   worker_expense_receipts: workers hand in expense receipts (Today's expenses card and link).
--   worker_time_off: workers ask for time off in Flie (the ask form on Today).
--   worker_snags: workers see and record snags on Today.
--   worker_trips: drivers record trips on the phone (Today's mileage card and the trips link).
--   worker_materials: workers book material on their work orders.
--   worker_signature: the customer signs on the worker's phone.
-- A choice shapes the worker's screens only. No check reads it to refuse a request: a receipt,
-- trip, request or snag a phone queued while a choice was on is accepted when it arrives later.
ALTER TABLE company_choices ADD COLUMN worker_expense_receipts INTEGER NOT NULL DEFAULT 0
  CHECK (worker_expense_receipts IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_time_off INTEGER NOT NULL DEFAULT 0
  CHECK (worker_time_off IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_snags INTEGER NOT NULL DEFAULT 0
  CHECK (worker_snags IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_trips INTEGER NOT NULL DEFAULT 0
  CHECK (worker_trips IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_materials INTEGER NOT NULL DEFAULT 0
  CHECK (worker_materials IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_signature INTEGER NOT NULL DEFAULT 0
  CHECK (worker_signature IN (0, 1));
ALTER TABLE company_choices ADD COLUMN worker_screens_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN worker_screens_changed_by TEXT REFERENCES users (id);
