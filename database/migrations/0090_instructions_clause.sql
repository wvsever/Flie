-- Migration 0090: whether a contract in a project's chain lists the instructions the company may
-- give the other company's workers (BC26, ADR 0047 amendment of 7 December 2026; Act of 24 July
-- 1987, art. 31). What an administrator recorded, with an optional day and reference: Flie stores
-- no contract, reads no clause and decides no lawfulness. The client has no contract above it, so
-- its row keeps the defaults; the server checks that.
ALTER TABLE project_chain_parties ADD COLUMN instructions_clause INTEGER NOT NULL DEFAULT 0
  CHECK (instructions_clause IN (0, 1));
ALTER TABLE project_chain_parties ADD COLUMN instructions_clause_on TEXT
  CHECK (instructions_clause_on IS NULL
    OR instructions_clause_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE project_chain_parties ADD COLUMN instructions_clause_reference TEXT
  CHECK (instructions_clause_reference IS NULL
    OR length(instructions_clause_reference) BETWEEN 1 AND 40);
