-- Migration 0310: the one site of the project that a document is for (BC40, ADR 0188 amendment).
-- Null, as for every document already stored: every site of the project. On purpose no reference:
-- once that site is deleted or belongs to another project, no site matches, so the document stays
-- closed to the others instead of opening to all of them.
ALTER TABLE attached_files ADD COLUMN only_worksite_id TEXT;
