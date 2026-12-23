-- Migration 0147: renovation premium sheet per invoice (BC17, ADR 0088).
-- Administrators only. The office tags invoice lines with a premium category and types the facts a
-- region asks the contractor for; the browser works out what is missing from versioned rules. No
-- rule reads these facts on the server, and nothing is applied for, signed or refused.

CREATE TABLE premium_sheets (
  invoice_id TEXT PRIMARY KEY REFERENCES invoices (id),
  -- The site the works were done on; its recorded region decides which rules are shown.
  worksite_id TEXT REFERENCES worksites (id),
  -- Which Flemish rule version: the customer applies before 1 March 2026, or from that day.
  applied TEXT CHECK (applied IS NULL OR applied IN ('before-march-2026', 'from-march-2026')),
  -- Whether the invoice is in the applicant's name; the applicant is not recorded.
  applicant_named TEXT CHECK (applicant_named IS NULL OR applicant_named IN ('yes', 'no')),
  works_done_on TEXT CHECK (works_done_on IS NULL OR length(works_done_on) = 10),
  -- {"<invoice line>": {"kind": "roof-insulation", "values": {"rd": "4.5"}}}, checked by the server.
  lines TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(lines) AND json_type(lines) = 'object'),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at TEXT NOT NULL
) STRICT;

-- The sheet as printed, word for word, for an issued invoice. Never changed: a later rule version
-- or a later fact makes a new statement.
CREATE TABLE premium_statements (
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices (id),
  rules_version INTEGER NOT NULL CHECK (rules_version >= 1),
  content TEXT NOT NULL CHECK (json_valid(content) AND length(content) <= 100000),
  issued_by TEXT NOT NULL REFERENCES users (id),
  issued_at TEXT NOT NULL
) STRICT;
CREATE INDEX premium_statements_invoice ON premium_statements (invoice_id, issued_at);
