import type {
  AfterSalesPhoto,
  AfterSalesPhotoView,
  AfterSalesRepairView,
  AfterSalesStore,
  AfterSalesSweep,
  AfterSalesView,
} from '../../application/after-sales';
import { AFTER_SALES_MAX, type AfterSalesFields } from '../../domain/after-sales';
import type { PhotoType } from '../../domain/photos';
import { D1Records, isDuplicate, type Row } from './d1-records';

const COLUMNS = {
  worksiteId: 'worksite_id',
  place: 'place',
  reportedOn: 'reported_on',
  reportedBy: 'reported_by',
  description: 'description',
  basis: 'basis',
  state: 'state',
  nextStep: 'next_step',
  nextBy: 'next_by',
  refusal: 'refusal',
  closedOn: 'closed_on',
  repeatOf: 'repeat_of',
  employerId: 'employer_id',
  supplier: 'supplier',
  supplierReference: 'supplier_reference',
  visitId: 'visit_id',
  workOrderId: 'work_order_id',
  snagId: 'snag_id',
} as const satisfies Record<keyof AfterSalesFields, string>;

interface PhotoRow {
  id: string;
  file_id: string;
  object_key: string;
  content_type: PhotoType;
  size_bytes: number;
  sha256: string;
  state: 'reserved' | 'stored';
  created_at: string;
  by_customer: number;
}
/** A photo by a customer who was erased since: their report went, and so must this (ADR 0193). */
const CUSTOMER_GONE = `by_customer = 1 AND NOT EXISTS (
  SELECT 1 FROM customer_defect_reports r WHERE r.file_id = after_sales_photos.file_id)`;
const swept = (rows: D1Result<Row> | undefined): AfterSalesSweep['photos'] =>
  (rows?.results ?? []).map((row) => ({
    id: String(row['id']),
    objectKey: String(row['object_key']),
  }));

/** Complaints after handover with their photos (BC64, ADR 0130). */
export class D1AfterSalesStore extends D1Records<AfterSalesFields> implements AfterSalesStore {
  constructor(db: D1Database, newId?: () => string) {
    super(db, { table: 'after_sales_files', type: 'after-sales-file', columns: COLUMNS }, newId);
  }

  async list(): Promise<AfterSalesView[]> {
    const [files, photos, repairs] = await this.db.batch<Row>([
      this.db.prepare(
        `SELECT f.*, s.label AS site_label, s.address AS site_address, s.state AS site_state,
           s.project_id, p.label AS project_label, e.display_name AS employer_name,
           COALESCE(c.provisional_on, a.provisional_on) AS provisional_on,
           COALESCE(c.final_on, a.final_on) AS final_on, a.guarantee_ends_on,
           k.display_name AS customer_name
         FROM after_sales_files f
         LEFT JOIN worksites s ON s.id = f.worksite_id
         LEFT JOIN projects p ON p.id = s.project_id
         LEFT JOIN project_acceptances a ON a.project_id = p.id
         LEFT JOIN public_contracts c ON c.project_id = p.id
         LEFT JOIN employers e ON e.id = f.employer_id
         LEFT JOIN customer_defect_reports d ON d.file_id = f.id
         LEFT JOIN customers k ON k.id = d.customer_id
         ORDER BY f.reported_on DESC, f.created_at DESC, f.id LIMIT ${String(AFTER_SALES_MAX)}`,
      ),
      this.db.prepare(
        `SELECT id, file_id, content_type, size_bytes, created_at, by_customer FROM after_sales_photos
         WHERE state = 'stored' ORDER BY created_at, id`,
      ),
      // The author's name is read from users on each request, so erasure's label shows at once.
      this.db.prepare(
        `SELECT r.id, r.file_id, r.done_on, r.outcome, r.note, u.display_name AS name
         FROM after_sales_repairs r JOIN users u ON u.id = r.recorded_by
         ORDER BY r.done_on DESC, r.created_at DESC, r.id`,
      ),
    ]);
    const byFile = new Map<string, AfterSalesPhotoView[]>();
    for (const row of (photos?.results ?? []) as unknown as PhotoRow[]) {
      const photo = {
        id: row.id,
        contentType: row.content_type,
        sizeBytes: row.size_bytes,
        receivedAt: row.created_at,
        byCustomer: row.by_customer === 1,
      };
      byFile.set(row.file_id, [...(byFile.get(row.file_id) ?? []), photo]);
    }
    const repairsOf = new Map<string, AfterSalesRepairView[]>();
    for (const row of repairs?.results ?? []) {
      const repair = {
        id: String(row['id']),
        doneOn: String(row['done_on']),
        outcome: row['outcome'] as AfterSalesRepairView['outcome'],
        note: String(row['note']),
        recordedByName: String(row['name']),
      };
      const fileId = String(row['file_id']);
      repairsOf.set(fileId, [...(repairsOf.get(fileId) ?? []), repair]);
    }
    const text = (row: Row, column: string): string | null => row[column] as string | null;
    return (files?.results ?? []).map((row) => {
      const file = this.read(row);
      return {
        ...file,
        customerName: text(row, 'customer_name'),
        siteLabel: text(row, 'site_label'),
        siteAddress: text(row, 'site_address'),
        siteArchived: row['site_state'] === 'archived',
        projectId: text(row, 'project_id'),
        projectLabel: text(row, 'project_label'),
        provisionalOn: text(row, 'provisional_on'),
        finalOn: text(row, 'final_on'),
        guaranteeEndsOn: text(row, 'guarantee_ends_on'),
        employerName: text(row, 'employer_name'),
        photos: byFile.get(file.id) ?? [],
        repairs: repairsOf.get(file.id) ?? [],
      };
    });
  }

  async unknown(fields: AfterSalesFields): Promise<string | null> {
    const row = await this.db
      .prepare(
        `SELECT CASE
           WHEN ?1 IS NOT NULL AND NOT EXISTS (SELECT 1 FROM worksites WHERE id = ?1)
             THEN 'worksiteId'
           -- A repeat points at the first file, never at another repeat.
           WHEN ?2 IS NOT NULL
             AND NOT EXISTS (SELECT 1 FROM after_sales_files WHERE id = ?2 AND repeat_of IS NULL)
             THEN 'repeatOf'
           WHEN ?3 IS NOT NULL AND NOT EXISTS (SELECT 1 FROM employers WHERE id = ?3)
             THEN 'employerId'
           WHEN ?4 IS NOT NULL
             AND NOT EXISTS (SELECT 1 FROM visits WHERE id = ?4 AND worksite_id = ?1) THEN 'visitId'
           WHEN ?5 IS NOT NULL
             AND NOT EXISTS (SELECT 1 FROM work_orders WHERE id = ?5 AND worksite_id = ?1)
             THEN 'workOrderId'
           WHEN ?6 IS NOT NULL
             AND NOT EXISTS (SELECT 1 FROM snags WHERE id = ?6 AND worksite_id = ?1) THEN 'snagId'
         END AS field`,
      )
      .bind(
        fields.worksiteId,
        fields.repeatOf,
        fields.employerId,
        fields.visitId,
        fields.workOrderId,
        fields.snagId,
      )
      .first<{ field: string | null }>();
    return row?.field ?? null;
  }

  override remove(id: string, actorId: string, at: string): Promise<boolean> {
    return super.remove(id, actorId, at, ['DELETE FROM after_sales_photos WHERE file_id = ?']);
  }

  async objectKeys(fileId: string): Promise<string[]> {
    const rows = await this.db
      .prepare('SELECT object_key FROM after_sales_photos WHERE file_id = ?')
      .bind(fileId)
      .all<{ object_key: string }>();
    return rows.results.map((row) => row.object_key);
  }

  async getPhoto(id: string): Promise<AfterSalesPhoto | null> {
    const row = await this.db
      .prepare('SELECT * FROM after_sales_photos WHERE id = ?')
      .bind(id)
      .first<PhotoRow>();
    return row === null
      ? null
      : {
          id: row.id,
          fileId: row.file_id,
          objectKey: row.object_key,
          contentType: row.content_type,
          sizeBytes: row.size_bytes,
          sha256: row.sha256,
          state: row.state,
          createdAt: row.created_at,
          byCustomer: row.by_customer === 1,
        };
  }

  async countPhotos(fileId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM after_sales_photos WHERE file_id = ?')
      .bind(fileId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async reservePhoto(photo: AfterSalesPhoto): Promise<'reserved' | 'duplicate'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO after_sales_photos (id, file_id, object_key, content_type, size_bytes,
             sha256, state, created_at, by_customer) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          photo.id,
          photo.fileId,
          photo.objectKey,
          photo.contentType,
          photo.sizeBytes,
          photo.sha256,
          photo.state,
          photo.createdAt,
          photo.byCustomer ? 1 : 0,
        )
        .run();
      return 'reserved';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  /** On the file, only when the statement before it changed a row. */
  private photoAudit(
    action: string,
    photoId: string,
    fileId: string,
    actorId: string | null,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'after-sales-file', ?, ?, json_object('photoId', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, `after-sales-file.${action}`, fileId, at, photoId);
  }

  private async photoChange(
    sql: string,
    action: string,
    id: string,
    actorId: string | null,
    at: string,
  ): Promise<boolean> {
    const photo = await this.getPhoto(id);
    if (photo === null) return false;
    const [result] = await this.db.batch([
      this.db.prepare(sql).bind(id),
      this.photoAudit(action, id, photo.fileId, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async markPhotoStored(id: string, actorId: string | null, at: string): Promise<void> {
    await this.photoChange(
      "UPDATE after_sales_photos SET state = 'stored' WHERE id = ? AND state = 'reserved'",
      actorId === null ? 'photo-added-by-customer' : 'photo-added',
      id,
      actorId,
      at,
    );
  }

  removePhoto(id: string, actorId: string, at: string): Promise<boolean> {
    return this.photoChange(
      'DELETE FROM after_sales_photos WHERE id = ?',
      'photo-removed',
      id,
      actorId,
      at,
    );
  }

  async sweep(
    reservedBefore: string,
    beforeDay: string,
    visitsBefore: string,
    files: number,
  ): Promise<AfterSalesSweep> {
    const old = `SELECT id FROM after_sales_files WHERE closed_on < ?1 ORDER BY closed_on, id LIMIT ?2`;
    const visits = `SELECT v.id FROM inspection_visits v JOIN worksites s ON s.id = v.worksite_id
      WHERE v.closed_on < ?1 OR (s.state = 'archived' AND s.updated_at < ?1)
      ORDER BY v.created_at, v.id LIMIT ?2`;
    const [reserved, found, photos, oldVisits, visitPhotos] = await this.db.batch<Row>([
      this.db
        .prepare(
          `SELECT id, object_key FROM after_sales_photos
           WHERE (state = 'reserved' AND created_at < ?) OR (${CUSTOMER_GONE})
           ORDER BY created_at LIMIT 100`,
        )
        .bind(reservedBefore),
      this.db.prepare(old).bind(beforeDay, files),
      this.db
        .prepare(`SELECT id, object_key FROM after_sales_photos WHERE file_id IN (${old})`)
        .bind(beforeDay, files),
      this.db.prepare(visits).bind(visitsBefore, files),
      this.db
        .prepare(
          `SELECT id, object_key FROM inspection_visit_photos WHERE visit_id IN (${visits})
             OR (state = 'reserved' AND created_at < ?3)`,
        )
        .bind(visitsBefore, files, reservedBefore),
    ]);
    return {
      reservations: swept(reserved),
      files: (found?.results ?? []).map((row) => String(row['id'])),
      photos: swept(photos),
      visits: (oldVisits?.results ?? []).map((row) => String(row['id'])),
      visitPhotos: swept(visitPhotos),
    };
  }

  async deleteSwept(found: AfterSalesSweep): Promise<void> {
    const listed = 'SELECT value FROM json_each(?1)';
    const deleteFor = (ids: readonly string[], sql: string): D1PreparedStatement =>
      this.db.prepare(`${sql} IN (${listed})`).bind(JSON.stringify(ids));
    const { files, visits } = found;
    const idsOf = (photos: AfterSalesSweep['photos']): string[] => photos.map(({ id }) => id);
    await this.db.batch([
      deleteFor(
        idsOf(found.reservations),
        `DELETE FROM after_sales_photos WHERE (state = 'reserved' OR (${CUSTOMER_GONE})) AND id`,
      ),
      deleteFor(
        files,
        "DELETE FROM audit_events WHERE resource_type = 'after-sales-file' AND resource_id",
      ),
      deleteFor(files, 'DELETE FROM after_sales_photos WHERE file_id'),
      deleteFor(files, 'DELETE FROM after_sales_files WHERE id'),
      deleteFor(
        visits,
        "DELETE FROM audit_events WHERE resource_type = 'inspection-visit' AND resource_id",
      ),
      deleteFor(idsOf(found.visitPhotos), 'DELETE FROM inspection_visit_photos WHERE id'),
      deleteFor(visits, 'DELETE FROM inspection_visit_photos WHERE visit_id'),
      deleteFor(visits, 'DELETE FROM inspection_visits WHERE id'),
    ]);
  }
}
