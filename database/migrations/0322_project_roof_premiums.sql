-- Migration 0322: the Flemish premium for taking an asbestos roof off a building that is not a home
-- and putting solar panels on it (BC111, ADR 0218): what the office types for one project.
--   facts: a JSON object with the areas (dm2), prices (cents, without VAT), days, answers and the
--     papers seen. The amount, the last days and what is missing are worked out in the browser.
-- No name and no certificate number. Project data; deleted with its archived project (ADR 0012).
CREATE TABLE project_roof_premiums (
  project_id TEXT PRIMARY KEY REFERENCES projects (id),
  facts TEXT NOT NULL CHECK (json_valid(facts) AND length(facts) <= 4000),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
