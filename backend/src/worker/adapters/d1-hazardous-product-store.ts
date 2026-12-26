import type {
  HazardousProductStore,
  ProductOnBoard,
  SiteDelivery,
  SiteProduct,
  StoredSheet,
} from '../../application/hazardous-products';
import {
  PRODUCTS_MAX,
  type Diisocyanates,
  type HazardousProduct,
  type SheetLanguage,
} from '../../domain/hazardous-products';

interface Row {
  id: string;
  name: string;
  supplier: string | null;
  sheet_url: string | null;
  sheet_on: string | null;
  sheet_language: SheetLanguage | null;
  diisocyanates: Diisocyanates;
  transport_line: string | null;
  stored_at: string | null;
  version: number;
}

const toProduct = (r: Row): HazardousProduct => ({
  id: r.id,
  name: r.name,
  supplier: r.supplier,
  sheetUrl: r.sheet_url,
  sheetOn: r.sheet_on,
  sheetLanguage: r.sheet_language,
  diisocyanates: r.diisocyanates,
  transportLine: r.transport_line,
  hasFile: r.stored_at !== null,
  version: r.version,
});

const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) > 0;

/**
 * Hazardous products (BC49, ADR 0114). Each change is written with its audit event, which holds
 * the answer on diisocyanates and the site, never a name that was typed.
 */
export class D1HazardousProductStore implements HazardousProductStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<HazardousProduct[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM hazardous_products ORDER BY name COLLATE NOCASE, id LIMIT ${String(PRODUCTS_MAX)}`,
      )
      .all<Row>();
    return rows.results.map(toProduct);
  }

  async get(id: string): Promise<HazardousProduct | null> {
    const row = await this.db
      .prepare('SELECT * FROM hazardous_products WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toProduct(row);
  }

  /** Written after a change, only when that change was made; before a removal with `always`. */
  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    worksiteId: string | null = null,
    always = false,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'hazardous-product', id, ?5,
           json_object('diisocyanates', diisocyanates, 'worksiteId', ?6)
         FROM hazardous_products WHERE id = ?4 ${always ? '' : 'AND changes() > 0'}`,
      )
      .bind(this.newId(), actorId, action, id, at, worksiteId);
  }

  async add(
    product: HazardousProduct,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate'> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO hazardous_products (id, name, supplier, sheet_url, sheet_on, sheet_language,
             diisocyanates, transport_line, created_at, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?9) ON CONFLICT DO NOTHING`,
        )
        .bind(
          product.id,
          product.name,
          product.supplier,
          product.sheetUrl,
          product.sheetOn,
          product.sheetLanguage,
          product.diisocyanates,
          product.transportLine,
          at,
        ),
      this.audit('hazardous-product.added', product.id, actorId, at),
    ]);
    return changed(result) ? 'added' : 'duplicate';
  }

  async update(
    product: HazardousProduct,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE hazardous_products SET name = ?, supplier = ?, sheet_url = ?, sheet_on = ?,
             sheet_language = ?, diisocyanates = ?, transport_line = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(
          product.name,
          product.supplier,
          product.sheetUrl,
          product.sheetOn,
          product.sheetLanguage,
          product.diisocyanates,
          product.transportLine,
          at,
          product.id,
          expectedVersion,
        ),
      this.audit('hazardous-product.changed', product.id, actorId, at),
    ]);
    return changed(result);
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, , result] = await this.db.batch([
      this.audit('hazardous-product.removed', id, actorId, at, null, true),
      this.db.prepare('DELETE FROM hazardous_product_sites WHERE product_id = ?').bind(id),
      this.db.prepare('DELETE FROM hazardous_products WHERE id = ?').bind(id),
    ]);
    return changed(result);
  }

  async sheet(id: string): Promise<StoredSheet | null> {
    const row = await this.db
      .prepare(
        `SELECT object_key, size_bytes, stored_at FROM hazardous_products
         WHERE id = ? AND object_key IS NOT NULL`,
      )
      .bind(id)
      .first<{ object_key: string; size_bytes: number; stored_at: string | null }>();
    return row === null
      ? null
      : { objectKey: row.object_key, sizeBytes: row.size_bytes, stored: row.stored_at !== null };
  }

  async reserveSheet(id: string, objectKey: string, sizeBytes: number): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE hazardous_products SET object_key = ?2, size_bytes = ?3, stored_at = NULL
         WHERE id = ?1 AND (object_key IS NULL OR object_key = ?2)`,
      )
      .bind(id, objectKey, sizeBytes)
      .run();
    return changed(result);
  }

  async markSheetStored(id: string, objectKey: string, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare('UPDATE hazardous_products SET stored_at = ? WHERE id = ? AND object_key = ?')
        .bind(at, id, objectKey),
      this.audit('hazardous-product.sheet-stored', id, actorId, at),
    ]);
  }

  async forSites(worksiteIds: readonly string[]): Promise<SiteProduct[]> {
    if (worksiteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT p.*, l.worksite_id, l.work_order_id, o.title AS work_order_title,
           d.delivered_on, CASE WHEN o.state = 'accepted' THEN 0 ELSE 1 END AS in_use
         FROM hazardous_product_sites l
         JOIN hazardous_products p ON p.id = l.product_id
         LEFT JOIN work_orders o ON o.id = l.work_order_id
         LEFT JOIN purchase_deliveries d ON d.id = l.delivery_id
         WHERE l.worksite_id IN (SELECT value FROM json_each(?))
         ORDER BY l.worksite_id, p.name COLLATE NOCASE, p.id`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<
        Row & {
          worksite_id: string;
          work_order_id: string | null;
          work_order_title: string | null;
          delivered_on: string | null;
          in_use: number;
        }
      >();
    return rows.results.map((row) => ({
      ...toProduct(row),
      worksiteId: row.worksite_id,
      workOrderId: row.work_order_id,
      workOrderTitle: row.work_order_title,
      deliveredOn: row.delivered_on,
      inUse: row.in_use === 1,
      fileStoredAt: row.stored_at,
    }));
  }

  async onBoard(vehicleIds: readonly string[]): Promise<ProductOnBoard[]> {
    if (vehicleIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT p.*, l.id AS load_id, l.packages, l.amount_thousandths, l.unit, l.counted_on,
           v.label AS vehicle_label
         FROM vehicle_loads l
         JOIN hazardous_products p ON p.id = l.product_id
         JOIN vehicles v ON v.id = l.vehicle_id
         WHERE l.vehicle_id IN (SELECT value FROM json_each(?))
         ORDER BY v.label COLLATE NOCASE, v.id, p.name COLLATE NOCASE, l.id`,
      )
      .bind(JSON.stringify(vehicleIds))
      .all<
        Row & {
          load_id: string;
          packages: number;
          amount_thousandths: number;
          unit: 'l' | 'kg';
          counted_on: string;
          vehicle_label: string;
        }
      >();
    return rows.results.map((row) => ({
      ...toProduct(row),
      fileStoredAt: row.stored_at,
      load: {
        id: row.load_id,
        vehicleLabel: row.vehicle_label,
        packages: row.packages,
        amountThousandths: row.amount_thousandths,
        unit: row.unit,
        countedOn: row.counted_on,
      },
    }));
  }

  async link(
    link: {
      readonly productId: string;
      readonly worksiteId: string;
      readonly workOrderId: string | null;
      readonly deliveryId: string | null;
    },
    max: number,
    actorId: string,
    at: string,
  ): Promise<'linked' | 'full'> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO hazardous_product_sites (product_id, worksite_id, work_order_id, delivery_id, created_at)
           SELECT ?1, ?2, ?3, ?4, ?5
           WHERE (SELECT COUNT(*) FROM hazardous_product_sites
                  WHERE worksite_id = ?2 AND product_id <> ?1) < ?6
           ON CONFLICT (product_id, worksite_id) DO UPDATE SET
             work_order_id = excluded.work_order_id, delivery_id = excluded.delivery_id`,
        )
        .bind(link.productId, link.worksiteId, link.workOrderId, link.deliveryId, at, max),
      this.audit('hazardous-product.linked', link.productId, actorId, at, link.worksiteId),
    ]);
    return changed(result) ? 'linked' : 'full';
  }

  async unlink(
    productId: string,
    worksiteId: string,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare('DELETE FROM hazardous_product_sites WHERE product_id = ? AND worksite_id = ?')
        .bind(productId, worksiteId),
      this.audit('hazardous-product.unlinked', productId, actorId, at, worksiteId),
    ]);
    return changed(result);
  }

  async deliveries(worksiteId: string, limit: number): Promise<SiteDelivery[]> {
    const rows = await this.db
      .prepare(
        `SELECT d.id, d.delivered_on, o.supplier_name,
           (SELECT json_group_array(l.item) FROM purchase_delivery_lines a
            JOIN purchase_order_lines l ON l.order_id = o.id AND l.position = a.order_line
            WHERE a.delivery_id = d.id AND a.quantity_thousandths > 0) AS items
         FROM purchase_deliveries d JOIN purchase_orders o ON o.id = d.order_id
         WHERE o.worksite_id = ? AND d.state = 'recorded'
         ORDER BY d.delivered_on DESC, d.recorded_at DESC LIMIT ?`,
      )
      .bind(worksiteId, limit)
      .all<{ id: string; delivered_on: string; supplier_name: string; items: string }>();
    return rows.results.map((row) => ({
      id: row.id,
      deliveredOn: row.delivered_on,
      supplierName: row.supplier_name,
      items: JSON.parse(row.items) as string[],
    }));
  }

  async deliveryAt(id: string, worksiteId: string): Promise<boolean> {
    const row = await this.db
      .prepare(
        `SELECT 1 AS found FROM purchase_deliveries d JOIN purchase_orders o ON o.id = d.order_id
         WHERE d.id = ? AND o.worksite_id = ? AND d.state = 'recorded'`,
      )
      .bind(id, worksiteId)
      .first<{ found: number }>();
    return row !== null;
  }
}
