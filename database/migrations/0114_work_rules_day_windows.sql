-- Migration 0114: days with other hours than the rest of the week in the work rules (BC41, ADR 0063
-- amendment), such as a shorter Friday. A JSON array of { day, windowStart, windowEnd }, one per
-- ISO weekday at most and only for days in days_mask; null when every day has the same window. The
-- server writes it only after checking it. A company setting, read by the browser for notes.
ALTER TABLE work_rules_hours ADD COLUMN day_windows TEXT
  CHECK (day_windows IS NULL OR (json_valid(day_windows) AND days_mask IS NOT NULL));
