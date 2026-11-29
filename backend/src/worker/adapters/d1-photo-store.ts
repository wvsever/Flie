import type { Photo, PhotoStore } from '../../application/photo-ports';
import type { PhotoType } from '../../domain/photos';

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
}
