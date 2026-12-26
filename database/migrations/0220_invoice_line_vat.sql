-- Migration 0220: the VAT treatment the office confirmed per invoice line, and long statements
-- on a tax code (BC10, ADR 0165). The browser suggests a treatment from the office's answers; the
-- answers themselves are not stored. Additive: the previous Worker ignores both.

CREATE TABLE invoice_line_vat (
  line_id TEXT PRIMARY KEY REFERENCES invoice_lines (id),
  treatment TEXT NOT NULL
    CHECK (treatment IN ('normal', 'reverse-charge', 'renovation', 'rebuild', 'heat-pump')),
  -- The version of the browser's rules the office saw when it confirmed.
  rules_version INTEGER NOT NULL CHECK (rules_version >= 1),
  confirmed_by TEXT NOT NULL REFERENCES users (id),
  confirmed_at TEXT NOT NULL
) STRICT;

-- invoice_note holds at most 300 characters, less than the statements the VAT decrees prescribe.
-- A longer statement goes here and leaves invoice_note empty, so no table is rebuilt.
ALTER TABLE invoice_tax_codes ADD COLUMN long_note TEXT
  CHECK (long_note IS NULL OR length(long_note) BETWEEN 1 AND 2000);
