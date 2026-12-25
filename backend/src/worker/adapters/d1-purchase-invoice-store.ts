import type { OrderInvoice, PurchaseInvoiceStore } from '../../application/purchase-invoices';
import type { ChosenOrder, InvoiceMatchState } from '../../domain/purchase-invoices';
import type { DeliveredLine } from '../../domain/purchases';
import type { SupplierInvoiceKind } from '../../domain/supplier-invoices';

interface Row {
  invoice_id: string;
  order_id: string;
  kind: SupplierInvoiceKind;
  number: string;
  issued_on: string;
  net_cents: number;
  state: InvoiceMatchState;
  reason: string | null;
  approved_by_name: string | null;
  approved_at: string | null;
  version: number;
  lines: string;
}

/** Every line a document charges, with its order; `first` for the order chosen first. */
const LINES = `SELECT l.invoice_id, h.order_id, l.order_line, l.quantity_thousandths, 1 AS first
    FROM supplier_invoice_order_lines l JOIN supplier_invoice_orders h ON h.invoice_id = l.invoice_id
  UNION ALL SELECT invoice_id, order_id, order_line, quantity_thousandths, 0
    FROM supplier_invoice_more_lines`;
/** One row per document and order. */
const documents = (where: string, order: string): string => `
  SELECT m.invoice_id, a.order_id, i.kind, i.number, i.issued_on, i.net_cents, m.state,
    m.reason, u.display_name AS approved_by_name, m.approved_at, m.version,
    json_group_array(json_object('orderLine', a.order_line,
      'quantityThousandths', a.quantity_thousandths)) AS lines
  FROM (${LINES}) a JOIN supplier_invoice_orders m ON m.invoice_id = a.invoice_id
    JOIN supplier_invoices i ON i.id = m.invoice_id
    LEFT JOIN users u ON u.id = m.approved_by
  WHERE ${where} GROUP BY a.invoice_id, a.order_id ORDER BY ${order}`;

const toMatch = (r: Row): OrderInvoice => ({
  invoiceId: r.invoice_id,
  orderId: r.order_id,
  kind: r.kind,
  number: r.number,
  issuedOn: r.issued_on,
  netCents: r.net_cents,
  state: r.state,
  reason: r.reason,
  approvedByName: r.approved_by_name,
  approvedAt: r.approved_at,
  version: r.version,
  lines: (JSON.parse(r.lines) as DeliveredLine[]).sort((a, b) => a.orderLine - b.orderLine),
});

/**
 * Received invoices matched to purchase orders (BC13, ADR 0086 amendment). Each change is written
 * with an audit event of the supplier invoice, without its supplier, number or amounts.
 */
export class D1PurchaseInvoiceStore implements PurchaseInvoiceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async ofOrders(orderIds: readonly string[]): Promise<OrderInvoice[]> {
    if (orderIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        documents(
          'a.order_id IN (SELECT value FROM json_each(?))',
          'i.issued_on, i.id, a.order_id',
        ),
      )
      .bind(JSON.stringify(orderIds))
      .all<Row>();
    return rows.results.map(toMatch);
  }

  async match(invoiceId: string): Promise<OrderInvoice[]> {
    const rows = await this.db
      .prepare(documents('a.invoice_id = ?', 'max(a.first) DESC, a.order_id'))
      .bind(invoiceId)
      .all<Row>();
    return rows.results.map(toMatch);
  }

  /** Written after its change, only when that change happened. */
  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'supplier-invoice', ?, ?, '{}' WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async save(
    match: {
      readonly invoiceId: string;
      readonly orders: readonly ChosenOrder[];
    },
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const { invoiceId } = match;
    const [first, ...more] = match.orders;
    if (first === undefined) return false;
    const { orderId } = first;
    const head =
      version === 0
        ? this.db
            .prepare(
              `INSERT INTO supplier_invoice_orders (invoice_id, order_id, state, matched_by, matched_at)
               VALUES (?, ?, 'open', ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(invoiceId, orderId, actorId, at)
        : this.db
            .prepare(
              `UPDATE supplier_invoice_orders SET order_id = ?2, state = 'open', reason = NULL,
                 matched_by = ?3, matched_at = ?4, approved_by = NULL, approved_at = NULL,
                 version = version + 1
               WHERE invoice_id = ?1 AND version = ?5`,
            )
            .bind(invoiceId, orderId, actorId, at, version);
    // The lines are replaced only when this very change was made: its version, person and time.
    const mine = `EXISTS (SELECT 1 FROM supplier_invoice_orders WHERE invoice_id = ?1
      AND version = ?2 AND matched_by = ?3 AND matched_at = ?4 AND state = 'open')`;
    const guard = [invoiceId, version + 1, actorId, at] as const;
    const [changed] = await this.db.batch([
      head,
      this.audit('supplier-invoice.matched', invoiceId, actorId, at),
      this.db
        .prepare(`DELETE FROM supplier_invoice_order_lines WHERE invoice_id = ?1 AND ${mine}`)
        .bind(...guard),
      this.db
        .prepare(
          `INSERT INTO supplier_invoice_order_lines (invoice_id, order_line, quantity_thousandths)
           SELECT ?1, value ->> 'orderLine', value ->> 'quantityThousandths' FROM json_each(?5)
           WHERE ${mine}`,
        )
        .bind(...guard, JSON.stringify(first.lines)),
      this.db
        .prepare(`DELETE FROM supplier_invoice_more_lines WHERE invoice_id = ?1 AND ${mine}`)
        .bind(...guard),
      this.db
        .prepare(
          `INSERT INTO supplier_invoice_more_lines (invoice_id, order_id, order_line, quantity_thousandths)
           SELECT ?1, value ->> 'orderId', value ->> 'orderLine', value ->> 'quantityThousandths'
           FROM json_each(?5) WHERE ${mine}`,
        )
        .bind(
          ...guard,
          JSON.stringify(
            more.flatMap((each) => each.lines.map((line) => ({ orderId: each.orderId, ...line }))),
          ),
        ),
    ]);
    return (changed?.meta.changes ?? 0) === 1;
  }

  async decide(
    invoiceId: string,
    version: number,
    to: InvoiceMatchState,
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const approved = to === 'approved';
    const [changed] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE supplier_invoice_orders SET state = ?, reason = ?, approved_by = ?,
             approved_at = ?, version = version + 1
           WHERE invoice_id = ? AND version = ? AND state <> ?`,
        )
        .bind(to, reason, approved ? actorId : null, approved ? at : null, invoiceId, version, to),
      this.audit(
        approved ? 'supplier-invoice.approved' : 'supplier-invoice.reopened',
        invoiceId,
        actorId,
        at,
      ),
    ]);
    return (changed?.meta.changes ?? 0) === 1;
  }

  async clear(invoiceId: string, version: number, actorId: string, at: string): Promise<boolean> {
    // The lines go first: a cascade would count in the number of rows deleted.
    const lines = ['supplier_invoice_order_lines', 'supplier_invoice_more_lines'].map((table) =>
      this.db
        .prepare(
          `DELETE FROM ${table} WHERE invoice_id IN (
             SELECT invoice_id FROM supplier_invoice_orders WHERE invoice_id = ? AND version = ?)`,
        )
        .bind(invoiceId, version),
    );
    const [, , changed] = await this.db.batch([
      ...lines,
      this.db
        .prepare('DELETE FROM supplier_invoice_orders WHERE invoice_id = ? AND version = ?')
        .bind(invoiceId, version),
      this.audit('supplier-invoice.unmatched', invoiceId, actorId, at),
    ]);
    return (changed?.meta.changes ?? 0) === 1;
  }
}
