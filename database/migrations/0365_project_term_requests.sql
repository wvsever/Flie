-- Migration 0365: the extra days asked of a customer, and the answer (BC97, ADR 0222 amendment of
-- 1 January 2027). One line per request about the term of a project. The term itself does not
-- follow it: the office fills in the agreed days there. The form asks for no names.
-- Deleted with the project (ADR 0012).
CREATE TABLE project_term_requests (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id) ON DELETE CASCADE,
  asked_on TEXT NOT NULL CHECK (asked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  days INTEGER NOT NULL CHECK (days BETWEEN 1 AND 3650),
  reason TEXT CHECK (length(reason) BETWEEN 1 AND 1000),
  -- The days the customer agreed to, 0 when refused; null together with the day while it is open.
  agreed_days INTEGER CHECK (agreed_days BETWEEN 0 AND 3650),
  answered_on TEXT CHECK (answered_on >= asked_on
    AND answered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((agreed_days IS NULL) = (answered_on IS NULL))
) STRICT;
CREATE INDEX project_term_requests_project ON project_term_requests (project_id);
