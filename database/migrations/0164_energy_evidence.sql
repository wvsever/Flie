-- Migration 0164: per project, what its trades used that counts for the energy performance
-- declaration, linked to what Flie already holds (BC62, ADR 0117). A company choice, off by default,
-- and a worker-screen choice for the reminder to photograph insulation, off as well.
ALTER TABLE company_choices ADD COLUMN energy_evidence INTEGER NOT NULL DEFAULT 0
  CHECK (energy_evidence IN (0, 1));
ALTER TABLE company_choices ADD COLUMN energy_evidence_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN energy_evidence_changed_by TEXT REFERENCES users (id);
ALTER TABLE company_choices ADD COLUMN worker_energy_photo INTEGER NOT NULL DEFAULT 0
  CHECK (worker_energy_photo IN (0, 1));

-- A row says that an energy performance reporter is involved in the project.
CREATE TABLE project_energy_files (
  project_id TEXT PRIMARY KEY REFERENCES projects (id),
  asked_on TEXT CHECK (asked_on IS NULL OR asked_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  given_on TEXT CHECK (given_on IS NULL OR given_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE project_energy_parts (
  project_id TEXT NOT NULL REFERENCES project_energy_files (project_id),
  part TEXT NOT NULL CHECK (part IN ('insulation', 'glazing', 'heating', 'hot-water', 'ventilation',
    'sun-shading', 'solar-water-heater', 'solar-panels', 'lighting')),
  product TEXT CHECK (product IS NULL OR length(product) BETWEEN 1 AND 120),
  thickness_mm INTEGER CHECK (thickness_mm IS NULL OR thickness_mm BETWEEN 1 AND 2000),
  PRIMARY KEY (project_id, part)
) STRICT, WITHOUT ROWID;

-- What shows a part: a delivered line, booked material, a work-order photo or a quotation line. No
-- foreign key: the record keeps its own retention, and the page says when it is gone.
CREATE TABLE project_energy_links (
  project_id TEXT NOT NULL,
  part TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('delivery', 'material', 'photo', 'quotation')),
  record_id TEXT NOT NULL,
  -- The position of the delivered line; 0 for the other kinds.
  line INTEGER NOT NULL DEFAULT 0 CHECK (line BETWEEN 0 AND 30),
  PRIMARY KEY (project_id, part, kind, record_id, line),
  FOREIGN KEY (project_id, part) REFERENCES project_energy_parts (project_id, part)
) STRICT, WITHOUT ROWID;
