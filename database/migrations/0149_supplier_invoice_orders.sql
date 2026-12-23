-- Migration 0149: which purchase order a received invoice belongs to, and whether a person approved
-- it (BC13, ADR 0086 amendment). One order per document; an order can have several invoices and
-- credit notes. Quantities are whole thousandths of the order line's unit, positive on a credit
-- note too. The record goes with its invoice or its order, whichever is deleted first.
CREATE TABLE supplier_invoice_orders (
  invoice_id TEXT PRIMARY KEY REFERENCES supplier_invoices (id) ON DELETE CASCADE,
  order_id TEXT NOT NULL REFERENCES purchase_orders (id) ON DELETE CASCADE,
  state TEXT NOT NULL CHECK (state IN ('open', 'approved')),
  -- Why it was approved although something differs.
  reason TEXT CHECK (reason IS NULL OR length(reason) BETWEEN 1 AND 300),
  matched_by TEXT NOT NULL REFERENCES users (id),
  matched_at TEXT NOT NULL,
  approved_by TEXT REFERENCES users (id),
  approved_at TEXT,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  CHECK ((state = 'approved') = (approved_by IS NOT NULL AND approved_at IS NOT NULL)),
  CHECK (state = 'approved' OR reason IS NULL)
) STRICT;
CREATE INDEX supplier_invoice_orders_order ON supplier_invoice_orders (order_id);

CREATE TABLE supplier_invoice_order_lines (
  invoice_id TEXT NOT NULL REFERENCES supplier_invoice_orders (invoice_id) ON DELETE CASCADE,
  -- The position of the order line it charges or credits.
  order_line INTEGER NOT NULL CHECK (order_line BETWEEN 1 AND 30),
  quantity_thousandths INTEGER NOT NULL CHECK (quantity_thousandths BETWEEN 1 AND 1000000000),
  PRIMARY KEY (invoice_id, order_line)
) STRICT, WITHOUT ROWID;
