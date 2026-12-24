-- BC59, ADR 0120: a quotation version can say that the request for a price held a safety and
-- health plan. The office types the plan's reference, which papers were asked and how the company
-- takes the plan into account, and marks the lines that are prevention measures. No personal data.
ALTER TABLE quotation_revisions ADD COLUMN safety_plan INTEGER NOT NULL DEFAULT 0
  CHECK (safety_plan IN (0, 1));
ALTER TABLE quotation_revisions ADD COLUMN safety_plan_reference TEXT
  CHECK (safety_plan_reference IS NULL OR length(safety_plan_reference) BETWEEN 1 AND 60);
ALTER TABLE quotation_revisions ADD COLUMN safety_plan_parts TEXT
  CHECK (safety_plan_parts IS NULL OR length(safety_plan_parts) BETWEEN 1 AND 300);
ALTER TABLE quotation_revisions ADD COLUMN safety_plan_approach TEXT
  CHECK (safety_plan_approach IS NULL OR length(safety_plan_approach) BETWEEN 1 AND 4000);
ALTER TABLE quotation_lines ADD COLUMN prevention INTEGER NOT NULL DEFAULT 0
  CHECK (prevention IN (0, 1));
