-- Migration 0189: the file for the claim when a customer or subcontractor goes bankrupt (BC77,
-- ADR 0136). A company choice, off by default, for administrators only: a sole trader's bankruptcy
-- is personal data. Flie enters no claim. A closed file goes after the company's years for payments
-- (company_choices.payment_years); an open one stays.
CREATE TABLE bankruptcy_files (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  party_kind TEXT NOT NULL CHECK (party_kind IN ('customer', 'subcontractor')),
  party_name TEXT NOT NULL CHECK (length(party_name) BETWEEN 1 AND 160),
  company_number TEXT CHECK (company_number IS NULL OR length(company_number) = 10),
  judgment_on TEXT NOT NULL CHECK (length(judgment_on) = 10),
  -- The last day to enter the claim, as the judgment says; never worked out by Flie.
  claim_by TEXT CHECK (claim_by IS NULL OR claim_by >= judgment_on),
  court TEXT CHECK (court IS NULL OR length(court) BETWEEN 1 AND 120),
  -- The trustee and their office address, as the judgment names them.
  trustee TEXT CHECK (trustee IS NULL OR length(trustee) BETWEEN 1 AND 200),
  -- The day the office entered the claim, and the receipt's reference.
  entered_on TEXT CHECK (entered_on IS NULL OR entered_on >= judgment_on),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  closed_on TEXT CHECK (closed_on IS NULL OR closed_on >= judgment_on),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

CREATE INDEX bankruptcy_files_closed ON bankruptcy_files (closed_on);

CREATE TABLE bankruptcy_lines (
  file_id TEXT NOT NULL REFERENCES bankruptcy_files (id),
  position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 100),
  kind TEXT NOT NULL CHECK (kind IN ('invoice', 'work', 'material', 'other')),
  -- An issued invoice of the company, for the first kind only. Flie never deletes one.
  invoice_id TEXT REFERENCES invoices (id),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 200),
  -- Euro cents; null while the office has no amount.
  amount_cents INTEGER CHECK (amount_cents IS NULL OR amount_cents BETWEEN 0 AND 100000000000),
  PRIMARY KEY (file_id, position),
  CHECK (invoice_id IS NULL OR kind = 'invoice')
) STRICT;
