-- Migration 0252: files attached to a record (ADRs 0188 and 0189): photos with an event on public
-- works (BC43), the photo of a signed fire permission (BC61), and a project's product, as-built and
-- maintenance documents (BC40, BC62). One table, so one rule covers them all: each file is sealed
-- with the installation's key of ADR 0153 before it reaches the private bucket (attached/<uuid>),
-- counts in the photo budget, and is readable once state is 'stored'. No uploader is kept here; the
-- audit event holds who added it.
--
-- A file belongs to exactly one record. When that record is deleted the reference becomes NULL, so
-- the row still names the object: nobody can read it any more, and the nightly run deletes both.
CREATE TABLE attached_files (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  public_event_id TEXT REFERENCES public_events (id) ON DELETE SET NULL,
  -- The work order whose fire permission it shows.
  work_order_id TEXT REFERENCES work_orders (id) ON DELETE SET NULL,
  project_id TEXT REFERENCES projects (id) ON DELETE SET NULL,
  -- Only for a project's document. The part is one of the energy evidence (BC62).
  document_kind TEXT CHECK (document_kind IS NULL
    OR document_kind IN ('product', 'as-built', 'manual', 'other')),
  title TEXT CHECK (title IS NULL OR length(title) BETWEEN 1 AND 120),
  energy_part TEXT CHECK (energy_part IS NULL OR (document_kind = 'product' AND energy_part IN (
    'insulation', 'glazing', 'heating', 'hot-water', 'ventilation', 'sun-shading',
    'solar-water-heater', 'solar-panels', 'lighting'))),
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object; empty while a document is only announced.
  content_type TEXT CHECK (content_type IS NULL
    OR content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT CHECK (sha256 IS NULL OR length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  CHECK ((public_event_id IS NOT NULL) + (work_order_id IS NOT NULL) + (project_id IS NOT NULL) <= 1),
  CHECK (project_id IS NULL OR (document_kind IS NOT NULL AND title IS NOT NULL)),
  CHECK (state = 'reserved'
    OR (content_type IS NOT NULL AND size_bytes IS NOT NULL AND sha256 IS NOT NULL))
) STRICT;

CREATE INDEX attached_files_event ON attached_files (public_event_id)
  WHERE public_event_id IS NOT NULL;
CREATE INDEX attached_files_order ON attached_files (work_order_id) WHERE work_order_id IS NOT NULL;
CREATE INDEX attached_files_project ON attached_files (project_id) WHERE project_id IS NOT NULL;
