import type { Photo, PhotoStore } from '../../application/photo-ports';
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
    const rows = await this.db
      .prepare('SELECT COALESCE(SUM(size_bytes), 0) AS bytes, COUNT(*) AS n FROM work_order_photos')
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
        this.db.prepare("DELETE FROM work_order_photos WHERE id = ? AND state = 'stored'").bind(id),
      ]),
    );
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
