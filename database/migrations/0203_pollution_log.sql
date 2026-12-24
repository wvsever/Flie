-- Migration 0203: pollution on a site, caused by us or found, and who was told (BC84, ADR 0150). A
-- company choice, off by default. Facts about soil and organisations; injuries stay in the accident
-- log. Flie reports nothing to an authority itself.
CREATE TABLE pollution_events (
  -- Chosen by the phone, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  cause TEXT NOT NULL CHECK (cause IN ('caused', 'found')),
  happened_on TEXT NOT NULL CHECK (happened_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  happened_time TEXT CHECK (happened_time IS NULL OR happened_time GLOB '[0-2][0-9]:[0-5][0-9]'),
  -- In words, such as "behind the shed"; never a position.
  place TEXT NOT NULL CHECK (length(place) BETWEEN 1 AND 200),
  product TEXT CHECK (product IS NULL OR length(product) BETWEEN 1 AND 120),
  litres INTEGER CHECK (litres IS NULL OR litres BETWEEN 0 AND 1000000),
  measures TEXT CHECK (measures IS NULL OR length(measures) BETWEEN 1 AND 1000),
  -- The day the authority's decision came in, as the office typed it.
  decision_on TEXT CHECK (decision_on IS NULL OR decision_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX pollution_events_site ON pollution_events (worksite_id, happened_on);
CREATE INDEX pollution_events_recorded_by ON pollution_events (recorded_by);

-- Told whom, when and how. The site is repeated here so one read by site gives the whole log.
CREATE TABLE pollution_notices (
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  event_id TEXT NOT NULL REFERENCES pollution_events (id) ON DELETE CASCADE,
  party TEXT NOT NULL CHECK (party IN ('authority', 'client', 'operator', 'insurer', 'soil-expert', 'other')),
  -- The organisation, such as the municipality.
  whom TEXT CHECK (whom IS NULL OR length(whom) BETWEEN 1 AND 120),
  told_on TEXT NOT NULL CHECK (told_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  told_time TEXT CHECK (told_time IS NULL OR told_time GLOB '[0-2][0-9]:[0-5][0-9]'),
  how TEXT NOT NULL CHECK (how IN ('phone', 'email', 'in-person', 'form', 'other')),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX pollution_notices_site ON pollution_notices (worksite_id, told_on);
CREATE INDEX pollution_notices_event ON pollution_notices (event_id);
CREATE INDEX pollution_notices_recorded_by ON pollution_notices (recorded_by);
