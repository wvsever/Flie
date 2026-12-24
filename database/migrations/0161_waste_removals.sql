-- Migration 0161: waste removals per site, a company choice that is off by default (BC52, ADR 0115).
-- One line for each container or van load: what left, where it went and where the receipt is. Flie
-- makes no official form, sends nothing and keeps a missing fact missing.
ALTER TABLE company_choices ADD COLUMN waste_register INTEGER NOT NULL DEFAULT 0
  CHECK (waste_register IN (0, 1));
ALTER TABLE company_choices ADD COLUMN waste_register_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN waste_register_changed_by TEXT REFERENCES users (id);

-- A received invoice the office marked as one for waste from a site; one invoice may name several.
CREATE TABLE waste_invoices (
  supplier_invoice_id TEXT NOT NULL REFERENCES supplier_invoices (id) ON DELETE CASCADE,
  worksite_id TEXT NOT NULL REFERENCES worksites (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  PRIMARY KEY (supplier_invoice_id, worksite_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX waste_invoices_site ON waste_invoices (worksite_id);

CREATE TABLE waste_removals (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  -- The site stays while a line is kept: the register names where the waste was made.
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  removed_on TEXT NOT NULL CHECK (removed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  -- Flie's own short list, not a list from a decree.
  stream TEXT NOT NULL CHECK (stream IN ('rubble', 'wood', 'metal', 'plasterboard',
    'cellular-concrete', 'roofing', 'insulation', 'plastic', 'paper', 'glass', 'green',
    'hazardous', 'asbestos', 'mixed', 'other')),
  description TEXT CHECK (description IS NULL OR length(description) BETWEEN 1 AND 120),
  -- The six digits of the European waste list, as the paper states them.
  waste_code TEXT CHECK (waste_code IS NULL OR waste_code GLOB '[0-9][0-9][0-9][0-9][0-9][0-9]'),
  kilograms INTEGER CHECK (kilograms IS NULL OR kilograms BETWEEN 1 AND 1000000),
  -- Who drove it away: a collector, or the company with its own waste.
  carrier TEXT NOT NULL CHECK (carrier IN ('collector', 'own')),
  transport_mode TEXT CHECK (transport_mode IS NULL OR transport_mode IN ('road', 'rail', 'water')),
  collector_role TEXT CHECK (collector_role IS NULL OR collector_role IN ('collector', 'dealer', 'broker')),
  collector_name TEXT CHECK (collector_name IS NULL OR length(collector_name) BETWEEN 1 AND 80),
  collector_address TEXT CHECK (collector_address IS NULL OR length(collector_address) BETWEEN 1 AND 160),
  collector_number TEXT CHECK (collector_number IS NULL OR length(collector_number) BETWEEN 1 AND 20),
  -- The container park or processor that took it.
  destination_name TEXT CHECK (destination_name IS NULL OR length(destination_name) BETWEEN 1 AND 80),
  destination_address TEXT CHECK (destination_address IS NULL OR length(destination_address) BETWEEN 1 AND 160),
  destination_number TEXT CHECK (destination_number IS NULL OR length(destination_number) BETWEEN 1 AND 20),
  processing TEXT CHECK (processing IS NULL OR processing IN ('landfill', 'energy-recovery',
    'incineration', 'reuse', 'composting', 'recycling', 'sorting', 'storage', 'drying', 'other')),
  -- What paper there is; empty while none is recorded.
  document_kind TEXT CHECK (document_kind IS NULL OR document_kind IN ('receipt',
    'identification-form', 'traceability-document', 'other')),
  document_number TEXT CHECK (document_number IS NULL OR length(document_number) BETWEEN 1 AND 60),
  paper_place TEXT CHECK (paper_place IS NULL OR length(paper_place) BETWEEN 1 AND 60),
  supplier_invoice_id TEXT REFERENCES supplier_invoices (id) ON DELETE SET NULL,
  -- The photo of the paper, a private object (waste-receipts/<uuid>) in the photo budget. The key is
  -- written before the file, so a file never exists without its line; readable once stored_at is set.
  object_key TEXT UNIQUE,
  content_type TEXT CHECK (content_type IS NULL OR content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 2097152),
  stored_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK ((object_key IS NULL) = (content_type IS NULL) AND (object_key IS NULL) = (size_bytes IS NULL)),
  CHECK (stored_at IS NULL OR object_key IS NOT NULL),
  -- A paper's number says nothing without its kind.
  CHECK (document_kind IS NOT NULL OR document_number IS NULL)
) STRICT;
CREATE INDEX waste_removals_site ON waste_removals (worksite_id, removed_on);
CREATE INDEX waste_removals_day ON waste_removals (removed_on);
CREATE INDEX waste_removals_invoice ON waste_removals (supplier_invoice_id);
