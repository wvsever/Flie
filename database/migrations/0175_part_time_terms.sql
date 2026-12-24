-- Migration 0175: part-time engagements (BC55, ADR 0124), as a company choice that is off by
-- default. Per engagement an administrator records what the contract says: a fixed or a variable
-- schedule, the weekly hours and, for a variable one, the months over which they are reached on
-- average. Null means full-time or not recorded: nothing shows. Advice only; nothing refuses a plan.
-- Personal data: in the person's data export with the engagement, cleared on erasure (ADR 0013) and
-- deleted with the engagement under ended-record retention (ADR 0012).
ALTER TABLE engagements ADD COLUMN part_time_schedule TEXT
  CHECK (part_time_schedule IN ('fixed', 'variable'));
ALTER TABLE engagements ADD COLUMN part_time_weekly_minutes INTEGER
  CHECK (part_time_weekly_minutes BETWEEN 1 AND 2400);
ALTER TABLE engagements ADD COLUMN part_time_reference_months INTEGER
  CHECK (part_time_reference_months BETWEEN 1 AND 12);
--   part_time_notice_days: working days of notice for a variable schedule, as the work rules say;
--     seven by default and never under three (Work Rules Act, art. 6, § 1, 1°).
--   part_time_agreement: the generally binding agreement that shortens it, as the company typed it.
--   part_time_app_notice: whether the work rules name Flie as the way the notice is given.
