-- Migration 0223: the file of a site permit (BC16, ADR 0167). One PDF per permit, sealed with the
-- installation's key of ADR 0153 before it reaches the private bucket (permit-files/<uuid>), and
-- counted in the photo budget. The key is written before the file, so a file never exists without
-- its row; readable once file_stored_at is set. The size is the PDF's own.
ALTER TABLE site_permits ADD COLUMN object_key TEXT;
ALTER TABLE site_permits ADD COLUMN size_bytes INTEGER
  CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 5242880);
ALTER TABLE site_permits ADD COLUMN file_stored_at TEXT;
CREATE UNIQUE INDEX site_permits_object ON site_permits (object_key) WHERE object_key IS NOT NULL;
