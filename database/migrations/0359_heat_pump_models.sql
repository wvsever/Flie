-- Migration 0359: the heat pumps and air conditioners the company offers, typed once from the label
-- (BC98, ADR 0219), so that a quotation shows the European dates of a model without typing them
-- again. Facts about products: no personal data, no price.
CREATE TABLE heat_pump_models (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE CHECK (length(name) BETWEEN 1 AND 100),
  kind TEXT NOT NULL CHECK (kind IN ('air-water', 'air-air', 'other-pump')),
  -- Rated power in watt; NULL is not known, and so is the GWP.
  power_w INTEGER CHECK (power_w IS NULL OR power_w BETWEEN 1 AND 9999000),
  refrigerant TEXT CHECK (refrigerant IS NULL OR length(refrigerant) BETWEEN 1 AND 20),
  -- 0 when it is not a fluorinated gas.
  gwp INTEGER CHECK (gwp IS NULL OR gwp BETWEEN 0 AND 30000),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
