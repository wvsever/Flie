-- Migration 0036: the chain of companies on a project, recorded by hand (BC2, ADR 0029).
-- Each row is a party and, for every party but the client, its contract with the party that
-- hired it and what a person recorded about that contract's declaration of works. Flie sets no
-- declaration status itself and claims no authority's answer. Parties go with their project.
CREATE TABLE project_chain_parties (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  -- The party that hired this one; null only for the client.
  parent_id TEXT REFERENCES project_chain_parties (id),
  role TEXT NOT NULL CHECK (role IN ('client', 'main-contractor', 'subcontractor')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
  -- A Belgian company number, 10 digits, checked with its mod-97 check digits by the server.
  company_number TEXT CHECK (company_number IS NULL OR length(company_number) = 10),
  own_company INTEGER NOT NULL DEFAULT 0 CHECK (own_company IN (0, 1)),
  contract_value_excl_vat_cents INTEGER CHECK (
    contract_value_excl_vat_cents IS NULL OR contract_value_excl_vat_cents BETWEEN 0 AND 1000000000000),
  starts_on TEXT CHECK (starts_on IS NULL OR starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  ends_on TEXT CHECK (ends_on IS NULL OR (ends_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND (starts_on IS NULL OR ends_on >= starts_on))),
  declaration_status TEXT CHECK (
    declaration_status IS NULL OR declaration_status IN ('not-declared', 'declared', 'not-required')),
  declaration_reference TEXT CHECK (
    declaration_reference IS NULL OR length(declaration_reference) BETWEEN 1 AND 40),
  declared_on TEXT CHECK (declared_on IS NULL OR declared_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  declaration_note TEXT CHECK (declaration_note IS NULL OR length(declaration_note) BETWEEN 1 AND 160),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  -- The client heads the chain and has no contract above it; every other party has one.
  CHECK ((role = 'client') = (parent_id IS NULL)),
  CHECK ((role = 'client') = (declaration_status IS NULL))
) STRICT;

CREATE INDEX project_chain_parties_project ON project_chain_parties (project_id);
CREATE INDEX project_chain_parties_parent ON project_chain_parties (parent_id);
