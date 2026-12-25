-- Migration 0275: what a received invoice charges on orders after its first one (BC13, ADR 0086
-- amendment of 25 December 2026), such as a supplier's monthly invoice. The first order stays in
-- supplier_invoice_orders, which also holds the state and the version of the whole document.
-- These lines go with the document's match, or with their own order.
CREATE TABLE supplier_invoice_more_lines (
  invoice_id TEXT NOT NULL REFERENCES supplier_invoice_orders (invoice_id) ON DELETE CASCADE,
  order_id TEXT NOT NULL REFERENCES purchase_orders (id) ON DELETE CASCADE,
  order_line INTEGER NOT NULL CHECK (order_line BETWEEN 1 AND 30),
  quantity_thousandths INTEGER NOT NULL CHECK (quantity_thousandths BETWEEN 1 AND 1000000000),
  PRIMARY KEY (invoice_id, order_id, order_line)
) STRICT, WITHOUT ROWID;
CREATE INDEX supplier_invoice_more_lines_order ON supplier_invoice_more_lines (order_id);
