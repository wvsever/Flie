-- Migration 0142: what the company received from a company it hired directly on a Flemish project
-- (BC36 with BC4, ADR 0031 amendment of 23 December 2026; Act of 30 April 1999, Flemish art. 12/4,
-- and Flemish government decree of 7 December 2018, arts. 79/1 to 79/3). Four optional days an
-- administrator records: never a document, a worker's name or a nationality. The client keeps none.
ALTER TABLE project_chain_parties ADD COLUMN statement_received_on TEXT
  CHECK (statement_received_on IS NULL
    OR statement_received_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE project_chain_parties ADD COLUMN evidence_asked_on TEXT
  CHECK (evidence_asked_on IS NULL
    OR evidence_asked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE project_chain_parties ADD COLUMN evidence_complete_on TEXT
  CHECK (evidence_complete_on IS NULL
    OR evidence_complete_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE project_chain_parties ADD COLUMN evidence_reported_on TEXT
  CHECK (evidence_reported_on IS NULL
    OR evidence_reported_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
