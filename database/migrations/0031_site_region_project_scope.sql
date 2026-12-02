-- Migration 0031: the facts the next compliance rules will read (BC1, ADR 0025 second amendment).
-- A worksite's region, and a project's contract value excluding VAT and its place in the
-- subcontracting chain (BC2's inputs). Each stays NULL until an administrator records it: a
-- rule that needs a missing fact is evaluated as unknown, never guessed. No personal data.
ALTER TABLE worksites ADD COLUMN region TEXT
  CHECK (region IS NULL OR region IN ('flanders', 'brussels', 'wallonia'));

-- In euro cents, so amounts are exact; the same ceiling as a declared amount of works.
ALTER TABLE projects ADD COLUMN contract_value_excl_vat_cents INTEGER
  CHECK (contract_value_excl_vat_cents IS NULL
    OR contract_value_excl_vat_cents BETWEEN 0 AND 1000000000000);

-- The company's place in the chain: hired by the client or by another contractor.
ALTER TABLE projects ADD COLUMN contract_role TEXT
  CHECK (contract_role IS NULL OR contract_role IN ('main-contractor', 'subcontractor'));

-- Subcontracting levels below the company: 0 none, 1 one, 2 two or more.
ALTER TABLE projects ADD COLUMN subcontracting_levels INTEGER
  CHECK (subcontracting_levels IS NULL OR subcontracting_levels BETWEEN 0 AND 2);
