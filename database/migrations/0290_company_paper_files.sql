-- Migration 0290: the paper itself with a company paper (BC67, ADR 0137 amendment of 26 December 2026):
-- a scan or PDF of an insurance certificate, a lease or a contract. Sealed with the installation's
-- key of ADR 0153 before it reaches the private bucket (attached/<uuid>), counted in the storage
-- budget, and readable once state is 'stored'. No uploader is kept here; the audit event holds it.
--
-- A table of its own rather than a column of attached_files: the previous Worker's nightly run would
-- take a file that names no event, work order or project for a leftover and delete it.
--
-- When the paper goes, the reference becomes NULL: nobody can read the file any more, and the
-- nightly run deletes the row and its object.
CREATE TABLE company_paper_files (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  paper_id TEXT REFERENCES company_papers (id) ON DELETE SET NULL,
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object.
  content_type TEXT NOT NULL
    CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX company_paper_files_paper ON company_paper_files (paper_id);
