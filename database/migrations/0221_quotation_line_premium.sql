-- Migration 0221: optional product facts for a renovation premium on a quotation line (BC17,
-- ADR 0166): {"kind": "roof-insulation", "values": {"rd": "4.5"}}, checked by the server. They
-- describe products, never a person, and are offered on the premium sheet of the invoice.
ALTER TABLE quotation_lines ADD COLUMN premium TEXT
  CHECK (premium IS NULL OR (json_valid(premium) AND json_type(premium) = 'object'));
