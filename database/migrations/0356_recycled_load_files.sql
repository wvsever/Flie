-- Migration 0356: the paper itself of recycled material (BC104, ADR 0229 amendment of 31 December
-- 2026): the declaration, the signed agreement or the certificate. Sealed with the installation's key
-- of ADR 0153 before it reaches the private bucket (attached/<uuid>), counted in the storage budget,
-- and readable once state is 'stored'. No uploader is kept here; the audit event holds it.
--
-- When the mark or its delivery goes, the reference becomes NULL: nobody can read the paper any more,
-- and the nightly run deletes the row and its object. A table of its own for the reason in 0290.
CREATE TABLE recycled_load_files (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  delivery_id TEXT REFERENCES recycled_loads (delivery_id) ON DELETE SET NULL,
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object.
  content_type TEXT NOT NULL
    CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX recycled_load_files_delivery ON recycled_load_files (delivery_id);
