-- Migration 0235: six more VAT treatments on an invoice line (BC10, ADR 0174): schools, social
-- housing, housing for people with a disability at 6%, and housing under social policy at 12%.

-- SQLite cannot change a CHECK in place, so the table is rebuilt. No table, trigger or view refers
-- to it, and the previous Worker writes only the treatments that were there.
CREATE TABLE invoice_line_vat_next (
  line_id TEXT PRIMARY KEY REFERENCES invoice_lines (id),
  treatment TEXT NOT NULL
    CHECK (treatment IN ('normal', 'reverse-charge', 'renovation', 'rebuild', 'heat-pump',
      'education', 'social-housing', 'adapted-home', 'disability-housing', 'public-housing',
      'social-letting')),
  -- The version of the browser's rules the office saw when it confirmed.
  rules_version INTEGER NOT NULL CHECK (rules_version >= 1),
  confirmed_by TEXT NOT NULL REFERENCES users (id),
  confirmed_at TEXT NOT NULL
) STRICT;
INSERT INTO invoice_line_vat_next (line_id, treatment, rules_version, confirmed_by, confirmed_at)
  SELECT line_id, treatment, rules_version, confirmed_by, confirmed_at FROM invoice_line_vat;
DROP TABLE invoice_line_vat;
ALTER TABLE invoice_line_vat_next RENAME TO invoice_line_vat;
