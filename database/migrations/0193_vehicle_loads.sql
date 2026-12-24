-- Migration 0193: which hazardous products are on board of a vehicle (BC78, ADR 0140). Company data;
-- Flie compares no quantity with a limit and says nothing about an exemption.

-- What section 14 of the safety data sheet says about transport, as a person copied it.
ALTER TABLE hazardous_products ADD COLUMN transport_line TEXT
  CHECK (transport_line IS NULL OR length(transport_line) BETWEEN 1 AND 160);

CREATE TABLE vehicle_loads (
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles (id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES hazardous_products (id) ON DELETE CASCADE,
  packages INTEGER NOT NULL CHECK (packages BETWEEN 1 AND 9999),
  -- What one package holds, in thousandths of the unit.
  amount_thousandths INTEGER NOT NULL CHECK (amount_thousandths BETWEEN 1 AND 100000000),
  unit TEXT NOT NULL CHECK (unit IN ('l', 'kg')),
  -- The day somebody last counted it.
  counted_on TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
CREATE INDEX vehicle_loads_vehicle ON vehicle_loads (vehicle_id);
CREATE INDEX vehicle_loads_product ON vehicle_loads (product_id);
