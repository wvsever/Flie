-- Migration 0115: invoices and credit notes received from suppliers (BC38, ADR 0080). The main
-- facts only: who sent it, its number and day, the amounts, and the project a person linked it to.
-- Not an archive: the company keeps the invoice itself. A sole trader's invoice is personal data, so
-- a row goes after the company's own years for payments (company_choices.payment_years), counted
-- from the invoice day, or when an administrator removes it.
CREATE TABLE supplier_invoices (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('invoice', 'credit-note')),
  -- A Belgian company number, 10 digits, checked with its mod-97 check digits by the server.
  company_number TEXT NOT NULL CHECK (length(company_number) = 10
    AND company_number GLOB '[01][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'),
  -- The supplier's name as on the invoice.
  supplier_name TEXT NOT NULL CHECK (length(supplier_name) BETWEEN 1 AND 160),
  number TEXT NOT NULL CHECK (length(number) BETWEEN 1 AND 60),
  issued_on TEXT NOT NULL CHECK (issued_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  due_on TEXT CHECK (due_on IS NULL OR due_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Euro cents, positive on a credit note too: kind says which way it counts.
  net_cents INTEGER NOT NULL CHECK (net_cents BETWEEN 0 AND 10000000000),
  vat_cents INTEGER NOT NULL CHECK (vat_cents BETWEEN 0 AND 10000000000),
  -- Null until a person links it to a project.
  project_id TEXT REFERENCES projects (id) ON DELETE SET NULL,
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL
) STRICT;

-- The same document received twice is booked once.
CREATE UNIQUE INDEX supplier_invoices_document
  ON supplier_invoices (company_number, kind, issued_on, number COLLATE NOCASE);
CREATE INDEX supplier_invoices_issued ON supplier_invoices (issued_on);
CREATE INDEX supplier_invoices_project ON supplier_invoices (project_id);
