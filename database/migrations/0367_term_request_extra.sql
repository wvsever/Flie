-- Migration 0367: which extra work of the project a request for extra days is about (BC97, ADR 0222
-- amendment of 1 January 2027), so that the letter says what was asked before. Empty for any other
-- reason. An extra is a quotation; its page offers only the approved ones of the same project. No
-- personal data.
ALTER TABLE project_term_requests ADD COLUMN extra_id TEXT
  REFERENCES quotations (id) ON DELETE SET NULL;
