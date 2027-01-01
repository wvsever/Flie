-- Migration 0364: the paper itself of a part of a building's fire prevention file (BC120, ADR 0233
-- amendment of 1 January 2027): an evacuation plan, a report, the advice received. Sealed with the
-- installation's key of ADR 0153 before it reaches the private bucket (attached/<uuid>), counted in
-- the storage budget, and readable once state is 'stored'. The audit event holds who added it.
--
-- When the part or its building goes, the reference becomes NULL: nobody can read the paper any
-- more, and the nightly run deletes the row and its object. A table of its own for the reason in 0290.
CREATE TABLE fire_part_files (
  -- Chosen by the browser, so a repeated upload is recognised.
  id TEXT PRIMARY KEY,
  part_id TEXT REFERENCES fire_parts (id) ON DELETE SET NULL,
  object_key TEXT NOT NULL UNIQUE,
  -- Of the file itself, not of the sealed object.
  content_type TEXT NOT NULL
    CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL
) STRICT;

CREATE INDEX fire_part_files_part ON fire_part_files (part_id);
