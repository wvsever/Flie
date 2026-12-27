-- Migration 0298: the day a snag must be ready by (BC19, ADR 0040 amendment of 27 December 2026).
-- Optional: a local date in the company's time zone, chosen by whoever names who must fix it. The
-- previous Worker leaves the column alone, so it keeps its value there.
ALTER TABLE snags ADD COLUMN fix_by TEXT
  CHECK (fix_by GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
