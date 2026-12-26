-- Migration 0243: visits planned from a maintenance contract (BC76, ADR 0181). A visit is an
-- ordinary shift in the plan; the link only says which contract it was planned from. It goes with
-- the shift and with the contract. The contract keeps how often it promises a visit.
-- Personal data: none of its own; the worker and the day are the shift's.
ALTER TABLE maintenance_contracts
  ADD COLUMN visit_months INTEGER CHECK (visit_months BETWEEN 1 AND 120);

CREATE TABLE contract_visits (
  shift_id TEXT PRIMARY KEY REFERENCES shifts (id) ON DELETE CASCADE,
  contract_id TEXT NOT NULL REFERENCES maintenance_contracts (id) ON DELETE CASCADE
) STRICT;
CREATE INDEX contract_visits_contract ON contract_visits (contract_id);
