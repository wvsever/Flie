-- Migration 0185: maintenance contracts and their renewal (BC76, ADR 0132). They belong to the
-- maintenance register (BC57) and follow its company choice, off by default. The office types the
-- contract's own days; the browser works out the reminder day. Flie sends and ends nothing.
-- Personal data: the customer's name, and their address through the site.
CREATE TABLE maintenance_contracts (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 80),
  reference TEXT CHECK (length(reference) BETWEEN 1 AND 60),
  customer TEXT CHECK (length(customer) BETWEEN 1 AND 120),
  -- Null while nobody recorded it: no consumer rule is applied or ruled out then.
  customer_kind TEXT CHECK (customer_kind IN ('consumer', 'business')),
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The end of the running period; null for a contract without an end.
  ends_on TEXT CHECK (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Months it renews for by itself; null when it does not.
  renewal_months INTEGER CHECK (renewal_months BETWEEN 1 AND 120),
  -- The last day the customer can object to that renewal, as the contract says.
  object_by TEXT CHECK (object_by GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The notice the contract asks of the customer after a renewal.
  notice_months INTEGER CHECK (notice_months BETWEEN 0 AND 24),
  -- The day the letter about the next renewal was given.
  reminded_on TEXT CHECK (reminded_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The day somebody ended the contract.
  ended_on TEXT CHECK (ended_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (ends_on IS NULL OR ends_on >= starts_on),
  CHECK (renewal_months IS NULL OR ends_on IS NOT NULL),
  CHECK (object_by IS NULL OR (renewal_months IS NOT NULL AND object_by <= ends_on)),
  CHECK (reminded_on IS NULL OR renewal_months IS NOT NULL)
) STRICT;
CREATE INDEX maintenance_contracts_site ON maintenance_contracts (worksite_id);
CREATE INDEX maintenance_contracts_ended ON maintenance_contracts (ended_on);
