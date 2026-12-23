-- Migration 0144: a register of equipment inspections, a company choice that is off by default (BC37,
-- from BC8, ADR 0111). What was inspected, by which company, the day, what the report concluded and
-- where the office keeps it: never a copy or a person's name. Flie knows no interval; a next day is
-- typed from the report. A line is corrected by removing it and recording it again.
ALTER TABLE company_choices ADD COLUMN equipment_register INTEGER NOT NULL DEFAULT 0
  CHECK (equipment_register IN (0, 1));
ALTER TABLE company_choices ADD COLUMN equipment_register_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN equipment_register_changed_by TEXT REFERENCES users (id);

CREATE TABLE equipment_inspections (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('lifting', 'scaffold', 'fall-protection', 'electrical', 'other')),
  equipment TEXT NOT NULL CHECK (length(equipment) BETWEEN 1 AND 80),
  -- A serial or fleet number.
  identifier TEXT CHECK (identifier IS NULL OR length(identifier) BETWEEN 1 AND 40),
  -- Where it stood; the line stays when an old site is deleted.
  worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL,
  inspected_on TEXT NOT NULL CHECK (inspected_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The company or service that inspected it, never a person.
  inspected_by TEXT NOT NULL CHECK (length(inspected_by) BETWEEN 1 AND 80),
  -- As the report states it.
  result TEXT NOT NULL CHECK (result IN ('clear', 'remarks', 'out-of-use')),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  -- The day the report names for the next inspection.
  next_on TEXT CHECK (next_on IS NULL OR (
    next_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND next_on > inspected_on)),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX equipment_inspections_worksite ON equipment_inspections (worksite_id, inspected_on);
