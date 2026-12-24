-- Migration 0257: the clauses an administrator ticked for a subcontractor's written contract
-- (BC4, ADR 0030 amendment of 24 December 2026): the two safety clauses of art. 29, 2° of the
-- Welfare Act of 4 August 1996 and the two attendance clauses of arts. 12 and 16 of the royal
-- decree of 11 February 2014. A JSON list of codes; the server checks them. Flie stores no
-- contract and reads no clause, so an empty list means "not recorded", never "missing".
ALTER TABLE project_chain_parties ADD COLUMN contract_clauses TEXT NOT NULL DEFAULT '[]'
  CHECK (json_valid(contract_clauses) AND json_type(contract_clauses) = 'array');
