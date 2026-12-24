-- BC61, ADR 0121: work inside a customer's business that stays in use, and work that can cause
-- fire. One optional record per work order: the two marks, what the company tells the customer and
-- the days papers went back and forth. The signed paper stays outside Flie; no signature, photo or
-- name of the customer's people is kept. Deleted with its work order.
CREATE TABLE work_order_fire_permissions (
  work_order_id TEXT PRIMARY KEY REFERENCES work_orders (id),
  in_business INTEGER NOT NULL CHECK (in_business IN (0, 1)),
  customer_employs TEXT NOT NULL CHECK (customer_employs IN ('yes', 'no', 'unknown')),
  fire_risk INTEGER NOT NULL CHECK (fire_risk IN (0, 1)),
  -- A JSON list of welding, cutting, grinding, soldering, open-flame and other.
  kinds TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(kinds)),
  risks TEXT CHECK (risks IS NULL OR length(risks) BETWEEN 1 AND 2000),
  measures TEXT CHECK (measures IS NULL OR length(measures) BETWEEN 1 AND 2000),
  risks_sent_on TEXT CHECK (risks_sent_on IS NULL
    OR risks_sent_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  information_received_on TEXT CHECK (information_received_on IS NULL
    OR information_received_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  crew_told_on TEXT CHECK (crew_told_on IS NULL
    OR crew_told_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  signed_on TEXT CHECK (signed_on IS NULL
    OR signed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_from TEXT CHECK (valid_from IS NULL
    OR valid_from GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  valid_until TEXT CHECK (valid_until IS NULL
    OR valid_until GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  paper_place TEXT CHECK (paper_place IS NULL OR length(paper_place) BETWEEN 1 AND 200),
  version INTEGER NOT NULL CHECK (version >= 1),
  updated_by TEXT NOT NULL REFERENCES users (id),
  updated_at TEXT NOT NULL
);
