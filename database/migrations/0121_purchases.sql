-- Migration 0121: purchase requests, orders to suppliers and deliveries (BC13, ADR 0086).
-- A supervisor or administrator asks for material for a site; an administrator orders it from a
-- supplier; whoever works on the site records what arrived, with a photo of the delivery note.
-- Lines are never edited: a mistake is withdrawn with a reason (a request or a delivery) or
-- cancelled (an order without deliveries), and recorded again. Quantities are whole thousandths of
-- the unit, prices whole euro cents without VAT; only administrators are ever sent a price.
-- Personal data: the members who asked, ordered, recorded, withdrew or closed, the notes, and the
-- photo of a delivery note, which may show a signature.
CREATE TABLE purchase_requests (
  -- Chosen by the browser, so a resent request is recognised.
  id TEXT PRIMARY KEY,
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  -- Cleared when the work order is deleted under its own retention; the site stays.
  work_order_id TEXT REFERENCES work_orders (id),
  needed_on TEXT CHECK (needed_on IS NULL OR needed_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 300),
  -- What was asked, to tell a resend from another request under the same id.
  request_sha256 TEXT NOT NULL CHECK (length(request_sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('open', 'done', 'declined', 'withdrawn')),
  requested_by TEXT NOT NULL REFERENCES users (id),
  requested_at TEXT NOT NULL,
  reason TEXT CHECK (reason IS NULL OR length(reason) BETWEEN 1 AND 300),
  decided_by TEXT REFERENCES users (id),
  decided_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  CHECK ((state = 'open') = (decided_at IS NULL) AND (state = 'open') = (decided_by IS NULL)),
  CHECK (state <> 'declined' OR reason IS NOT NULL)
) STRICT;
CREATE INDEX purchase_requests_site ON purchase_requests (worksite_id, state);
CREATE INDEX purchase_requests_state ON purchase_requests (state, decided_at);
CREATE INDEX purchase_requests_requester ON purchase_requests (requested_by);
CREATE INDEX purchase_requests_order ON purchase_requests (work_order_id);

CREATE TABLE purchase_request_lines (
  request_id TEXT NOT NULL REFERENCES purchase_requests (id),
  position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 30),
  item TEXT NOT NULL CHECK (length(item) BETWEEN 1 AND 80),
  quantity_thousandths INTEGER NOT NULL CHECK (quantity_thousandths BETWEEN 1 AND 1000000000),
  unit TEXT NOT NULL CHECK (unit IN (
    'piece', 'metre', 'square-metre', 'cubic-metre', 'kilogram', 'tonne', 'litre',
    'bag', 'roll', 'box', 'pack')),
  PRIMARY KEY (request_id, position)
) STRICT, WITHOUT ROWID;

CREATE TABLE purchase_orders (
  id TEXT PRIMARY KEY,
  -- The request it answers; empty when the office ordered without one.
  request_id TEXT REFERENCES purchase_requests (id),
  worksite_id TEXT NOT NULL REFERENCES worksites (id),
  work_order_id TEXT REFERENCES work_orders (id),
  supplier_name TEXT NOT NULL CHECK (length(supplier_name) BETWEEN 1 AND 120),
  -- As typed, ten digits: what a supplier's invoice is matched on later.
  supplier_number TEXT CHECK (supplier_number IS NULL OR supplier_number GLOB '[01][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'),
  reference TEXT CHECK (reference IS NULL OR length(reference) BETWEEN 1 AND 60),
  ordered_on TEXT NOT NULL CHECK (ordered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  expected_on TEXT CHECK (expected_on IS NULL OR expected_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  request_sha256 TEXT NOT NULL CHECK (length(request_sha256) = 64),
  state TEXT NOT NULL CHECK (state IN ('ordered', 'closed', 'cancelled')),
  ordered_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  -- Why it was closed with a difference, or cancelled.
  reason TEXT CHECK (reason IS NULL OR length(reason) BETWEEN 1 AND 300),
  closed_by TEXT REFERENCES users (id),
  closed_at TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  CHECK ((state = 'ordered') = (closed_at IS NULL) AND (state = 'ordered') = (closed_by IS NULL))
) STRICT;
CREATE INDEX purchase_orders_site ON purchase_orders (worksite_id, state);
CREATE INDEX purchase_orders_state ON purchase_orders (state, closed_at);
CREATE INDEX purchase_orders_request ON purchase_orders (request_id);
CREATE INDEX purchase_orders_work_order ON purchase_orders (work_order_id);

CREATE TABLE purchase_order_lines (
  order_id TEXT NOT NULL REFERENCES purchase_orders (id),
  position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 30),
  -- The line of the request it answers, if any.
  request_line INTEGER CHECK (request_line IS NULL OR request_line BETWEEN 1 AND 30),
  item TEXT NOT NULL CHECK (length(item) BETWEEN 1 AND 80),
  quantity_thousandths INTEGER NOT NULL CHECK (quantity_thousandths BETWEEN 1 AND 1000000000),
  unit TEXT NOT NULL CHECK (unit IN (
    'piece', 'metre', 'square-metre', 'cubic-metre', 'kilogram', 'tonne', 'litre',
    'bag', 'roll', 'box', 'pack')),
  -- Per unit, without VAT; administrators only.
  unit_price_cents INTEGER CHECK (unit_price_cents IS NULL OR unit_price_cents BETWEEN 0 AND 10000000),
  PRIMARY KEY (order_id, position)
) STRICT, WITHOUT ROWID;

CREATE TABLE purchase_deliveries (
  -- Chosen by the phone, so a delivery sent twice counts once.
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES purchase_orders (id),
  delivered_on TEXT NOT NULL CHECK (delivered_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  note_number TEXT CHECK (note_number IS NULL OR length(note_number) BETWEEN 1 AND 60),
  -- The note's number in capitals, letters and digits only, to recognise the same note.
  note_key TEXT CHECK (note_key IS NULL OR length(note_key) BETWEEN 1 AND 60),
  note TEXT CHECK (note IS NULL OR length(note) BETWEEN 1 AND 300),
  -- What was sent, photo included. Emptied when the person who recorded it is erased.
  request_sha256 TEXT CHECK (request_sha256 IS NULL OR length(request_sha256) = 64),
  -- The photo of the delivery note, a private object (deliveries/<uuid>) in the photo budget.
  object_key TEXT UNIQUE,
  content_type TEXT CHECK (content_type IS NULL OR content_type IN ('image/webp', 'image/jpeg', 'image/png')),
  size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes BETWEEN 1 AND 2097152),
  -- Reserved while its photo is being stored; counted only once recorded.
  state TEXT NOT NULL CHECK (state IN ('reserved', 'recorded', 'withdrawn')),
  recorded_by TEXT NOT NULL REFERENCES users (id),
  recorded_at TEXT NOT NULL,
  withdrawn_reason TEXT CHECK (withdrawn_reason IS NULL OR length(withdrawn_reason) BETWEEN 1 AND 300),
  withdrawn_by TEXT REFERENCES users (id),
  withdrawn_at TEXT,
  CHECK ((object_key IS NULL) = (content_type IS NULL) AND (object_key IS NULL) = (size_bytes IS NULL)),
  CHECK ((state = 'withdrawn') = (withdrawn_at IS NOT NULL AND withdrawn_by IS NOT NULL AND withdrawn_reason IS NOT NULL))
) STRICT;
CREATE INDEX purchase_deliveries_order ON purchase_deliveries (order_id);
CREATE INDEX purchase_deliveries_recorder ON purchase_deliveries (recorded_by);
CREATE INDEX purchase_deliveries_state ON purchase_deliveries (state, recorded_at);
-- One delivery note is recorded once per order, whoever's phone sends it.
CREATE UNIQUE INDEX purchase_deliveries_note ON purchase_deliveries (order_id, note_key)
  WHERE note_key IS NOT NULL AND state <> 'withdrawn';

CREATE TABLE purchase_delivery_lines (
  delivery_id TEXT NOT NULL REFERENCES purchase_deliveries (id),
  -- The position of the order line it answers.
  order_line INTEGER NOT NULL CHECK (order_line BETWEEN 1 AND 30),
  -- Zero says that nothing of this line came along.
  quantity_thousandths INTEGER NOT NULL CHECK (quantity_thousandths BETWEEN 0 AND 1000000000),
  PRIMARY KEY (delivery_id, order_line)
) STRICT, WITHOUT ROWID;
-- Whether a worker's phone offers recording deliveries (BC13, ADR 0086). Off by
-- default, like the other worker-screen choices (0074), and part of the same card and change
-- stamp. It shapes the worker's screens only: a delivery queued while it was on is accepted later.
ALTER TABLE company_choices ADD COLUMN worker_deliveries INTEGER NOT NULL DEFAULT 0
  CHECK (worker_deliveries IN (0, 1));
