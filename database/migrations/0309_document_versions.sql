-- Migration 0309: the document that a newer one replaces, such as an older drawing (BC40, ADR 0188
-- amendment). Null for every document already stored. Once the newer file is stored, the sites and
-- the handover file no longer show the older one; the office keeps it until it removes it.
ALTER TABLE attached_files ADD COLUMN replaces_id TEXT REFERENCES attached_files (id) ON DELETE SET NULL;
CREATE INDEX attached_files_replaces ON attached_files (replaces_id) WHERE replaces_id IS NOT NULL;
