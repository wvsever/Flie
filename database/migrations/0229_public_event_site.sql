-- Migration 0229: the site a supervisor recorded a public works event from (BC43, ADR 0097,
-- amendment of 24 December 2026). NULL for an event the office recorded. The site's supervisors read
-- only the events of their own site. No person is named; the audit event holds who recorded it.
ALTER TABLE public_events ADD COLUMN worksite_id TEXT REFERENCES worksites (id) ON DELETE SET NULL;
CREATE INDEX public_events_worksite ON public_events (worksite_id) WHERE worksite_id IS NOT NULL;
