-- BC59, ADR 0196: extra work can say which prevention measure of an accepted quotation it orders
-- more of. It names the line of that accepted version, which never changes. No personal data.
ALTER TABLE quotation_extras ADD COLUMN measure_line_id TEXT REFERENCES quotation_lines (id);

CREATE INDEX quotation_extras_measure ON quotation_extras (measure_line_id);
