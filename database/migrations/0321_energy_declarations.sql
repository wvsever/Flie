-- Migration 0321: the Flemish energy performance declaration of a project the company builds to sell,
-- or under the Breyne Act (BC101, ADR 0217). The days the office types; a day nobody knows is null.
-- Who owes the declaration and its last day are worked out in the browser; neither is stored.
--   to_sell, new_building: 1 yes, 0 no, null not known.
--   deed_clause_on, interim_report_on, data_given_on: the three conditions of the Energy Decree of
--     8 May 2009, art. 11.1.9, paragraph 2, under which the duty moves to the new owner.
-- No name of a buyer or reporter. Project data; deleted with its archived project (ADR 0012).
CREATE TABLE project_energy_declarations (
  project_id TEXT PRIMARY KEY REFERENCES projects (id),
  to_sell INTEGER CHECK (to_sell IN (0, 1)),
  new_building INTEGER CHECK (new_building IN (0, 1)),
  reporter_on TEXT CHECK (reporter_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  start_declared_on TEXT CHECK (start_declared_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  permit_on TEXT CHECK (permit_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  first_use_on TEXT CHECK (first_use_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  works_ended_on TEXT CHECK (works_ended_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  declared_on TEXT CHECK (declared_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  deed_clause_on TEXT CHECK (deed_clause_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  interim_report_on TEXT CHECK (interim_report_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  data_given_on TEXT CHECK (data_given_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  certificate_given_on TEXT CHECK (certificate_given_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
