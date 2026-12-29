-- Migration 0316: the signed copy of a quotation (BC69, ADR 0067 amendment of 29 December 2026), kept
-- with the version the customer signed. Sealed with the installation's key of ADR 0153 before it
-- reaches the private bucket (attached/<uuid>), counted in the storage budget, and readable once state
-- is 'stored'. No uploader is kept here; the audit event holds it.
--
-- Flie does not delete quotations, so the reference is set to NULL when a customer of the project is
-- erased or deleted, or the project was archived longer ago than the period of ended records: nobody
-- can read the copy any more, and the nightly run deletes the row and its object. A table of its own
-- for the reason in migration 0290.
CREATE TABLE quotation_signed_copies (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  revision_id TEXT REFERENCES quotation_revisions (id) ON DELETE SET NULL,
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object.
  content_type TEXT NOT NULL
    CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX quotation_signed_copies_revision ON quotation_signed_copies (revision_id);
