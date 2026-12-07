-- Migration 0093: itemised quotations (B1, ADR 0058). Administrators only.
--
-- A tax code is the company's own label with the rate an administrator typed, in hundredths of a
-- percent (2100 is 21%). Flie ships no rate. A code's label and rate never change once made; a
-- different rate is a new code and an old one is archived, so every line that names a code keeps
-- meaning what it meant. Each line also copies the label and rate, so a frozen version reads on
-- its own.
CREATE TABLE quotation_tax_codes (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 40),
  rate_basis_points INTEGER NOT NULL CHECK (rate_basis_points BETWEEN 0 AND 10000),
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- A quotation for one project: a series of numbered versions. The id is chosen by the browser.
CREATE TABLE quotations (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects (id),
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX quotations_project ON quotations (project_id);

-- One version of a quotation. Draft, then sent for review, then accepted or rejected. Only a
-- draft changes; an accepted or rejected version is never updated again, and an amendment is a
-- new draft with the next number that copies the lines of the version it starts from. The totals
-- are recomputed by the server and stored when the version is sent; the accepted version with
-- the highest number is the quotation's part of the project budget.
CREATE TABLE quotation_revisions (
  id TEXT PRIMARY KEY,
  quotation_id TEXT NOT NULL REFERENCES quotations (id),
  number INTEGER NOT NULL CHECK (number BETWEEN 1 AND 50),
  based_on_id TEXT REFERENCES quotation_revisions (id),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  state TEXT NOT NULL CHECK (state IN ('draft', 'in-review', 'accepted', 'rejected')),
  -- Euro cents, set when sent; cost is null when a line has no cost.
  net_cents INTEGER CHECK (net_cents IS NULL OR net_cents >= 0),
  tax_cents INTEGER CHECK (tax_cents IS NULL OR tax_cents >= 0),
  gross_cents INTEGER CHECK (gross_cents IS NULL OR gross_cents >= 0),
  cost_cents INTEGER CHECK (cost_cents IS NULL OR cost_cents >= 0),
  version INTEGER NOT NULL DEFAULT 1,
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  sent_by TEXT REFERENCES users (id),
  sent_at TEXT,
  decided_by TEXT REFERENCES users (id),
  decided_at TEXT,
  UNIQUE (quotation_id, number),
  CHECK ((state = 'draft') = (sent_at IS NULL)),
  CHECK ((state IN ('accepted', 'rejected')) = (decided_at IS NOT NULL)),
  CHECK (state = 'draft' OR (net_cents IS NOT NULL AND tax_cents IS NOT NULL
    AND gross_cents = net_cents + tax_cents))
) STRICT;

-- At most one open version (draft or sent) per quotation.
CREATE UNIQUE INDEX quotation_revisions_open ON quotation_revisions (quotation_id)
  WHERE state IN ('draft', 'in-review');

-- A line of one version. Quantities are thousandths of the unit, money is euro cents. The cost
-- per unit is the company's own estimate and is never shown outside the administrators' pages.
CREATE TABLE quotation_lines (
  id TEXT PRIMARY KEY,
  revision_id TEXT NOT NULL REFERENCES quotation_revisions (id),
  position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 200),
  -- The line of the earlier version this one was copied from, so later work can follow a line.
  source_line_id TEXT REFERENCES quotation_lines (id),
  kind TEXT NOT NULL CHECK (kind IN ('labour', 'material', 'machine', 'other')),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 200),
  quantity_thousandths INTEGER NOT NULL CHECK (quantity_thousandths BETWEEN 1 AND 1000000000),
  unit TEXT NOT NULL,
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents BETWEEN 0 AND 1000000000),
  unit_cost_cents INTEGER CHECK (unit_cost_cents IS NULL
    OR unit_cost_cents BETWEEN 0 AND 1000000000),
  tax_code_id TEXT NOT NULL REFERENCES quotation_tax_codes (id),
  tax_label TEXT NOT NULL CHECK (length(tax_label) BETWEEN 1 AND 40),
  tax_rate_basis_points INTEGER NOT NULL CHECK (tax_rate_basis_points BETWEEN 0 AND 10000),
  -- Rounded half up from quantity × unit price; recomputed by the server on every save.
  net_cents INTEGER NOT NULL CHECK (net_cents >= 0),
  UNIQUE (revision_id, position)
) STRICT;

CREATE INDEX quotation_lines_revision ON quotation_lines (revision_id, position);
CREATE INDEX quotation_lines_tax_code ON quotation_lines (tax_code_id);
