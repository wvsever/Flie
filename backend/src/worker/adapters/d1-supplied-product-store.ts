import type {
  ProductSuggestions,
  SealedProduct,
  SuppliedProductStore,
} from '../../application/supplied-products';

type Order = ProductSuggestions['orders'][number];
type Device = ProductSuggestions['devices'][number];

/**
 * Products in a complaint file (BC95, ADR 0220), as the encrypted text the application sealed. Each
 * change is written with an audit event on the file that holds the version and nothing else.
 */
export class D1SuppliedProductStore implements SuppliedProductStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(fileId: string): Promise<SealedProduct | null> {
    return this.db
      .prepare('SELECT sealed, version FROM supplied_products WHERE file_id = ?')
      .bind(fileId)
      .first<SealedProduct>();
  }

  async suggestions(worksiteId: string): Promise<ProductSuggestions> {
    const [orders, devices] = await this.db.batch([
      this.db
        .prepare(
          `SELECT o.id, o.supplier_name AS supplier, o.reference, o.ordered_on AS orderedOn,
             COALESCE((SELECT group_concat(l.item, ', ') FROM purchase_order_lines l
               WHERE l.order_id = o.id), '') AS items,
             (SELECT d.note_number FROM purchase_deliveries d WHERE d.order_id = o.id
               AND d.state = 'recorded' AND d.note_number IS NOT NULL
               ORDER BY d.delivered_on DESC, d.id LIMIT 1) AS deliveryNote
           FROM purchase_orders o WHERE o.worksite_id = ? AND o.state <> 'cancelled'
           ORDER BY o.ordered_on DESC, o.id LIMIT 50`,
        )
        .bind(worksiteId),
      this.db
        .prepare(
          `SELECT id, name, serial FROM (
             SELECT a.id, a.label AS name, a.identifier AS serial, a.created_at AS at
             FROM maintained_appliances a WHERE a.worksite_id = ?1
             UNION ALL
             SELECT i.id, trim(COALESCE(i.make, '') || ' ' || COALESCE(i.model, '')), i.serial,
               i.created_at
             FROM installed_devices i JOIN work_orders w ON w.id = i.work_order_id
             WHERE w.worksite_id = ?1)
           WHERE name <> '' OR serial IS NOT NULL ORDER BY at DESC, id LIMIT 50`,
        )
        .bind(worksiteId),
    ]);
    return {
      orders: (orders?.results ?? []) as Order[],
      devices: (devices?.results ?? []) as Device[],
    };
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    fileId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'after-sales-file', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, fileId, at, JSON.stringify(metadata));
  }

  async save(fileId: string, value: SealedProduct, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO supplied_products (file_id, sealed, version, created_at, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?4
           WHERE ?3 = 1 OR EXISTS (SELECT 1 FROM supplied_products WHERE file_id = ?1)
           ON CONFLICT (file_id) DO UPDATE SET sealed = excluded.sealed,
             version = excluded.version, updated_at = excluded.updated_at
           WHERE supplied_products.version = excluded.version - 1`,
        )
        .bind(fileId, value.sealed, value.version, at),
      this.audit(
        'after-sales-file.supplied-product-saved',
        fileId,
        { version: value.version },
        actorId,
        at,
      ),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(fileId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM supplied_products WHERE file_id = ?').bind(fileId),
      this.audit('after-sales-file.supplied-product-removed', fileId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
