-- Migration 0156: the statement on wages due that the company and a contractor it hired directly
-- both sign (BC36, ADR 0031 amendment of 24 December 2026; Wage Protection Act of 12 April 1965,
-- art. 35/6/3). The day it was signed and where it is kept: no worker, wage or copy.
ALTER TABLE project_chain_parties ADD COLUMN wage_statement_signed_on TEXT
  CHECK (wage_statement_signed_on IS NULL
    OR wage_statement_signed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
ALTER TABLE project_chain_parties ADD COLUMN wage_statement_reference TEXT
  CHECK (wage_statement_reference IS NULL OR length(wage_statement_reference) BETWEEN 1 AND 40);
