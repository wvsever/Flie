-- Migration 0126: the driver's note on a worker's phone (BC45, ADR 0049 amendment of 23 December
-- 2026). A seventh choice on the card of migration 0074, "What a worker's phone shows", off by
-- default: a driver reads until when the inspection certificate of the vehicle they hold today
-- is valid, as the office typed it. It shapes the screen only and refuses nothing; the card's
-- change stamp (worker_screens_changed_at, _by) covers it and every save is audited.
ALTER TABLE company_choices ADD COLUMN worker_vehicle_papers INTEGER NOT NULL DEFAULT 0
  CHECK (worker_vehicle_papers IN (0, 1));
