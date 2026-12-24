-- Migration 0160: hazardous products with their safety data sheets, the sites they are used on, and
-- the diisocyanate training as a safety qualification (BC49, ADR 0114).

-- SQLite cannot change a CHECK in place, so the table is rebuilt with one more kind and the level of
-- the training. No table, trigger or view refers to it.
CREATE TABLE safety_qualifications_next (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worker_id TEXT NOT NULL REFERENCES workers (id),
  kind TEXT NOT NULL CHECK (kind IN ('basic-safety', 'work-at-height', 'scaffolding',
    'forklift', 'crane', 'first-aid', 'diisocyanate-training', 'other')),
  -- The name of the course or certificate; required for 'other'.
  label TEXT CHECK (label IS NULL OR length(label) BETWEEN 1 AND 60),
  issuer TEXT CHECK (issuer IS NULL OR length(issuer) BETWEEN 1 AND 60),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 40),
  -- The day it was obtained, or from which an exemption applies.
  obtained_on TEXT NOT NULL CHECK (obtained_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT CHECK (valid_until IS NULL OR (
    valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND valid_until >= obtained_on)),
  -- Set for an exemption: why the worker is exempt, as the company recorded it.
  exemption_reason TEXT CHECK (exemption_reason IS NULL OR length(exemption_reason) BETWEEN 1 AND 160),
  withdrawn_on TEXT CHECK (withdrawn_on IS NULL OR withdrawn_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  exemption_ground TEXT CHECK (exemption_ground IS NULL OR exemption_ground IN ('other-training',
    'experience', 'established-abroad', 'vca-certificate', 'constructiv', 'sector-experience',
    'agency-safety-pass')),
  -- The level the certificate of a diisocyanate training names; which one a task needs is the
  -- office's to decide.
  training_level TEXT CHECK (training_level IS NULL
    OR training_level IN ('general', 'intermediate', 'advanced')),
  CHECK (kind <> 'other' OR label IS NOT NULL),
  -- An exemption is not a certificate: it has no issuer or reference.
  CHECK (exemption_reason IS NULL OR (issuer IS NULL AND reference IS NULL)),
  CHECK (kind = 'diisocyanate-training' OR training_level IS NULL),
  CHECK (kind <> 'diisocyanate-training' OR exemption_reason IS NULL)
) STRICT;

INSERT INTO safety_qualifications_next (id, worker_id, kind, label, issuer, reference, obtained_on,
  valid_until, exemption_reason, withdrawn_on, version, created_at, updated_at, exemption_ground)
SELECT id, worker_id, kind, label, issuer, reference, obtained_on, valid_until, exemption_reason,
  withdrawn_on, version, created_at, updated_at, exemption_ground
FROM safety_qualifications;

DROP TABLE safety_qualifications;
ALTER TABLE safety_qualifications_next RENAME TO safety_qualifications;
CREATE INDEX safety_qualifications_worker ON safety_qualifications (worker_id);

-- The office's list of products. Company data: no person, no exposure and no health data.
CREATE TABLE hazardous_products (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  supplier TEXT CHECK (supplier IS NULL OR length(supplier) BETWEEN 1 AND 80),
  -- Where the supplier publishes the safety data sheet.
  sheet_url TEXT CHECK (sheet_url IS NULL OR (length(sheet_url) <= 500 AND sheet_url LIKE 'https://%')),
  -- The date and language the sheet itself states.
  sheet_on TEXT CHECK (sheet_on IS NULL OR sheet_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  sheet_language TEXT CHECK (sheet_language IS NULL OR sheet_language IN ('nl', 'fr', 'de', 'en', 'other')),
  -- Whether the label or sheet says that it contains diisocyanates from 0.1%, as a person read it.
  diisocyanates TEXT NOT NULL CHECK (diisocyanates IN ('yes', 'no', 'unknown')),
  -- The sheet as a private PDF (product-sheets/<uuid>) in the photo budget. The key is written
  -- before the file, so a file never exists without its row; readable once stored_at is set.
  object_key TEXT UNIQUE,
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 5242880),
  stored_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((object_key IS NULL) = (size_bytes IS NULL)),
  CHECK (stored_at IS NULL OR object_key IS NOT NULL)
) STRICT;

-- Where a product is used: on a site, or for one work order there.
CREATE TABLE hazardous_product_sites (
  product_id TEXT NOT NULL REFERENCES hazardous_products (id) ON DELETE CASCADE,
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  work_order_id TEXT REFERENCES work_orders (id) ON DELETE CASCADE,
  -- The delivery the office recognised it in, if any (BC13).
  delivery_id TEXT REFERENCES purchase_deliveries (id) ON DELETE SET NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (product_id, worksite_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX hazardous_product_sites_site ON hazardous_product_sites (worksite_id);
CREATE INDEX hazardous_product_sites_order ON hazardous_product_sites (work_order_id);
CREATE INDEX hazardous_product_sites_delivery ON hazardous_product_sites (delivery_id);

-- Whether a worker's phone offers the sheets of the sites they are assigned to today. Off by
-- default, like the other worker-screen choices, and part of the same card and change stamp.
ALTER TABLE company_choices ADD COLUMN worker_product_sheets INTEGER NOT NULL DEFAULT 0
  CHECK (worker_product_sheets IN (0, 1));
