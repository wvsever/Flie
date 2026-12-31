import type {
  MaintenanceDue,
  DeliveryRow,
  NewDelivery,
  NewPurchaseOrder,
  NewPurchaseRequest,
  PurchaseOrderRow,
  PurchaseRequestRow,
  PurchaseStore,
  SiteScope,
} from '../../application/purchases';
import type { LocalDate } from '../../domain/dates';
import type { PhotoType } from '../../domain/photos';
import type {
  DeliveredLine,
  DeliveryState,
  OrderLine,
  OrderState,
  PurchaseLine,
  RequestState,
} from '../../domain/purchases';

interface PlaceColumns {
  worksite_id: string;
  worksite_label: string;
  project_id: string | null;
  project_label: string | null;
  work_order_id: string | null;
  work_order_title: string | null;
}

interface RequestColumns extends PlaceColumns {
  id: string;
  needed_on: string | null;
  note: string | null;
  request_sha256: string;
  state: RequestState;
  requested_by: string;
  requested_by_name: string;
  requested_at: string;
  reason: string | null;
  decided_by: string | null;
  decided_by_name: string | null;
  decided_at: string | null;
  version: number;
  lines: string;
}

interface OrderColumns extends PlaceColumns {
  id: string;
  request_id: string | null;
  supplier_name: string;
  supplier_number: string | null;
  reference: string | null;
  ordered_on: string;
  expected_on: string | null;
  request_sha256: string;
  state: OrderState;
  ordered_by: string;
  ordered_by_name: string;
  created_at: string;
  reason: string | null;
  closed_by: string | null;
  closed_by_name: string | null;
  closed_at: string | null;
  version: number;
  lines: string;
}

interface DeliveryColumns {
  id: string;
  order_id: string;
  delivered_on: string;
  note_number: string | null;
  note: string | null;
  request_sha256: string | null;
  object_key: string | null;
  content_type: PhotoType | null;
  size_bytes: number | null;
  state: DeliveryState;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
  withdrawn_reason: string | null;
  withdrawn_by_name: string | null;
  withdrawn_at: string | null;
  damaged: number;
  damage_photos: string;
  lines: string;
}

/** Lines come as one JSON array per record, in their order on the form. */
function linesOf<T>(json: string, key: string): T[] {
  return (JSON.parse(json) as Record<string, unknown>[])
    .sort((a, b) => Number(a[key]) - Number(b[key]))
    .map((line) => {
      delete line['position'];
      return line as T;
    });
}

const place = (
  r: PlaceColumns,
): Pick<
  PurchaseRequestRow,
  'worksiteId' | 'worksiteLabel' | 'projectId' | 'projectLabel' | 'workOrderId' | 'workOrderTitle'
> => ({
  worksiteId: r.worksite_id,
  worksiteLabel: r.worksite_label,
  projectId: r.project_id,
  projectLabel: r.project_label,
  workOrderId: r.work_order_id,
  workOrderTitle: r.work_order_title,
});

const toRequest = (r: RequestColumns): PurchaseRequestRow => ({
  id: r.id,
  ...place(r),
  neededOn: r.needed_on,
  note: r.note,
  requestSha256: r.request_sha256,
  state: r.state,
  requestedBy: r.requested_by,
  requestedByName: r.requested_by_name,
  requestedAt: r.requested_at,
  reason: r.reason,
  decidedBy: r.decided_by,
  decidedByName: r.decided_by_name,
  decidedAt: r.decided_at,
  version: r.version,
  lines: linesOf<PurchaseLine>(r.lines, 'position'),
});

const toDelivery = (r: DeliveryColumns): DeliveryRow => ({
  id: r.id,
  orderId: r.order_id,
  deliveredOn: r.delivered_on,
  noteNumber: r.note_number,
  note: r.note,
  requestSha256: r.request_sha256,
  objectKey: r.object_key,
  contentType: r.content_type,
  sizeBytes: r.size_bytes,
  state: r.state,
  recordedBy: r.recorded_by,
  recordedByName: r.recorded_by_name,
  recordedAt: r.recorded_at,
  withdrawnReason: r.withdrawn_reason,
  withdrawnByName: r.withdrawn_by_name,
  withdrawnAt: r.withdrawn_at,
  damaged: r.damaged === 1,
  damagePhotos: JSON.parse(r.damage_photos) as string[],
  lines: linesOf<DeliveredLine>(r.lines, 'orderLine'),
});

const toOrder = (r: OrderColumns, deliveries: readonly DeliveryRow[]): PurchaseOrderRow => ({
  id: r.id,
  requestId: r.request_id,
  ...place(r),
  supplierName: r.supplier_name,
  supplierNumber: r.supplier_number,
  reference: r.reference,
  orderedOn: r.ordered_on,
  expectedOn: r.expected_on,
  requestSha256: r.request_sha256,
  state: r.state,
  orderedBy: r.ordered_by,
  orderedByName: r.ordered_by_name,
  createdAt: r.created_at,
  reason: r.reason,
  closedBy: r.closed_by,
  closedByName: r.closed_by_name,
  closedAt: r.closed_at,
  version: r.version,
  lines: linesOf<OrderLine>(r.lines, 'position'),
  deliveries,
});

const PLACE_COLUMNS = `s.label AS worksite_label, s.project_id, p.label AS project_label,
    w.title AS work_order_title`;
const PLACE_JOINS = `JOIN worksites s ON s.id = x.worksite_id
  LEFT JOIN projects p ON p.id = s.project_id
  LEFT JOIN work_orders w ON w.id = x.work_order_id`;

const REQUESTS = `SELECT x.*, ${PLACE_COLUMNS}, u.display_name AS requested_by_name,
    d.display_name AS decided_by_name,
    (SELECT json_group_array(json_object('position', l.position, 'item', l.item,
        'quantityThousandths', l.quantity_thousandths, 'unit', l.unit))
      FROM purchase_request_lines l WHERE l.request_id = x.id) AS lines
  FROM purchase_requests x ${PLACE_JOINS}
  JOIN users u ON u.id = x.requested_by
  LEFT JOIN users d ON d.id = x.decided_by`;

const ORDERS = `SELECT x.*, ${PLACE_COLUMNS}, u.display_name AS ordered_by_name,
    c.display_name AS closed_by_name,
    (SELECT json_group_array(json_object('position', l.position, 'requestLine', l.request_line,
        'item', l.item, 'quantityThousandths', l.quantity_thousandths, 'unit', l.unit,
        'unitPriceCents', l.unit_price_cents))
      FROM purchase_order_lines l WHERE l.order_id = x.id) AS lines
  FROM purchase_orders x ${PLACE_JOINS}
  JOIN users u ON u.id = x.ordered_by
  LEFT JOIN users c ON c.id = x.closed_by`;

const DELIVERIES = `SELECT x.*, u.display_name AS recorded_by_name,
    w.display_name AS withdrawn_by_name,
    EXISTS (SELECT 1 FROM delivery_damages m WHERE m.delivery_id = x.id) AS damaged,
    (SELECT json_group_array(p.id ORDER BY p.created_at, p.id) FROM site_log_photos p
      WHERE p.damaged_delivery_id = x.id AND p.state = 'stored') AS damage_photos,
    (SELECT json_group_array(json_object('orderLine', l.order_line,
        'quantityThousandths', l.quantity_thousandths))
      FROM purchase_delivery_lines l WHERE l.delivery_id = x.id) AS lines
  FROM purchase_deliveries x
  JOIN users u ON u.id = x.recorded_by
  LEFT JOIN users w ON w.id = x.withdrawn_by`;

const AUDIT = `INSERT INTO audit_events
  (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)`;

/** Every site, or only those in the JSON list bound as ?1. */
const SCOPE = `(?1 IS NULL OR x.worksite_id IN (SELECT value FROM json_each(?1)))`;
const scopeBind = (sites: SiteScope): string | null =>
  sites === 'all' ? null : JSON.stringify(sites);

const isUnique = (error: unknown): error is Error =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/** Purchases (BC13, ADR 0086); each change writes its audit event in the same batch. */
export class D1PurchaseStore implements PurchaseStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private bind(sql: string, ...values: unknown[]): D1PreparedStatement {
    return this.db.prepare(sql).bind(...values);
  }

  async getRequest(id: string): Promise<PurchaseRequestRow | null> {
    const row = await this.bind(`${REQUESTS} WHERE x.id = ?`, id).first<RequestColumns>();
    return row === null ? null : toRequest(row);
  }

  async getOrder(id: string): Promise<PurchaseOrderRow | null> {
    const row = await this.bind(`${ORDERS} WHERE x.id = ?`, id).first<OrderColumns>();
    return row === null ? null : ((await this.withDeliveries([row]))[0] ?? null);
  }

  async getOrders(ids: readonly string[]): Promise<PurchaseOrderRow[]> {
    const rows = await this.bind(
      `${ORDERS} WHERE x.id IN (SELECT value FROM json_each(?))`,
      JSON.stringify(ids),
    ).all<OrderColumns>();
    return this.withDeliveries(rows.results);
  }

  async getDelivery(id: string): Promise<DeliveryRow | null> {
    const row = await this.bind(`${DELIVERIES} WHERE x.id = ?`, id).first<DeliveryColumns>();
    return row === null ? null : toDelivery(row);
  }

  private async withDeliveries(rows: readonly OrderColumns[]): Promise<PurchaseOrderRow[]> {
    if (rows.length === 0) return [];
    const found = await this.bind(
      `${DELIVERIES} WHERE x.order_id IN (SELECT value FROM json_each(?)) AND x.state <> 'reserved'
       ORDER BY x.delivered_on, x.recorded_at, x.id`,
      JSON.stringify(rows.map((row) => row.id)),
    ).all<DeliveryColumns>();
    const byOrder = new Map<string, DeliveryRow[]>();
    for (const delivery of found.results.map(toDelivery))
      byOrder.set(delivery.orderId, [...(byOrder.get(delivery.orderId) ?? []), delivery]);
    return rows.map((row) => toOrder(row, byOrder.get(row.id) ?? []));
  }

  async listRequests(
    sites: SiteScope,
    from: string,
    before: string,
    limit: number,
  ): Promise<PurchaseRequestRow[]> {
    const rows = await this.bind(
      `${REQUESTS} WHERE ${SCOPE}
         AND (x.state = 'open' OR (x.decided_at >= ?2 AND x.decided_at < ?3))
       ORDER BY x.requested_at DESC, x.id LIMIT ?4`,
      scopeBind(sites),
      from,
      before,
      limit,
    ).all<RequestColumns>();
    return rows.results.map(toRequest);
  }

  async listOrders(
    sites: SiteScope,
    from: string,
    before: string,
    days: { readonly from: LocalDate; readonly to: LocalDate },
    limit: number,
  ): Promise<PurchaseOrderRow[]> {
    const rows = await this.bind(
      `${ORDERS} WHERE ${SCOPE}
         AND (x.state = 'ordered' OR (x.closed_at >= ?2 AND x.closed_at < ?3)
           OR EXISTS (SELECT 1 FROM purchase_deliveries t WHERE t.order_id = x.id
             AND t.state <> 'reserved' AND t.delivered_on BETWEEN ?4 AND ?5)
           -- What was ordered for a listed request, so the page can say what still is not.
           OR EXISTS (SELECT 1 FROM purchase_requests r WHERE r.id = x.request_id
             AND (r.state = 'open' OR (r.decided_at >= ?2 AND r.decided_at < ?3))))
       ORDER BY x.ordered_on DESC, x.created_at DESC, x.id LIMIT ?6`,
      scopeBind(sites),
      from,
      before,
      days.from,
      days.to,
      limit,
    ).all<OrderColumns>();
    return this.withDeliveries(rows.results);
  }

  async listExpected(sites: SiteScope, limit: number): Promise<PurchaseOrderRow[]> {
    const rows = await this.bind(
      `${ORDERS} WHERE ${SCOPE} AND x.state = 'ordered'
       ORDER BY x.expected_on IS NULL, x.expected_on, x.ordered_on, x.id LIMIT ?2`,
      scopeBind(sites),
      limit,
    ).all<OrderColumns>();
    return this.withDeliveries(rows.results);
  }

  async listForWorkOrder(workOrderId: string, limit: number): Promise<PurchaseOrderRow[]> {
    const rows = await this.bind(
      `${ORDERS} WHERE x.work_order_id = ? AND x.state <> 'cancelled'
       ORDER BY x.ordered_on, x.id LIMIT ?`,
      workOrderId,
      limit,
    ).all<OrderColumns>();
    return this.withDeliveries(rows.results);
  }

  async countOpenRequests(userId: string): Promise<number> {
    const row = await this.bind(
      "SELECT count(*) AS n FROM purchase_requests WHERE requested_by = ? AND state = 'open'",
      userId,
    ).first<{ n: number }>();
    return row?.n ?? 0;
  }

  async createRequest(request: NewPurchaseRequest): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.bind(
          `INSERT INTO purchase_requests (id, worksite_id, work_order_id, needed_on, note,
             request_sha256, state, requested_by, requested_at)
           VALUES (?, ?, ?, ?, ?, ?, 'open', ?, ?)`,
          request.id,
          request.worksiteId,
          request.workOrderId,
          request.neededOn,
          request.note,
          request.requestSha256,
          request.requestedBy,
          request.at,
        ),
        this.bind(
          `INSERT INTO purchase_request_lines (request_id, position, item, quantity_thousandths, unit)
           SELECT ?, key + 1, value ->> 'item', value ->> 'quantityThousandths', value ->> 'unit'
           FROM json_each(?)`,
          request.id,
          JSON.stringify(request.lines),
        ),
        this.bind(
          `${AUDIT} VALUES (?, ?, 'purchase-request.created', 'purchase-request', ?, ?,
             json_object('worksiteId', ?, 'lines', ?))`,
          this.newId(),
          request.requestedBy,
          request.id,
          request.at,
          request.worksiteId,
          request.lines.length,
        ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUnique(error)) return 'duplicate-id';
      throw error;
    }
  }

  async createOrder(
    order: NewPurchaseOrder,
  ): Promise<'created' | 'duplicate-id' | 'request-changed'> {
    try {
      const [inserted] = await this.db.batch([
        this.bind(
          `INSERT INTO purchase_orders (id, request_id, worksite_id, work_order_id, supplier_name,
             supplier_number, reference, ordered_on, expected_on, request_sha256, state,
             ordered_by, created_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'ordered', ?11, ?12
           WHERE ?2 IS NULL OR EXISTS (SELECT 1 FROM purchase_requests
             WHERE id = ?2 AND state = 'open' AND version = ?13)`,
          order.id,
          order.requestId,
          order.worksiteId,
          order.workOrderId,
          order.supplierName,
          order.supplierNumber,
          order.reference,
          order.orderedOn,
          order.expectedOn,
          order.requestSha256,
          order.orderedBy,
          order.at,
          order.requestVersion,
        ),
        // The statements below do nothing when the order was not inserted.
        this.bind(
          `INSERT INTO purchase_order_lines (order_id, position, request_line, item,
             quantity_thousandths, unit, unit_price_cents)
           SELECT o.id, j.key + 1, j.value ->> 'requestLine', j.value ->> 'item',
             j.value ->> 'quantityThousandths', j.value ->> 'unit', j.value ->> 'unitPriceCents'
           FROM purchase_orders o, json_each(?2) j WHERE o.id = ?1`,
          order.id,
          JSON.stringify(order.lines),
        ),
        this.bind(
          `UPDATE purchase_requests SET version = version + 1,
             state = CASE WHEN ?3 THEN 'done' ELSE state END,
             decided_by = CASE WHEN ?3 THEN ?4 END, decided_at = CASE WHEN ?3 THEN ?5 END
           WHERE id = (SELECT request_id FROM purchase_orders WHERE id = ?1) AND version = ?2`,
          order.id,
          order.requestVersion,
          order.completesRequest ? 1 : 0,
          order.orderedBy,
          order.at,
        ),
        this.bind(
          `${AUDIT} SELECT ?2, ordered_by, 'purchase-order.created', 'purchase-order', id,
             created_at, json_object('worksiteId', worksite_id, 'requestId', request_id, 'lines', ?3)
           FROM purchase_orders WHERE id = ?1`,
          order.id,
          this.newId(),
          order.lines.length,
        ),
      ]);
      return (inserted?.meta.changes ?? 0) === 1 ? 'created' : 'request-changed';
    } catch (error: unknown) {
      if (isUnique(error)) return 'duplicate-id';
      throw error;
    }
  }

  async decideRequest(
    id: string,
    version: number,
    state: Exclude<RequestState, 'open'>,
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [, updated] = await this.db.batch([
      this.bind(
        `${AUDIT} SELECT ?3, ?4, 'purchase-request.' || ?5, 'purchase-request', id, ?6,
           json_object('version', version + 1)
         FROM purchase_requests WHERE id = ?1 AND version = ?2 AND state = 'open'`,
        id,
        version,
        this.newId(),
        actorId,
        state,
        at,
      ),
      this.bind(
        `UPDATE purchase_requests SET state = ?3, reason = ?4, decided_by = ?5, decided_at = ?6,
           version = version + 1
         WHERE id = ?1 AND version = ?2 AND state = 'open'`,
        id,
        version,
        state,
        reason,
        actorId,
        at,
      ),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async changeOrder(
    id: string,
    version: number,
    to: OrderState,
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const guard = `id = ?1 AND version = ?2 AND state = CASE WHEN ?3 = 'ordered' THEN 'closed' ELSE 'ordered' END
      AND (?3 <> 'cancelled' OR NOT EXISTS (SELECT 1 FROM purchase_deliveries t
        WHERE t.order_id = purchase_orders.id AND t.state <> 'withdrawn'))`;
    const [, updated] = await this.db.batch([
      this.bind(
        `${AUDIT} SELECT ?4, ?5, 'purchase-order.' || CASE WHEN ?3 = 'ordered' THEN 'reopened' ELSE ?3 END,
           'purchase-order', id, ?6, json_object('version', version + 1)
         FROM purchase_orders WHERE ${guard}`,
        id,
        version,
        to,
        this.newId(),
        actorId,
        at,
      ),
      this.bind(
        `UPDATE purchase_orders SET state = ?3, reason = ?4,
           closed_by = CASE WHEN ?3 = 'ordered' THEN NULL ELSE ?5 END,
           closed_at = CASE WHEN ?3 = 'ordered' THEN NULL ELSE ?6 END, version = version + 1
         WHERE ${guard}`,
        id,
        version,
        to,
        reason,
        actorId,
        at,
      ),
      // What was asked still has to come: a request this order had answered is open again.
      this.bind(
        `UPDATE purchase_requests SET state = 'open', reason = NULL, decided_by = NULL,
           decided_at = NULL, version = version + 1
         WHERE state = 'done' AND id = (SELECT request_id FROM purchase_orders
           WHERE id = ?1 AND state = 'cancelled' AND version = ?2 + 1 AND closed_at = ?3)`,
        id,
        version,
        at,
      ),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async reserveDelivery(
    delivery: NewDelivery,
  ): Promise<'reserved' | 'duplicate-id' | 'duplicate-note' | 'order-cancelled'> {
    try {
      const [inserted] = await this.db.batch([
        this.bind(
          `INSERT INTO purchase_deliveries (id, order_id, delivered_on, note_number, note_key, note,
             request_sha256, object_key, content_type, size_bytes, state, recorded_by, recorded_at)
           SELECT ?1, id, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'reserved', ?11, ?12
           FROM purchase_orders WHERE id = ?2 AND state <> 'cancelled'`,
          delivery.id,
          delivery.orderId,
          delivery.deliveredOn,
          delivery.noteNumber,
          delivery.noteKey,
          delivery.note,
          delivery.requestSha256,
          delivery.image?.objectKey ?? null,
          delivery.image?.contentType ?? null,
          delivery.image?.sizeBytes ?? null,
          delivery.recordedBy,
          delivery.at,
        ),
        this.bind(
          `INSERT INTO purchase_delivery_lines (delivery_id, order_line, quantity_thousandths)
           SELECT d.id, j.value ->> 'orderLine', j.value ->> 'quantityThousandths'
           FROM purchase_deliveries d, json_each(?2) j WHERE d.id = ?1`,
          delivery.id,
          JSON.stringify(delivery.lines),
        ),
      ]);
      return (inserted?.meta.changes ?? 0) === 1 ? 'reserved' : 'order-cancelled';
    } catch (error: unknown) {
      if (!isUnique(error)) throw error;
      // The id or the order's delivery note was taken; tell which.
      return (await this.getDelivery(delivery.id)) === null ? 'duplicate-note' : 'duplicate-id';
    }
  }

  async markDelivered(id: string, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.bind(
        `${AUDIT} SELECT ?2, ?3, 'purchase-delivery.recorded', 'purchase-delivery', id, ?4,
           json_object('orderId', order_id, 'photo', json(CASE WHEN object_key IS NULL THEN 'false' ELSE 'true' END))
         FROM purchase_deliveries WHERE id = ?1 AND state = 'reserved'`,
        id,
        this.newId(),
        actorId,
        at,
      ),
      this.bind(
        "UPDATE purchase_deliveries SET state = 'recorded' WHERE id = ? AND state = 'reserved'",
        id,
      ),
    ]);
  }

  async withdrawDelivery(
    id: string,
    reason: string,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const guard = `id = ?1 AND state = 'recorded'
      AND order_id IN (SELECT o.id FROM purchase_orders o WHERE o.state = 'ordered')`;
    const [, updated] = await this.db.batch([
      this.bind(
        `${AUDIT} SELECT ?2, ?3, 'purchase-delivery.withdrawn', 'purchase-delivery', id, ?4,
           json_object('orderId', order_id)
         FROM purchase_deliveries WHERE ${guard}`,
        id,
        this.newId(),
        actorId,
        at,
      ),
      this.bind(
        `UPDATE purchase_deliveries SET state = 'withdrawn', withdrawn_reason = ?2,
           withdrawn_by = ?3, withdrawn_at = ?4 WHERE ${guard}`,
        id,
        reason,
        actorId,
        at,
      ),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async staleReservations(
    before: string,
    limit: number,
  ): Promise<{ id: string; objectKey: string | null }[]> {
    const rows = await this.bind(
      `SELECT id, object_key FROM purchase_deliveries
       WHERE state = 'reserved' AND recorded_at < ? ORDER BY recorded_at LIMIT ?`,
      before,
      limit,
    ).all<{ id: string; object_key: string | null }>();
    return rows.results.map((row) => ({ id: row.id, objectKey: row.object_key }));
  }

  async deleteReservation(id: string): Promise<void> {
    await this.db.batch([
      this.bind(
        `DELETE FROM purchase_delivery_lines WHERE delivery_id IN (
           SELECT id FROM purchase_deliveries WHERE id = ? AND state = 'reserved')`,
        id,
      ),
      this.bind("DELETE FROM purchase_deliveries WHERE id = ? AND state = 'reserved'", id),
    ]);
  }

  async maintenanceDue(
    before: string,
    staleBefore: string,
    limit: number,
  ): Promise<MaintenanceDue> {
    const { results } = await this.bind(
      `SELECT * FROM (SELECT 'order' AS kind, x.id AS id,
           (SELECT json_group_array(k.value) FROM purchase_deliveries t
              LEFT JOIN delivery_damages m ON m.delivery_id = t.id,
              json_each(json_array(t.object_key, m.object_key)) k
            WHERE t.order_id = x.id AND k.value IS NOT NULL) AS keys
         FROM purchase_orders x WHERE x.state <> 'ordered' AND x.closed_at < ?1
         ORDER BY x.closed_at LIMIT ?3)
       UNION ALL
       SELECT * FROM (SELECT 'request', x.id, NULL FROM purchase_requests x
         WHERE x.state <> 'open' AND x.decided_at < ?1
           AND NOT EXISTS (SELECT 1 FROM purchase_orders t WHERE t.request_id = x.id) LIMIT 1)
       UNION ALL
       SELECT * FROM (SELECT 'reservation', id, object_key FROM purchase_deliveries
         WHERE state = 'reserved' AND recorded_at < ?2 ORDER BY recorded_at LIMIT ?3)`,
      before,
      staleBefore,
      limit,
    ).all<{ kind: 'order' | 'request' | 'reservation'; id: string; keys: string | null }>();
    return {
      orders: results
        .filter((row) => row.kind === 'order')
        .map((row) => ({ id: row.id, objectKeys: JSON.parse(row.keys ?? '[]') as string[] })),
      requests: results.some((row) => row.kind === 'request'),
      reservations: results
        .filter((row) => row.kind === 'reservation')
        .map((row) => ({ id: row.id, objectKey: row.keys })),
    };
  }

  async deleteOrders(ids: readonly string[]): Promise<void> {
    if (ids.length === 0) return;
    const orders = `SELECT id FROM purchase_orders WHERE state <> 'ordered'
      AND id IN (SELECT value FROM json_each(?1))`;
    const deliveries = `SELECT id FROM purchase_deliveries WHERE order_id IN (${orders})`;
    await this.db.batch(
      [
        `DELETE FROM audit_events WHERE resource_type = 'purchase-delivery' AND resource_id IN (${deliveries})`,
        `DELETE FROM audit_events WHERE resource_type = 'purchase-order' AND resource_id IN (${orders})`,
        `DELETE FROM purchase_delivery_lines WHERE delivery_id IN (${deliveries})`,
        `DELETE FROM purchase_deliveries WHERE order_id IN (${orders})`,
        `DELETE FROM purchase_order_lines WHERE order_id IN (${orders})`,
        `DELETE FROM purchase_orders WHERE id IN (${orders})`,
      ].map((sql) => this.bind(sql, JSON.stringify(ids))),
    );
  }

  async deleteExpiredRequests(before: string, limit: number): Promise<number> {
    const requests = `SELECT x.id FROM purchase_requests x
      WHERE x.state <> 'open' AND x.decided_at < ?1
        AND NOT EXISTS (SELECT 1 FROM purchase_orders t WHERE t.request_id = x.id)
      ORDER BY x.decided_at, x.id LIMIT ?2`;
    const results = await this.db.batch(
      [
        `DELETE FROM audit_events WHERE resource_type = 'purchase-request' AND resource_id IN (${requests})`,
        `DELETE FROM purchase_request_lines WHERE request_id IN (${requests})`,
        `DELETE FROM purchase_requests WHERE id IN (${requests})`,
      ].map((sql) => this.bind(sql, before, limit)),
    );
    return results[2]?.meta.changes ?? 0;
  }
}
