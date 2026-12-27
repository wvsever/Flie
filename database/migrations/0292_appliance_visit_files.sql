-- Migration 0292: the certificate itself with a maintenance visit (BC57, ADR 0116 amendment of
-- 26 December 2026): a scan or PDF. Sealed with the installation's key of ADR 0153 before it reaches
-- the private bucket (attached/<uuid>), counted in the storage budget, and readable once state is
-- 'stored'. No uploader is kept here; the audit event holds it.
--
-- When the visit goes, the reference becomes NULL: nobody can read the file any more, and the
-- nightly run deletes the row and its object. A table of its own for the reason in migration 0290.
CREATE TABLE appliance_visit_files (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  visit_id TEXT REFERENCES appliance_visits (id) ON DELETE SET NULL,
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object.
  content_type TEXT NOT NULL
    CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX appliance_visit_files_visit ON appliance_visit_files (visit_id);
