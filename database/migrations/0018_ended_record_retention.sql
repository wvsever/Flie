-- Migration 0018: retention of ended engagements and assignments, archived worksites and
-- projects, and former workers without a login (ticket REL1). Like the other periods it is
-- NULL until an administrator chooses it, and while it is NULL nothing of that kind is deleted.
ALTER TABLE retention_policy ADD COLUMN ended_record_years INTEGER
  CHECK (ended_record_years IS NULL OR ended_record_years BETWEEN 1 AND 30);

-- The nightly sweep deletes such a record only when nothing kept still refers to it. These
-- indexes let it ask that by site and by worker without reading whole tables; each costs one
-- more row written per insert.
CREATE INDEX time_events_site_time ON time_events (worksite_id, occurred_at)
  WHERE worksite_id IS NOT NULL;
CREATE INDEX time_adjustments_site_time ON time_adjustments (worksite_id, occurred_at)
  WHERE worksite_id IS NOT NULL;
CREATE INDEX time_corrections_site ON time_corrections (worksite_id)
  WHERE worksite_id IS NOT NULL;
CREATE INDEX shifts_site_date ON shifts (worksite_id, shift_date);
CREATE INDEX shifts_worker_date ON shifts (worker_id, shift_date);
CREATE INDEX absences_worker_date ON absences (worker_id, absence_date);
CREATE INDEX worksites_project ON worksites (project_id) WHERE project_id IS NOT NULL;
