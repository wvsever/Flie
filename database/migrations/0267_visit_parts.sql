-- Migration 0267: the parts used at a visit to an appliance (BC57, ADR 0116 and ADR 0176
-- amendments), as one free line. Not known stays null. Facts about the work, never about a person.
ALTER TABLE appliance_visits ADD COLUMN parts TEXT
  CHECK (parts IS NULL OR length(parts) BETWEEN 1 AND 500);
