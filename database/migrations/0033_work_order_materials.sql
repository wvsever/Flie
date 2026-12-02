-- Migration 0033: materials booked on work orders (E1, ADR 0026).
-- An append-only ledger: a row is never edited or deleted by a person. A mistake is undone by a
-- reversal row that names the row it reverses and carries the opposite quantity. A row is
-- reversed at most once (the unique reverses_id), and a reversal is never reversed. Quantities
-- are whole thousandths of the unit, so no floating point enters the ledger. Rows go with their
-- work order under accepted-work-order retention (ADR 0012). Personal data: the booking member.
CREATE TABLE work_order_materials (
  -- Chosen by the browser, so a repeated request is recognised.
  id TEXT PRIMARY KEY,
  work_order_id TEXT NOT NULL REFERENCES work_orders (id),
  item TEXT NOT NULL CHECK (length(item) BETWEEN 1 AND 80),
  quantity_thousandths INTEGER NOT NULL
    CHECK (quantity_thousandths <> 0 AND abs(quantity_thousandths) <= 1000000000),
  unit TEXT NOT NULL CHECK (unit IN (
    'piece', 'metre', 'square-metre', 'cubic-metre', 'kilogram', 'tonne', 'litre',
    'bag', 'roll', 'box', 'pack')),
  reverses_id TEXT UNIQUE REFERENCES work_order_materials (id),
  booked_by TEXT NOT NULL REFERENCES users (id),
  booked_at TEXT NOT NULL,
  -- A booking is positive; a reversal is negative and names what it reverses.
  CHECK ((reverses_id IS NULL) = (quantity_thousandths > 0))
) STRICT;

CREATE INDEX work_order_materials_order ON work_order_materials (work_order_id, booked_at);
CREATE INDEX work_order_materials_booker ON work_order_materials (booked_by);
