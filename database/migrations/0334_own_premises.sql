-- Migration 0334: the company's own yards, workshops and offices (BC100, ADR 0230), typed by an
-- administrator: what stands there, and the days that come back. Nothing here names a person.
-- A null count is "not known", never zero.
CREATE TABLE own_premises (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  region TEXT NOT NULL CHECK (region IN ('flanders', 'brussels', 'wallonia')),
  -- The notification, declaration or permit among the company papers (BC67).
  paper_id TEXT REFERENCES company_papers (id) ON DELETE SET NULL,
  -- Motor vehicles and trailers kept there, without passenger cars, mopeds and motorcycles.
  vehicle_count INTEGER CHECK (vehicle_count IS NULL OR vehicle_count BETWEEN 0 AND 9999),
  diesel_kg INTEGER CHECK (diesel_kg IS NULL OR diesel_kg BETWEEN 0 AND 999999),
  -- Whether the product sheet of the diesel shows the flame symbol; null: nobody looked.
  diesel_flame TEXT CHECK (diesel_flame IS NULL OR diesel_flame IN ('yes', 'no')),
  -- Water capacity of the gas bottles together, empty ones included.
  gas_litres INTEGER CHECK (gas_litres IS NULL OR gas_litres BETWEEN 0 AND 999999),
  -- Dangerous products in packs of at most 30 litres or kilograms, in litres or kilograms.
  small_packs INTEGER CHECK (small_packs IS NULL OR small_packs BETWEEN 0 AND 999999),
  compressor_watts INTEGER CHECK (compressor_watts IS NULL OR compressor_watts BETWEEN 0 AND 99999999),
  wood_watts INTEGER CHECK (wood_watts IS NULL OR wood_watts BETWEEN 0 AND 99999999),
  -- The day the company left; its days are not reminded of any more.
  closed_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;

-- One line per check that was done, or per day still to plan (last_on null). Of the lines done, the
-- latest per place, kind and name counts; the earlier ones are its history. The last three kinds
-- belong to the fire file (BC120, ADR 0233).
CREATE TABLE premise_checks (
  id TEXT PRIMARY KEY,
  premise_id TEXT NOT NULL REFERENCES own_premises (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('tank', 'separator', 'declaration', 'soil', 'other',
    'extinguishers', 'heating', 'electricity')),
  name TEXT CHECK (name IS NULL OR length(name) BETWEEN 1 AND 80),
  last_on TEXT,
  next_on TEXT CHECK (next_on IS NULL OR last_on IS NULL OR next_on >= last_on),
  -- What was found, or where the certificate is kept.
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 200),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (last_on IS NOT NULL OR next_on IS NOT NULL)
) STRICT;
CREATE INDEX premise_checks_premise ON premise_checks (premise_id, kind);
