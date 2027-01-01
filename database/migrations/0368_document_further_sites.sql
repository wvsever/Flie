-- Migration 0368: the further sites of the project that a document is for, beside only_worksite_id
-- (BC40, ADR 0188 amendment of 1 January 2027): a JSON list of site ids, null for none. No
-- reference on purpose, as for only_worksite_id: a site that leaves the project matches no more. An
-- older Worker ignores it and shows the document on the one site only. No personal data.
ALTER TABLE attached_files ADD COLUMN also_worksite_ids TEXT
  CHECK (also_worksite_ids IS NULL OR json_valid(also_worksite_ids));
