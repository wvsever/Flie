-- Migration 0260: a defect a customer reports from their own area (BC64, ADR 0193), a company
-- choice that is off by default. The report opens a complaint file; this row says which customer
-- did and keeps their own words, because the office may rewrite the file's description.
-- Personal data: free text by a customer. It goes with the file, and when the customer is erased.
CREATE TABLE customer_defect_reports (
  -- The id the customer's browser chose is the file's id, so a repeated request is recognised.
  file_id TEXT PRIMARY KEY REFERENCES after_sales_files (id) ON DELETE CASCADE,
  customer_id TEXT NOT NULL REFERENCES customers (id) ON DELETE CASCADE,
  note TEXT NOT NULL CHECK (length(note) BETWEEN 1 AND 1000),
  created_at TEXT NOT NULL
) STRICT;
CREATE INDEX customer_defect_reports_customer ON customer_defect_reports (customer_id, created_at);
