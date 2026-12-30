-- Migration 0329: goods that arrived damaged or incomplete (BC116, ADR 0225). One line per delivery:
-- when it was found and a photo, from whoever recorded the delivery or the office; then what the
-- office needs for the letter to the carrier. It goes with its delivery.
CREATE TABLE delivery_damages (
  delivery_id TEXT PRIMARY KEY REFERENCES purchase_deliveries (id) ON DELETE CASCADE,
  found_on TEXT NOT NULL,
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 300),
  -- What was sent, photo included, so a phone that sends twice counts once.
  request_sha256 TEXT CHECK (request_sha256 IS NULL OR length(request_sha256) = 64),
  -- The photo of the damage, a private object (deliveries/<uuid>) in the photo budget.
  object_key TEXT UNIQUE,
  content_type TEXT CHECK (content_type IS NULL OR content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 2097152),
  reported_by TEXT NOT NULL REFERENCES users (id),
  reported_at TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('visible', 'hidden', 'delay')),
  -- Null until the office said who brought the goods.
  brought_by TEXT CHECK (brought_by IN ('carrier', 'supplier')),
  carrier_name TEXT CHECK (carrier_name IS NULL OR length(carrier_name) BETWEEN 1 AND 120),
  -- Whether the driver offered to look at the goods together.
  inspection_offered INTEGER NOT NULL DEFAULT 0 CHECK (inspection_offered IN (0, 1)),
  sent_on TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  CHECK ((object_key IS NULL) = (content_type IS NULL) AND (object_key IS NULL) = (size_bytes IS NULL))
) STRICT;
CREATE INDEX delivery_damages_reporter ON delivery_damages (reported_by);
CREATE INDEX delivery_damages_reported ON delivery_damages (reported_at);
