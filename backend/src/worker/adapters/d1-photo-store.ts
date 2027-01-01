import type { Photo, PhotoStore, SharedPhoto } from '../../application/photo-ports';
import type { PhotoPolicy, PhotoType } from '../../domain/photos';

interface Row {
  id: string;
  work_order_id: string;
  uploader_user_id: string;
  object_key: string;
  content_type: PhotoType;
  size_bytes: number;
  sha256: string;
  state: Photo['state'];
  created_at: string;
  stored_at: string | null;
}

const toPhoto = (r: Row): Photo => ({
  id: r.id,
  workOrderId: r.work_order_id,
  uploaderUserId: r.uploader_user_id,
  objectKey: r.object_key,
  contentType: r.content_type,
  sizeBytes: r.size_bytes,
  sha256: r.sha256,
  state: r.state,
  createdAt: r.created_at,
  storedAt: r.stored_at,
});

interface SharedRow {
  photo_id: string;
  site_label: string;
  created_at: string;
  content_type: PhotoType;
  size_bytes: number;
  object_key: string;
}

const toShared = (r: SharedRow): SharedPhoto => ({
  photoId: r.photo_id,
  siteLabel: r.site_label,
  uploadedAt: r.created_at,
  contentType: r.content_type,
  sizeBytes: r.size_bytes,
  objectKey: r.object_key,
});

/**
 * Shared photos a customer may see: stored, shared with the project, and on a site that still
 * belongs to it, so a site moved to another project takes no shared photo along.
 */
const SHARED = `SELECT p.id AS photo_id, s.label AS site_label, p.created_at, p.content_type,
    p.size_bytes, p.object_key
  FROM shared_photos sp
  JOIN work_order_photos p ON p.id = sp.photo_id
  JOIN work_orders o ON o.id = p.work_order_id
  JOIN worksites s ON s.id = o.worksite_id
  WHERE sp.project_id = ?1 AND s.project_id = ?1 AND p.state = 'stored'`;

/** Tables whose photos count in the storage budget and in the number of photos. */
const PHOTO_TABLES = [
  'work_order_photos',
  // Snags (BC19, ADR 0040).
  'snag_photos',
  // Ground findings (BC27, ADR 0066).
  'ground_finding_photos',
  // The street and the neighbours (BC54, ADR 0127).
  'condition_photos',
  // Complaints after handover (BC64, ADR 0130).
  'after_sales_photos',
  // Damage and theft files (BC73, ADR 0139).
  'damage_photos',
  // Visits by an inspectorate (BC92, ADR 0159).
  'inspection_visit_photos',
  // Pollution on a site and rounds of the signs (BC84, BC87, ADRs 0150 and 0151).
  'site_log_photos',
] as const;
/** Tables whose images and documents count in the same budget, but are no photos of work. */
const FILE_TABLES = [
  // Expense receipts (BC14, ADR 0037).
  'expense_receipts',
  // Delivery notes (BC13, ADR 0086).
  'purchase_deliveries',
  // Damage on a delivery (BC116, ADR 0225).
  'delivery_damages',
  // Safety data sheets (BC49, ADR 0114).
  'hazardous_products',
  // Waste receipts (BC52, ADR 0115).
  'waste_removals',
  // Permits (BC16, ADR 0167).
  'site_permits',
  // Files attached to a record (BC40, BC43, BC61 and BC62, ADRs 0188 and 0189).
  'attached_files',
  // The company's own papers (BC67, ADR 0137).
  'company_paper_files',
  // The certificates of maintenance visits (BC57, ADR 0116).
  'appliance_visit_files',
  // The reports of equipment inspections (BC37, ADR 0111).
  'equipment_inspection_files',
  // The papers of vehicles (BC45, ADR 0049).
  'vehicle_paper_files',
  // The receipts of waste removals (BC52, ADR 0115).
  'waste_removal_files',
  // The invoices themselves of suppliers (BC38, ADR 0080).
  'supplier_invoice_files',
  // The papers of damage and theft files (BC73, ADR 0139).
  'damage_papers',
  // The signed copies of quotations (BC69, ADR 0067).
  'quotation_signed_copies',
  // The papers of recycled material (BC104, ADR 0229).
  'recycled_load_files',
  // The parts of a building's fire file (BC120, ADR 0233).
  'fire_part_files',
] as const;

export class D1PhotoStore implements PhotoStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<Photo | null> {
    const rows = await this.db
      .prepare('SELECT * FROM work_order_photos WHERE id = ?')
      .bind(id)
      .all<Row>();
    const row = rows.results[0];
    return row === undefined ? null : toPhoto(row);
  }

  async listStored(workOrderId: string): Promise<Photo[]> {
    const rows = await this.db
      .prepare(
        "SELECT * FROM work_order_photos WHERE work_order_id = ? AND state = 'stored' ORDER BY created_at LIMIT 100",
      )
      .bind(workOrderId)
      .all<Row>();
    return rows.results.map(toPhoto);
  }

  async count(workOrderId: string): Promise<number> {
    const rows = await this.db
      .prepare('SELECT COUNT(*) AS n FROM work_order_photos WHERE work_order_id = ?')
      .bind(workOrderId)
      .all<{ n: number }>();
    return rows.results[0]?.n ?? 0;
  }

  async reserve(p: Photo): Promise<'reserved' | 'duplicate-id'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'reserved', ?, NULL)`,
        )
        .bind(
          p.id,
          p.workOrderId,
          p.uploaderUserId,
          p.objectKey,
          p.contentType,
          p.sizeBytes,
          p.sha256,
          p.createdAt,
        )
        .run();
      return 'reserved';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return 'duplicate-id';
      throw error;
    }
  }

  async markStored(id: string, actorUserId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          "UPDATE work_order_photos SET state = 'stored', stored_at = ? WHERE id = ? AND state = 'reserved'",
        )
        .bind(at, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'work-order.photo', 'work-order', work_order_id, ?, json_object('photo', id)
           FROM work_order_photos WHERE id = ? AND changes() = 1`,
        )
        .bind(this.newId(), actorUserId, at, id),
    ]);
  }

  async staleReservations(before: string, limit: number): Promise<Photo[]> {
    const rows = await this.db
      .prepare(
        "SELECT * FROM work_order_photos WHERE state = 'reserved' AND created_at < ? ORDER BY created_at LIMIT ?",
      )
      .bind(before, limit)
      .all<Row>();
    return rows.results.map(toPhoto);
  }

  async deleteReservation(id: string): Promise<void> {
    await this.db
      .prepare("DELETE FROM work_order_photos WHERE id = ? AND state = 'reserved'")
      .bind(id)
      .run();
  }

  async usage(): Promise<{ bytes: number; count: number }> {
    const total = (of: string, tables: readonly string[]): string =>
      tables.map((table) => `(SELECT ${of} FROM ${table})`).join(' + ');
    // Sums side by side: D1 refuses a query that joins more than five tables with UNION.
    const rows = await this.db
      .prepare(
        `SELECT ${total('COALESCE(SUM(size_bytes), 0)', [...PHOTO_TABLES, ...FILE_TABLES])} AS bytes,
           ${total('COUNT(*)', PHOTO_TABLES)} AS n`,
      )
      .all<{ bytes: number; n: number }>();
    return { bytes: rows.results[0]?.bytes ?? 0, count: rows.results[0]?.n ?? 0 };
  }

  async expired(before: string, limit: number): Promise<Photo[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.* FROM work_order_photos p JOIN work_orders o ON o.id = p.work_order_id
         WHERE p.state = 'stored' AND p.stored_at < ? AND o.state = 'accepted'
         ORDER BY p.stored_at LIMIT ?`,
      )
      .bind(before, limit)
      .all<Row>();
    return rows.results.map(toPhoto);
  }

  async deleteExpired(ids: readonly string[], at: string): Promise<void> {
    if (ids.length === 0) return;
    // One D1 call for the whole batch, so a run's calls do not grow with the photos it removes.
    await this.db.batch(
      ids.flatMap((id) => [
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, NULL, 'work-order.photo-expired', 'work-order', work_order_id, ?, json_object('photo', id)
             FROM work_order_photos WHERE id = ? AND state = 'stored'`,
          )
          .bind(this.newId(), at, id),
        // A share row goes with its photo, so the photo's row can go (BC18, migration 0042).
        this.db.prepare('DELETE FROM shared_photos WHERE photo_id = ?').bind(id),
        this.db.prepare("DELETE FROM work_order_photos WHERE id = ? AND state = 'stored'").bind(id),
      ]),
    );
  }

  async sharedAt(workOrderId: string): Promise<ReadonlyMap<string, string>> {
    const rows = await this.db
      .prepare(
        `SELECT sp.photo_id, sp.shared_at FROM shared_photos sp
         JOIN work_order_photos p ON p.id = sp.photo_id WHERE p.work_order_id = ?`,
      )
      .bind(workOrderId)
      .all<{ photo_id: string; shared_at: string }>();
    return new Map(rows.results.map((row) => [row.photo_id, row.shared_at]));
  }

  async share(
    photoId: string,
    projectId: string,
    actorId: string,
    at: string,
  ): Promise<'shared' | 'already' | 'refused'> {
    const [inserted] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO shared_photos (photo_id, project_id, shared_by, shared_at)
           SELECT p.id, ?2, ?3, ?4 FROM work_order_photos p
           JOIN work_orders o ON o.id = p.work_order_id
           JOIN worksites s ON s.id = o.worksite_id
           JOIN projects pr ON pr.id = s.project_id
           WHERE p.id = ?1 AND p.state = 'stored' AND s.project_id = ?2 AND pr.state = 'active'
           ON CONFLICT (photo_id) DO NOTHING`,
        )
        .bind(photoId, projectId, actorId, at),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?5, ?3, 'work-order.photo-shared', 'work-order', work_order_id, ?4,
             json_object('photo', id, 'project', ?2)
           FROM work_order_photos WHERE id = ?1 AND changes() = 1`,
        )
        .bind(photoId, projectId, actorId, at, this.newId()),
    ]);
    if ((inserted?.meta.changes ?? 0) === 1) return 'shared';
    const existing = await this.db
      .prepare('SELECT 1 AS found FROM shared_photos WHERE photo_id = ? AND project_id = ?')
      .bind(photoId, projectId)
      .first<{ found: number }>();
    return existing === null ? 'refused' : 'already';
  }

  async unshare(photoId: string, actorId: string, at: string): Promise<boolean> {
    const [, deleted] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?4, ?2, 'work-order.photo-unshared', 'work-order', p.work_order_id, ?3,
             json_object('photo', p.id, 'project', sp.project_id)
           FROM shared_photos sp JOIN work_order_photos p ON p.id = sp.photo_id
           WHERE sp.photo_id = ?1`,
        )
        .bind(photoId, actorId, at, this.newId()),
      this.db.prepare('DELETE FROM shared_photos WHERE photo_id = ?').bind(photoId),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }

  async listShared(projectId: string, limit: number): Promise<SharedPhoto[]> {
    const rows = await this.db
      .prepare(`${SHARED} ORDER BY p.created_at DESC, p.id LIMIT ?2`)
      .bind(projectId, limit)
      .all<SharedRow>();
    return rows.results.map(toShared);
  }

  async getShared(projectId: string, photoId: string): Promise<SharedPhoto | null> {
    const row = await this.db
      .prepare(`${SHARED} AND sp.photo_id = ?2`)
      .bind(projectId, photoId)
      .first<SharedRow>();
    return row === null ? null : toShared(row);
  }

  async getPolicy(): Promise<PhotoPolicy | null> {
    const rows = await this.db
      .prepare('SELECT retention_days, budget_bytes, version FROM photo_policy WHERE id = 1')
      .all<{ retention_days: number; budget_bytes: number; version: number }>();
    const row = rows.results[0];
    return row === undefined
      ? null
      : { retentionDays: row.retention_days, budgetBytes: row.budget_bytes, version: row.version };
  }

  async savePolicy(
    policy: PhotoPolicy,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO photo_policy (id, retention_days, budget_bytes, version, updated_by, updated_at)
               VALUES (1, ?, ?, 1, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(policy.retentionDays, policy.budgetBytes, actorId, at)
        : this.db
            .prepare(
              `UPDATE photo_policy SET retention_days = ?, budget_bytes = ?, version = version + 1, updated_by = ?, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(policy.retentionDays, policy.budgetBytes, actorId, at, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'photo-policy.update', 'photo-policy', '1', ?, json_object('retentionDays', ?, 'budgetBytes', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, at, policy.retentionDays, policy.budgetBytes),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
