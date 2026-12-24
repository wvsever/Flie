-- Migration 0119: an optional cold and heat tick list in the site diary (BC37, folded in from BC47;
-- ADR 0051 amendment). The foreman or the office marks a day as cold or hot and ticks the measures
-- taken, from a fixed list the Code of well-being at work names. Flie measures nothing and stores
-- no temperature. Off by default, like every company choice that adds to a screen.
ALTER TABLE company_choices ADD COLUMN diary_temperature INTEGER NOT NULL DEFAULT 0
  CHECK (diary_temperature IN (0, 1));
ALTER TABLE company_choices ADD COLUMN diary_temperature_changed_at TEXT;
ALTER TABLE company_choices ADD COLUMN diary_temperature_changed_by TEXT REFERENCES users (id);

-- NULL while nobody marked the day.
ALTER TABLE site_diary_entries ADD COLUMN day_mark TEXT CHECK (day_mark IN ('cold', 'hot'));
-- The ticked measures' codes as a JSON array, in the list's order; the server knows the codes.
ALTER TABLE site_diary_entries ADD COLUMN measures TEXT NOT NULL DEFAULT '[]'
  CHECK (json_valid(measures) AND length(measures) <= 200);
