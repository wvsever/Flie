-- Migration 0237: what a technician reads and records on a work order for an appliance in service
-- (BC57) or a complaint after handover (BC64), ADR 0176. Shown on the phone of the worker the order is
-- assigned to, while the company choice workerServiceJobs is on.

-- The appliance a work order was made for. A complaint already names its order itself.
CREATE TABLE appliance_work_orders (
  work_order_id TEXT PRIMARY KEY REFERENCES work_orders (id) ON DELETE CASCADE,
  appliance_id TEXT NOT NULL REFERENCES maintained_appliances (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL
) STRICT;
CREATE INDEX appliance_work_orders_appliance ON appliance_work_orders (appliance_id);

-- What the technician found and did about a complaint, one line per time on site. It goes with its
-- file. Personal data: who recorded it, and what they typed.
CREATE TABLE after_sales_repairs (
  -- Chosen by the phone, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  file_id TEXT NOT NULL REFERENCES after_sales_files (id) ON DELETE CASCADE,
  done_on TEXT NOT NULL CHECK (done_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- As the technician sees it; the office decides about the file.
  outcome TEXT NOT NULL CHECK (outcome IN ('repaired', 'come-back', 'not-done')),
  note TEXT NOT NULL CHECK (length(note) BETWEEN 1 AND 1000),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL
) STRICT;
CREATE INDEX after_sales_repairs_file ON after_sales_repairs (file_id, done_on);
CREATE INDEX after_sales_repairs_author ON after_sales_repairs (recorded_by);
