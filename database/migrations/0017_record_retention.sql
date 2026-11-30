-- Migration 0017: retention of plans, accepted work orders and audit events (ticket REL1).
-- Like time_record_years, each period is NULL until an administrator chooses it, and while it is
-- NULL nothing of that kind is deleted.
ALTER TABLE retention_policy ADD COLUMN plan_years INTEGER
  CHECK (plan_years IS NULL OR plan_years BETWEEN 1 AND 30);
ALTER TABLE retention_policy ADD COLUMN work_order_years INTEGER
  CHECK (work_order_years IS NULL OR work_order_years BETWEEN 1 AND 30);
ALTER TABLE retention_policy ADD COLUMN audit_years INTEGER
  CHECK (audit_years IS NULL OR audit_years BETWEEN 1 AND 30);
-- Where the nightly audit sweep stopped, so each run reads a bounded window of old events
-- and a full pass over them takes several nights instead of one run reading them all.
ALTER TABLE retention_policy ADD COLUMN audit_cursor_at TEXT;
ALTER TABLE retention_policy ADD COLUMN audit_cursor_id TEXT;

-- The audit sweep walks old events in time order, and deletes sign-in records by action.
CREATE INDEX audit_events_time ON audit_events (occurred_at, id);
CREATE INDEX audit_events_action_time ON audit_events (action, occurred_at);
