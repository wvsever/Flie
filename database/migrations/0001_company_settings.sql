-- Migration 0001: installation-wide company settings.
-- One installation serves one company (ADR 0002), so this table holds at most
-- one row and no table carries a tenant identifier. Ticket I1 extends it with
-- branding and other settings.
CREATE TABLE company_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  display_name TEXT NOT NULL CHECK (length(display_name) BETWEEN 1 AND 120),
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('en', 'nl', 'fr')),
  timezone TEXT NOT NULL DEFAULT 'Europe/Brussels',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
