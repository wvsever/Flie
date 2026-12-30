-- Migration 0326: the day the notice of slower or stopped works was sent for an unpaid claim on a
-- public contract (BC117, ADR 0221; royal decree of 14 January 2013, art. 70). Null when none was.
ALTER TABLE public_claims ADD COLUMN slow_notice_on TEXT
  CHECK (slow_notice_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
