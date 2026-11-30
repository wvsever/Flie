-- F2 second slice: how long photos are kept and how many bytes they may use.
-- One row at most; without it the defaults in backend/src/domain/photos.ts apply.
CREATE TABLE photo_policy (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  retention_days INTEGER NOT NULL CHECK (retention_days BETWEEN 30 AND 3650),
  budget_bytes INTEGER NOT NULL CHECK (budget_bytes BETWEEN 104857600 AND 1099511627776),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_by TEXT REFERENCES users (id),
  updated_at TEXT NOT NULL
) STRICT;

-- Retention looks for old stored photos.
CREATE INDEX work_order_photos_stored ON work_order_photos (state, stored_at);
