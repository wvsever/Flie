-- Migration 0151: days not worked because of the weather, as a company choice (BC6, ADR 0091 and
-- ADR 0045 amendments of 24 December 2026; decided by the owner on 24 December 2026).
--
-- A weather stop gains a kind. 'stopped' is what migration 0140 records: the work had started and
-- was then stopped. The two others cover the whole day, so stopped_at is the start of that local
-- day, resumed_at stays null and kept_available stays 0:
--   told-not-to-come: the crew was told beforehand not to come.
--   could-not-start: the crew arrived and could not start.
-- Recorded only while the administrator has switched the choice on; off by default.
ALTER TABLE weather_stops ADD COLUMN kind TEXT NOT NULL DEFAULT 'stopped'
  CHECK (kind IN ('stopped', 'told-not-to-come', 'could-not-start'));
ALTER TABLE company_choices
  ADD COLUMN weather_absences INTEGER NOT NULL DEFAULT 0 CHECK (weather_absences IN (0, 1));
ALTER TABLE company_choices ADD COLUMN weather_absences_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN weather_absences_changed_by TEXT REFERENCES users (id);
