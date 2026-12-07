-- Migration 0089: the hours the company's work rules state, from a date (BC41, ADR 0054). Since
-- 1 June 2026 the work rules may state a framework instead of fixed hours: the days of the week, a
-- daily window, minimum and maximum daily hours, and normal and maximum weekly hours (Work Rules
-- Act, art. 6, § 1, 1°, as replaced by the Act of 18 May 2026, art. 2). A company setting, not a
-- fact about a person. The browser checks planned shifts against it and shows notes; nothing
-- refuses a shift, a publication or a time record because of a value here. Added and removed by
-- administrators, each with an audit event.
--   days_mask: the weekdays as bits, bit 0 Monday to bit 6 Sunday; null records that, from this
--     date, the company states no hours in Flie, and then every other hour column is null too.
--   window_start, window_end: the daily window, HH:MM in the company's time zone.
--   *_minutes: the daily and weekly hours in minutes; null where the work rules state none.
CREATE TABLE work_rules_hours (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  starts_on TEXT NOT NULL CHECK (starts_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  days_mask INTEGER CHECK (days_mask IS NULL OR days_mask BETWEEN 1 AND 127),
  window_start TEXT CHECK (window_start IS NULL OR window_start GLOB '[0-2][0-9]:[0-5][0-9]'),
  window_end TEXT CHECK (window_end IS NULL OR window_end GLOB '[0-2][0-9]:[0-5][0-9]'),
  min_daily_minutes INTEGER CHECK (min_daily_minutes IS NULL OR min_daily_minutes BETWEEN 1 AND 1440),
  max_daily_minutes INTEGER CHECK (max_daily_minutes IS NULL OR max_daily_minutes BETWEEN 1 AND 1440),
  normal_weekly_minutes INTEGER CHECK (normal_weekly_minutes IS NULL
    OR normal_weekly_minutes BETWEEN 1 AND 10080),
  max_weekly_minutes INTEGER CHECK (max_weekly_minutes IS NULL OR max_weekly_minutes BETWEEN 1 AND 10080),
  -- Where the work rules are kept, as a person named it; optional.
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 160),
  created_at TEXT NOT NULL,
  CHECK ((days_mask IS NULL) = (window_start IS NULL) AND (days_mask IS NULL) = (window_end IS NULL)),
  CHECK (window_end IS NULL OR window_end > window_start),
  CHECK (days_mask IS NOT NULL OR (min_daily_minutes IS NULL AND max_daily_minutes IS NULL
    AND normal_weekly_minutes IS NULL AND max_weekly_minutes IS NULL)),
  CHECK (min_daily_minutes IS NULL OR max_daily_minutes IS NULL
    OR max_daily_minutes >= min_daily_minutes),
  CHECK (normal_weekly_minutes IS NULL OR max_weekly_minutes IS NULL
    OR max_weekly_minutes >= normal_weekly_minutes)
) STRICT;

-- One value per start date: a later value from the same day replaces nothing.
CREATE UNIQUE INDEX work_rules_hours_start ON work_rules_hours (starts_on);
