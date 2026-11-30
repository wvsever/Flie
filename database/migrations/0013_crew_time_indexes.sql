-- Migration 0013: read a whole crew's time for an interval in one query (ticket REL1, capacity gate).
-- The weekly review and the dashboard read every worker's events and adjustments for a few days
-- at once, instead of one query per worker, so D1 calls per request stay constant as the crew grows.

CREATE INDEX time_events_time ON time_events (occurred_at);
CREATE INDEX time_adjustments_time ON time_adjustments (occurred_at);
-- Starts still waiting for a site, for the dashboard: it reads only these rows, not the whole week.
CREATE INDEX time_events_pending_site ON time_events (occurred_at) WHERE event_type = 'start' AND worksite_id IS NULL;
