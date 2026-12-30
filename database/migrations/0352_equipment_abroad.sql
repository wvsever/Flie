-- Migration 0352: own tools and machines sent to a site in another EU country, the list for VAT
-- (BC122, ADR 0249; royal decree no. 1, arts. 23 and 24). Company data: no person has a field.
CREATE TABLE equipment_abroad (
  id TEXT PRIMARY KEY,
  -- Without gaps by the office's own care; never used twice.
  number INTEGER NOT NULL UNIQUE CHECK (number BETWEEN 1 AND 999999),
  -- A line stays for the accountant when the tool or site is removed.
  tool_id TEXT REFERENCES tools (id) ON DELETE SET NULL,
  worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL,
  left_on TEXT NOT NULL,
  country TEXT NOT NULL CHECK (length(country) = 2),
  -- Name and address where it went, and the company's VAT number there, if it has one.
  recipient TEXT NOT NULL CHECK (length(recipient) BETWEEN 1 AND 200),
  vat_number TEXT CHECK (vat_number IS NULL OR length(vat_number) BETWEEN 1 AND 20),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  identifier TEXT CHECK (identifier IS NULL OR length(identifier) BETWEEN 1 AND 40),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 9999),
  value_cents INTEGER CHECK (value_cents IS NULL OR value_cents BETWEEN 0 AND 100000000000),
  document TEXT CHECK (document IS NULL OR length(document) BETWEEN 1 AND 60),
  returned_on TEXT CHECK (returned_on IS NULL OR returned_on >= left_on),
  returned_quantity INTEGER CHECK (returned_quantity IS NULL OR returned_quantity BETWEEN 0 AND 9999),
  -- Why some or all of it does not come back; the line is then closed.
  not_returned TEXT CHECK (not_returned IS NULL OR length(not_returned) BETWEEN 1 AND 160),
  -- Day and number in the invoice book of the invoices about it (art. 24, 11°).
  invoices TEXT CHECK (invoices IS NULL OR length(invoices) BETWEEN 1 AND 160),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX equipment_abroad_tool ON equipment_abroad (tool_id);
CREATE INDEX equipment_abroad_worksite ON equipment_abroad (worksite_id);
