import type {
  InspectionVisit,
  InspectionVisitStore,
  ListedVisits,
  PlannedShift,
  ProofItem,
  VisitPhoto,
  VisitPhotoView,
} from '../../application/inspection-visits';
import type { RecordSealer } from '../../application/sealed-records';
import type { InspectionVisitFields } from '../../domain/inspection-visits';
import type { PhotoType } from '../../domain/photos';
import type { Row } from './d1-records';
import { D1SealedLetters } from './d1-sealed-letters';

const toPhoto = (row: Row): VisitPhoto => ({
  id: String(row['id']),
  visitId: String(row['visit_id']),
  lineId: row['line_id'] as string | null,
  objectKey: String(row['object_key']),
  contentType: row['content_type'] as PhotoType,
  sizeBytes: Number(row['size_bytes']),
  sha256: String(row['sha256']),
  state: row['state'] as VisitPhoto['state'],
});
const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) > 0;

/** Visits by an inspectorate (BC92, ADR 0159), encrypted, with their photos. */
export class D1InspectionVisitStore
  extends D1SealedLetters<
    InspectionVisitFields,
    Pick<InspectionVisitFields, 'worksiteId' | 'closedOn'>
  >
  implements InspectionVisitStore
{
  constructor(db: D1Database, sealer: RecordSealer | null) {
    super(db, sealer, {
      table: 'inspection_visits',
      type: 'inspection-visit',
      columns: { worksiteId: 'worksite_id', closedOn: 'closed_on' },
    });
  }

  /** Open visits first, each group by the day of the visit, latest first. */
  async list(): Promise<ListedVisits> {
    const [visits, photos, sites] = await this.db.batch<Row>([
      this.db.prepare('SELECT * FROM inspection_visits'),
      this.db.prepare(
        `SELECT id, visit_id, line_id FROM inspection_visit_photos
         WHERE state = 'stored' ORDER BY created_at, id`,
      ),
      this.db.prepare(
        'SELECT id, label FROM worksites WHERE id IN (SELECT worksite_id FROM inspection_visits)',
      ),
    ]);
    const opened = await Promise.all((visits?.results ?? []).map((row) => this.unseal(row)));
    const rank = (visit: InspectionVisit): string =>
      `${visit.closedOn === null ? '1' : '0'}${visit.visitedOn}${visit.id}`;
    return {
      visits: opened.sort((a, b) => rank(b).localeCompare(rank(a))),
      photos: (photos?.results ?? []).map((row): VisitPhotoView => ({
        id: String(row['id']),
        visitId: String(row['visit_id']),
        lineId: row['line_id'] as string | null,
      })),
      sites: new Map(
        (sites?.results ?? []).map((row) => [String(row['id']), String(row['label'])] as const),
      ),
    };
  }

  /** The open visits as stored, for a batch with other reads; `opened` reads them. */
  openStatement(worksiteId: string | null): D1PreparedStatement {
    return this.db
      .prepare(
        `SELECT * FROM inspection_visits
         WHERE closed_on IS NULL AND (?1 IS NULL OR worksite_id = ?1) ORDER BY created_at, id`,
      )
      .bind(worksiteId);
  }

  opened(rows: readonly Row[]): Promise<InspectionVisit[]> {
    return Promise.all(rows.map((row) => this.unseal(row)));
  }

  open(worksiteId: string | null): Promise<InspectionVisit[]> {
    return this.found(this.openStatement(worksiteId));
  }

  async hasSite(worksiteId: string): Promise<boolean> {
    const row = await this.db
      .prepare('SELECT 1 AS found FROM worksites WHERE id = ?')
      .bind(worksiteId)
      .first();
    return row !== null;
  }

  async proofItems(ids: readonly string[]): Promise<ProofItem[]> {
    if (ids.length === 0) return [];
    const { results } = await this.db
      .prepare(
        `SELECT id, 'snags' AS place, worksite_id AS worksiteId,
           location || ': ' || substr(description, 1, 80) AS label, NULL AS day
         FROM snags WHERE id IN (SELECT value FROM json_each(?1))
         UNION ALL
         SELECT id, 'equipment', worksite_id,
           equipment || CASE WHEN identifier IS NULL THEN '' ELSE ' ' || identifier END, inspected_on
         FROM equipment_inspections WHERE id IN (SELECT value FROM json_each(?1))`,
      )
      .bind(JSON.stringify(ids))
      .all<ProofItem>();
    return results;
  }

  async shiftsFrom(worksiteId: string, from: string): Promise<PlannedShift[]> {
    const { results } = await this.db
      .prepare(
        `SELECT s.shift_date AS date, s.starts_at AS startsAt, s.ends_at AS endsAt,
           w.display_name AS workerName
         FROM shifts s JOIN workers w ON w.id = s.worker_id
         WHERE s.worksite_id = ? AND s.shift_date >= ?
         ORDER BY s.shift_date, s.starts_at, w.display_name LIMIT 100`,
      )
      .bind(worksiteId, from)
      .all<PlannedShift>();
    return results;
  }

  override remove(id: string, actorId: string, at: string): Promise<boolean> {
    return super.remove(id, actorId, at, [
      'DELETE FROM inspection_visit_photos WHERE visit_id = ?',
    ]);
  }

  async photosOf(visitId: string): Promise<VisitPhoto[]> {
    const { results } = await this.db
      .prepare('SELECT * FROM inspection_visit_photos WHERE visit_id = ? ORDER BY created_at, id')
      .bind(visitId)
      .all<Row>();
    return results.map(toPhoto);
  }

  async getPhoto(id: string): Promise<VisitPhoto | null> {
    const row = await this.db
      .prepare('SELECT * FROM inspection_visit_photos WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toPhoto(row);
  }

  async reservePhoto(photo: VisitPhoto, at: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `INSERT INTO inspection_visit_photos (id, visit_id, line_id, object_key, content_type,
           size_bytes, sha256, state, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'reserved', ?)
         ON CONFLICT DO NOTHING`,
      )
      .bind(
        photo.id,
        photo.visitId,
        photo.lineId,
        photo.objectKey,
        photo.contentType,
        photo.sizeBytes,
        photo.sha256,
        at,
      )
      .run();
    return changed(result);
  }

  /** On the visit, only when the statement before it changed a row. */
  private photoChange(
    sql: string,
    action: string,
    photo: VisitPhoto,
    actorId: string,
    at: string,
  ): Promise<D1Result[]> {
    return this.db.batch([
      this.db.prepare(sql).bind(photo.id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'inspection-visit', ?, ?, json_object('photoId', ?) WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, `inspection-visit.${action}`, photo.visitId, at, photo.id),
    ]);
  }

  async markPhotoStored(photo: VisitPhoto, actorId: string, at: string): Promise<void> {
    await this.photoChange(
      "UPDATE inspection_visit_photos SET state = 'stored' WHERE id = ? AND state = 'reserved'",
      'photo-added',
      photo,
      actorId,
      at,
    );
  }

  async removePhoto(photo: VisitPhoto, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.photoChange(
      'DELETE FROM inspection_visit_photos WHERE id = ?',
      'photo-removed',
      photo,
      actorId,
      at,
    );
    return changed(result);
  }
}
