-- Migration 0200: a customer stops the job (BC93, ADR 0147). One row per project: who ended it and
-- how, and what the office typed for the settlement. `done` holds the share carried out per line of
-- the accepted quotations, as JSON; `materials` what was bought for the job and whether it can be
-- returned. Amounts are euro cents without VAT. The rest of the sheet is read from the quotation,
-- time, material and order records each time. For administrators; goes with the project.
CREATE TABLE project_stops (
  project_id TEXT PRIMARY KEY REFERENCES projects (id),
  reason TEXT NOT NULL CHECK (reason IN ('customer', 'withdrawal', 'default', 'other')),
  stopped_on TEXT NOT NULL CHECK (stopped_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  told TEXT CHECK (told IN ('registered', 'email', 'spoken', 'other')),
  contract_on TEXT CHECK (contract_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  fixed_price TEXT CHECK (fixed_price IN ('yes', 'no')),
  done TEXT NOT NULL CHECK (json_valid(done)),
  materials TEXT NOT NULL CHECK (json_valid(materials)),
  received_cents INTEGER CHECK (received_cents BETWEEN 0 AND 10000000000),
  version INTEGER NOT NULL CHECK (version >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (contract_on IS NULL OR contract_on <= stopped_on)
) STRICT;
