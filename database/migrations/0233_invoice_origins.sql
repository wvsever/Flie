-- Migration 0233: what a draft invoice was started from (BC76, BC93, ADR 0173): a period of a
-- maintenance contract, or the settlement sheet of a stopped job. The link keeps a period and a
-- settlement from being invoiced twice; it goes with a discarded draft and with a removed contract.
-- The contract keeps how often it is invoiced and the price of one period, without VAT.
ALTER TABLE maintenance_contracts
  ADD COLUMN billing_months INTEGER CHECK (billing_months BETWEEN 1 AND 60);
ALTER TABLE maintenance_contracts
  ADD COLUMN price_cents INTEGER CHECK (price_cents BETWEEN 1 AND 10000000000);

CREATE TABLE invoice_origins (
  invoice_id TEXT PRIMARY KEY REFERENCES invoices (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('contract-period', 'project-stop')),
  contract_id TEXT REFERENCES maintenance_contracts (id) ON DELETE CASCADE,
  period_from TEXT CHECK (period_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  period_to TEXT CHECK (period_to GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  CHECK ((kind = 'contract-period') = (contract_id IS NOT NULL)),
  CHECK ((contract_id IS NULL) = (period_from IS NULL)),
  CHECK ((contract_id IS NULL) = (period_to IS NULL)),
  CHECK (period_to >= period_from)
) STRICT;
CREATE INDEX invoice_origins_contract ON invoice_origins (contract_id, period_from);
