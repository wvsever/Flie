-- Migration 0022: when a rate limit refused requests (ticket REL1, ADR 0015 amendment).
-- One row per minute, limit and subject, written at most once per minute by each Worker
-- instance, so a flood of refused requests writes a handful of rows, not one per request.
-- The subject is the member for the change limit and '' for the sign-in limit: the client
-- address is never stored. Rows are deleted by the nightly run after 30 days.
CREATE TABLE rate_limit_refusals (
  minute TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('auth', 'mutation')),
  subject TEXT NOT NULL,
  PRIMARY KEY (minute, kind, subject)
) STRICT, WITHOUT ROWID;
