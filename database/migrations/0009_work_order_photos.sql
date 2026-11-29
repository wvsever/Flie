-- F2 first slice: private photos on work orders. Objects live in R2 under random keys.
-- A row is reserved before the object is written and marked stored afterwards, so an
-- interrupted upload leaves a reservation that is swept, never an untracked object.
CREATE TABLE work_order_photos (
  id TEXT PRIMARY KEY,
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  uploader_user_id TEXT NOT NULL REFERENCES users (id),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes BETWEEN 1 AND 2097152),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('reserved', 'stored')),
  created_at TEXT NOT NULL,
  stored_at TEXT
) STRICT;

CREATE INDEX work_order_photos_order ON work_order_photos (work_order_id, created_at);
CREATE INDEX work_order_photos_reserved ON work_order_photos (state, created_at);
