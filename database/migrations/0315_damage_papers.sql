-- Migration 0315: the papers of a damage or theft file (BC73, ADR 0139 amendment of 29 December 2026):
-- the insurer's letters, the expert's report, a repair quote. Sealed with the installation's key of
-- ADR 0153 before they reach the private bucket (attached/<uuid>), counted in the storage budget, and
-- readable once state is 'stored'. No uploader is kept here; the audit event holds it.
--
-- When the damage file goes, the reference becomes NULL: nobody can read the paper any more, and the
-- nightly run deletes the row and its object. A table of its own for the reason in migration 0290.
CREATE TABLE damage_papers (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  file_id TEXT REFERENCES damage_files (id) ON DELETE SET NULL,
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object.
  content_type TEXT NOT NULL
    CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX damage_papers_file ON damage_papers (file_id);
