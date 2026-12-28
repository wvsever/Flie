-- Migration 0308: who on a project's sites may open one of its documents, such as a drawing (BC40,
-- ADR 0188 amendment). Null, also for every document already stored: administrators only.
--   supervisors: whoever supervises a site of the project that day.
--   crew: those supervisors, and everyone else assigned to such a site that day.
ALTER TABLE attached_files ADD COLUMN site_access TEXT
  CHECK (site_access IS NULL OR site_access IN ('supervisors', 'crew'));
