-- Migration 0048: temporary agency workers and agency invoices (BC15, ADR 0038).
-- An employer may be a temporary work agency: the legal employer of the workers it places here,
-- engaged by the existing dated engagements. Administrators type, per agency and ISO week, the
-- hours each worker's line on the agency's invoice lists, with the invoice's reference and never
-- a copy of it, and accept or dispute each line with a note. Nothing is received from an agency.
ALTER TABLE employers ADD COLUMN temporary_agency INTEGER NOT NULL DEFAULT 0
  CHECK (temporary_agency IN (0, 1) AND NOT (temporary_agency = 1 AND own_company = 1));

CREATE TABLE agency_invoice_lines (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  employer_id TEXT NOT NULL REFERENCES employers (id),
  week_start TEXT NOT NULL CHECK (week_start GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  worker_id TEXT NOT NULL REFERENCES workers (id),
  invoice_reference TEXT NOT NULL CHECK (length(invoice_reference) BETWEEN 1 AND 40),
  -- The hours the invoice lists for this worker and week, in whole minutes; at most 7 × 24 hours.
  invoiced_minutes INTEGER NOT NULL CHECK (invoiced_minutes BETWEEN 0 AND 10080),
  decision TEXT NOT NULL DEFAULT 'open' CHECK (decision IN ('open', 'accepted', 'disputed')),
  decision_note TEXT CHECK (decision_note IS NULL OR length(decision_note) BETWEEN 1 AND 300),
  -- The approved minutes the decision was made against, copied from the approval snapshot.
  decided_approved_minutes INTEGER CHECK (decided_approved_minutes IS NULL OR decided_approved_minutes >= 0),
  -- The member who decided, as in the audit trail.
  decided_by TEXT,
  decided_at TEXT,
  withdrawn_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((decision = 'open') = (decided_at IS NULL)),
  CHECK ((decision = 'open') = (decided_by IS NULL)),
  CHECK (decision <> 'open' OR (decision_note IS NULL AND decided_approved_minutes IS NULL)),
  CHECK (decision <> 'disputed' OR decision_note IS NOT NULL)
) STRICT;

-- One current line per agency, week and worker; a withdrawn line makes room for a new one.
CREATE UNIQUE INDEX agency_invoice_lines_current
  ON agency_invoice_lines (employer_id, week_start, worker_id) WHERE withdrawn_at IS NULL;
CREATE INDEX agency_invoice_lines_week ON agency_invoice_lines (week_start);
CREATE INDEX agency_invoice_lines_worker ON agency_invoice_lines (worker_id, week_start);
