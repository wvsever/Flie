import type { DamagePhoto, DamagePhotoStore } from '../../application/damage-photos';
import type { LocalDate } from '../../domain/dates';
import type { PhotoType } from '../../domain/photos';

interface Row {
  id: string;
  file_id: string;
  object_key: string;
  content_type: PhotoType;
  size_bytes: number;
  stored_at: string | null;
}

const toPhoto = (row: Row): DamagePhoto => ({
  id: row.id,
  fileId: row.file_id,
  objectKey: row.object_key,
  contentType: row.content_type,
  sizeBytes: row.size_bytes,
  stored: row.stored_at !== null,
});
const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) > 0;

/** Photos of damage and theft files (BC73, ADR 0139); the audit names the file only. */
export class D1DamagePhotoStore implements DamagePhotoStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async forFile(fileId: string): Promise<DamagePhoto[] | null> {
    const rows = await this.db
      .prepare(
        `SELECT p.* FROM damage_files f LEFT JOIN damage_photos p ON p.file_id = f.id
         WHERE f.id = ? ORDER BY p.created_at, p.id`,
      )
      .bind(fileId)
      .all<Row | (Record<keyof Row, null> & { id: null })>();
    return rows.results.length === 0
      ? null
      : rows.results.flatMap((row) => (row.id === null ? [] : [toPhoto(row)]));
  }

  async reportedBy(fileId: string, userId: string, since: string): Promise<boolean> {
    const row = await this.db
      .prepare(
        `SELECT 1 FROM audit_events WHERE resource_type = 'damage-file' AND resource_id = ?
           AND action = 'damage-file.reported' AND actor_user_id = ? AND occurred_at >= ? LIMIT 1`,
      )
      .bind(fileId, userId, since)
      .first();
    return row !== null;
  }

  async get(id: string): Promise<DamagePhoto | null> {
    const row = await this.db
      .prepare('SELECT * FROM damage_photos WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toPhoto(row);
  }

  async reserve(photo: Omit<DamagePhoto, 'stored'>, at: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `INSERT INTO damage_photos (id, file_id, object_key, content_type, size_bytes, created_at)
         VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
      )
      .bind(photo.id, photo.fileId, photo.objectKey, photo.contentType, photo.sizeBytes, at)
      .run();
    return changed(result);
  }

  /** On the file, after a change that was made; before a removal with `always`. */
  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    always = false,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'damage-file', file_id, ?5, json_object('photoId', id)
         FROM damage_photos WHERE id = ?4 ${always ? '' : 'AND changes() > 0'}`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async markStored(id: string, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare('UPDATE damage_photos SET stored_at = ? WHERE id = ? AND stored_at IS NULL')
        .bind(at, id),
      this.audit('damage-file.photo-stored', id, actorId, at),
    ]);
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.audit('damage-file.photo-removed', id, actorId, at, true),
      this.db.prepare('DELETE FROM damage_photos WHERE id = ?').bind(id),
    ]);
    return changed(result);
  }

  async closedBefore(
    day: LocalDate,
    limit: number,
  ): Promise<{ readonly id: string; readonly objectKeys: readonly string[] }[]> {
    const rows = await this.db
      .prepare(
        `SELECT f.id, (SELECT json_group_array(p.object_key) FROM damage_photos p
           WHERE p.file_id = f.id) AS keys
         FROM damage_files f WHERE f.closed_on < ? ORDER BY f.closed_on, f.id LIMIT ?`,
      )
      .bind(day, limit)
      .all<{ id: string; keys: string }>();
    return rows.results.map((row) => ({
      id: row.id,
      objectKeys: JSON.parse(row.keys) as string[],
    }));
  }

  async deleteFiles(ids: readonly string[]): Promise<void> {
    const list = JSON.stringify(ids);
    await this.db.batch(
      [
        'DELETE FROM damage_photos WHERE file_id IN (SELECT value FROM json_each(?))',
        'DELETE FROM damage_files WHERE id IN (SELECT value FROM json_each(?))',
      ].map((sql) => this.db.prepare(sql).bind(list)),
    );
  }
}
