-- Migration 0150: the planned working days of each risk activity on a site (BC23, ADR 0046
-- amendment of 23 December 2026). Art. 45, 1° of the royal decree of 25 January 2001 turns on a
-- total duration of more than five working days, which can be read as the site's or as the
-- activities' own. {"burial-sinking-falling": 8, ...}, only for activities the site has, checked
-- by the server; null when none is recorded. The browser advises; no rule here reads it.
ALTER TABLE site_coordination ADD COLUMN risk_activity_days TEXT CHECK (risk_activity_days IS NULL
  OR (json_valid(risk_activity_days) AND json_type(risk_activity_days) = 'object'));
