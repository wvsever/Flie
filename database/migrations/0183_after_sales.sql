-- Migration 0183: complaints and repairs after handover (BC64, ADR 0130), a company choice that is
-- off by default. One file per complaint, also about an archived site. Flie never decides whether a
-- guarantee applies: `basis` is what the office typed.
-- Personal data: who reported it, an address and photos taken at a customer's. A closed file goes
-- with its photos after the years on Company choices; an open one stays.
CREATE TABLE after_sales_files (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- A site in Flie, or an address typed for older work; one of the two.
  worksite_id TEXT REFERENCES worksites (id),
  place TEXT CHECK (length(place) BETWEEN 1 AND 200),
  reported_on TEXT NOT NULL CHECK (reported_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  reported_by TEXT CHECK (length(reported_by) BETWEEN 1 AND 120),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 1000),
  basis TEXT NOT NULL CHECK (basis IN ('undecided', 'guarantee', 'paid')),
  state TEXT NOT NULL CHECK (state IN ('new', 'planned', 'waiting', 'done', 'refused')),
  next_step TEXT CHECK (length(next_step) BETWEEN 1 AND 200),
  next_by TEXT CHECK (next_by GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Kept when a refused file is opened again.
  refusal TEXT CHECK (length(refusal) BETWEEN 1 AND 300),
  closed_on TEXT CHECK (closed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- The first file about the same defect.
  repeat_of TEXT REFERENCES after_sales_files (id) ON DELETE SET NULL,
  -- The subcontractor or the supplier it is passed on to.
  employer_id TEXT REFERENCES employers (id) ON DELETE SET NULL,
  supplier TEXT CHECK (length(supplier) BETWEEN 1 AND 120),
  -- The supplier's invoice or delivery note, by number.
  supplier_reference TEXT CHECK (length(supplier_reference) BETWEEN 1 AND 60),
  -- What was made from it; each has its own retention.
  visit_id TEXT REFERENCES visits (id) ON DELETE SET NULL,
  work_order_id TEXT REFERENCES work_orders (id) ON DELETE SET NULL,
  snag_id TEXT REFERENCES snags (id) ON DELETE SET NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((worksite_id IS NULL) <> (place IS NULL)),
  CHECK ((state IN ('done', 'refused')) = (closed_on IS NOT NULL)),
  CHECK (state <> 'refused' OR refusal IS NOT NULL),
  CHECK (closed_on IS NULL OR closed_on >= reported_on),
  CHECK (repeat_of IS NULL OR repeat_of <> id)
) STRICT;
CREATE INDEX after_sales_files_site ON after_sales_files (worksite_id);
CREATE INDEX after_sales_files_closed ON after_sales_files (closed_on);
CREATE INDEX after_sales_files_repeat ON after_sales_files (repeat_of) WHERE repeat_of IS NOT NULL;
CREATE INDEX after_sales_files_employer ON after_sales_files (employer_id) WHERE employer_id IS NOT NULL;
CREATE INDEX after_sales_files_visit ON after_sales_files (visit_id) WHERE visit_id IS NOT NULL;
CREATE INDEX after_sales_files_order ON after_sales_files (work_order_id) WHERE work_order_id IS NOT NULL;
CREATE INDEX after_sales_files_snag ON after_sales_files (snag_id) WHERE snag_id IS NOT NULL;

-- Photos follow the work-order photo rules (ADR 0010) and count in the same storage budget, but
-- stay as long as their file.
CREATE TABLE after_sales_photos (
  id TEXT PRIMARY KEY,
  file_id TEXT NOT NULL REFERENCES after_sales_files (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;
CREATE INDEX after_sales_photos_file ON after_sales_photos (file_id, created_at);
CREATE INDEX after_sales_photos_reserved ON after_sales_photos (state, created_at);
