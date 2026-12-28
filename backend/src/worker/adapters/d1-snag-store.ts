import type {
  NewSnag,
  OpenSnag,
  Snag,
  SnagChange,
  SnagParty,
  SnagPhoto,
  SnagStore,
} from '../../application/snag-ports';
import type { LocalDate } from '../../domain/dates';
import type { PhotoType } from '../../domain/photos';
import type { SnagState } from '../../domain/snags';

interface Row {
  id: string;
  worksite_id: string;
  site_label: string;
  project_id: string | null;
  work_order_id: string | null;
  work_order_title: string | null;
  location: string;
  description: string;
  responsible_employer_id: string | null;
  responsible_name: string | null;
  fix_by: string | null;
  state: SnagState;
  version: number;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
  state_since: string | null;
  updated_at: string;
  photos: string;
}

/*
 * One row per snag with its stored photos as JSON, so a list costs one query whatever its length.
 * Names are read from users, employers and work orders, never copied, so erasure holds.
 */
const SELECT = `SELECT n.*, s.label AS site_label, s.project_id, o.title AS work_order_title,
  e.display_name AS responsible_name, u.display_name AS recorded_by_name,
  (SELECT max(c.occurred_at) FROM snag_changes c WHERE c.snag_id = n.id AND c.action <> 'assign') AS state_since,
  (SELECT json_group_array(json_object('id', p.id, 'createdAt', p.created_at))
     FROM (SELECT id, created_at FROM snag_photos WHERE snag_id = n.id AND state = 'stored'
           ORDER BY created_at, id) p) AS photos
  FROM snags n
  JOIN worksites s ON s.id = n.worksite_id
  JOIN users u ON u.id = n.recorded_by
  LEFT JOIN employers e ON e.id = n.responsible_employer_id
  LEFT JOIN work_orders o ON o.id = n.work_order_id`;

const toSnag = (r: Row): Snag => ({
  id: r.id,
  worksiteId: r.worksite_id,
  siteLabel: r.site_label,
  projectId: r.project_id,
  workOrderId: r.work_order_id,
  workOrderTitle: r.work_order_title,
  location: r.location,
  description: r.description,
  responsibleEmployerId: r.responsible_employer_id,
  responsibleName: r.responsible_name,
  fixBy: r.fix_by,
  state: r.state,
  version: r.version,
  recordedBy: r.recorded_by,
  recordedByName: r.recorded_by_name,
  recordedAt: r.recorded_at,
  stateSince: r.state_since ?? r.recorded_at,
  updatedAt: r.updated_at,
  photos: JSON.parse(r.photos) as { id: string; createdAt: string }[],
});

interface PhotoRow {
  id: string;
  snag_id: string;
  uploader_user_id: string;
  object_key: string;
  content_type: PhotoType;
  size_bytes: number;
  sha256: string;
  state: SnagPhoto['state'];
  created_at: string;
}

const toPhoto = (r: PhotoRow): SnagPhoto => ({
  id: r.id,
  snagId: r.snag_id,
  uploaderUserId: r.uploader_user_id,
  objectKey: r.object_key,
  contentType: r.content_type,
  sizeBytes: r.size_bytes,
  sha256: r.sha256,
  state: r.state,
  createdAt: r.created_at,
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1SnagStore implements SnagStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<Snag | null> {
    const row = await this.db.prepare(`${SELECT} WHERE n.id = ?`).bind(id).first<Row>();
    return row === null ? null : toSnag(row);
  }

  async listForSite(worksiteId: string): Promise<Snag[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE n.worksite_id = ? ORDER BY n.recorded_at, n.id LIMIT 500`)
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map(toSnag);
  }

  async listForProject(projectId: string): Promise<Snag[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE s.project_id = ?
         ORDER BY s.label COLLATE NOCASE, s.id, n.recorded_at, n.id LIMIT 1000`,
      )
      .bind(projectId)
      .all<Row>();
    return rows.results.map(toSnag);
  }

  async listUnaccepted(worksiteIds: readonly string[] | null, limit: number): Promise<OpenSnag[]> {
    const rows = await this.db
      .prepare(
        `SELECT n.id, n.worksite_id AS worksiteId, s.label AS siteLabel, n.location, n.description,
           n.responsible_employer_id AS responsibleEmployerId, e.display_name AS responsibleName,
           n.fix_by AS fixBy, n.state
         FROM snags n
         JOIN worksites s ON s.id = n.worksite_id AND s.state = 'active'
         LEFT JOIN employers e ON e.id = n.responsible_employer_id
         WHERE n.state IN ('open', 'fixed')
           AND (?1 IS NULL OR n.worksite_id IN (SELECT value FROM json_each(?1)))
         ORDER BY s.label COLLATE NOCASE, s.id, n.fix_by IS NULL, n.fix_by, n.recorded_at, n.id
         LIMIT ?2`,
      )
      .bind(worksiteIds === null ? null : JSON.stringify(worksiteIds), limit)
      .all<OpenSnag>();
    return rows.results;
  }

  async countForSite(worksiteId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM snags WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async countOpenForSites(
    worksiteIds: readonly string[],
  ): Promise<{ worksiteId: string; count: number }[]> {
    if (worksiteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT worksite_id AS worksiteId, count(*) AS count FROM snags
         WHERE state = 'open' AND worksite_id IN (SELECT value FROM json_each(?))
         GROUP BY worksite_id ORDER BY worksite_id`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<{ worksiteId: string; count: number }>();
    return rows.results;
  }

  async parties(): Promise<SnagParty[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, display_name, own_company FROM employers WHERE state = 'active'
         ORDER BY own_company DESC, display_name COLLATE NOCASE, id LIMIT 200`,
      )
      .all<{ id: string; display_name: string; own_company: number }>();
    return rows.results.map((r) => ({
      id: r.id,
      displayName: r.display_name,
      ownCompany: r.own_company === 1,
    }));
  }

  async workOrderSite(workOrderId: string): Promise<string | null> {
    const row = await this.db
      .prepare('SELECT worksite_id FROM work_orders WHERE id = ?')
      .bind(workOrderId)
      .first<{ worksite_id: string }>();
    return row?.worksite_id ?? null;
  }

  async openWorkOrders(worksiteId: string): Promise<{ id: string; title: string }[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, title FROM work_orders WHERE worksite_id = ? AND state <> 'accepted'
         ORDER BY planned_on DESC, id LIMIT 100`,
      )
      .bind(worksiteId)
      .all<{ id: string; title: string }>();
    return rows.results;
  }

  async getChange(id: string): Promise<SnagChange | null> {
    const row = await this.db.prepare('SELECT * FROM snag_changes WHERE id = ?').bind(id).first<{
      id: string;
      snag_id: string;
      action: SnagChange['action'];
      actor_user_id: string;
      state_after: SnagState;
      responsible_employer_id: string | null;
      version_after: number;
      occurred_at: string;
    }>();
    return row === null
      ? null
      : {
          id: row.id,
          snagId: row.snag_id,
          action: row.action,
          actorUserId: row.actor_user_id,
          stateAfter: row.state_after,
          responsibleEmployerId: row.responsible_employer_id,
          versionAfter: row.version_after,
          occurredAt: row.occurred_at,
        };
  }

  /** The history row and its audit event; with `onlyIfChanged`, only when the update applied. */
  private changeStatements(change: SnagChange, onlyIfChanged: boolean): D1PreparedStatement[] {
    const guard = onlyIfChanged ? ' WHERE changes() = 1' : '';
    return [
      this.db
        .prepare(
          `INSERT INTO snag_changes (id, snag_id, action, actor_user_id, state_after, responsible_employer_id, version_after, occurred_at)
           SELECT ?, ?, ?, ?, ?, ?, ?, ?${guard}`,
        )
        .bind(
          change.id,
          change.snagId,
          change.action,
          change.actorUserId,
          change.stateAfter,
          change.responsibleEmployerId,
          change.versionAfter,
          change.occurredAt,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'snag', ?, ?, json_object('version', ?, 'state', ?)
           WHERE EXISTS (SELECT 1 FROM snag_changes WHERE id = ? AND snag_id = ?)`,
        )
        .bind(
          this.newId(),
          change.actorUserId,
          `snag.${change.action}`,
          change.snagId,
          change.occurredAt,
          change.versionAfter,
          change.stateAfter,
          change.id,
          change.snagId,
        ),
    ];
  }

  async create(snag: NewSnag, change: SnagChange): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO snags (id, worksite_id, work_order_id, location, description, responsible_employer_id,
               fix_by, state, version, recorded_by, recorded_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'open', 1, ?, ?, ?)`,
          )
          .bind(
            snag.id,
            snag.worksiteId,
            snag.workOrderId,
            snag.location,
            snag.description,
            snag.responsibleEmployerId,
            snag.fixBy,
            snag.recordedBy,
            snag.recordedAt,
            snag.recordedAt,
          ),
        ...this.changeStatements(change, false),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async update(
    change: SnagChange,
    expectedVersion: number,
    fixBy: LocalDate | null,
  ): Promise<'updated' | 'stale' | 'duplicate-id'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE snags SET state = ?, responsible_employer_id = ?, fix_by = ?, version = ?, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(
            change.stateAfter,
            change.responsibleEmployerId,
            fixBy,
            change.versionAfter,
            change.occurredAt,
            change.snagId,
            expectedVersion,
          ),
        ...this.changeStatements(change, true),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      // A reused mutation id fails the history insert, which rolls the whole batch back.
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async getPhoto(id: string): Promise<SnagPhoto | null> {
    const row = await this.db
      .prepare('SELECT * FROM snag_photos WHERE id = ?')
      .bind(id)
      .first<PhotoRow>();
    return row === null ? null : toPhoto(row);
  }

  async countPhotos(snagId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM snag_photos WHERE snag_id = ?')
      .bind(snagId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async reservePhoto(p: SnagPhoto): Promise<'reserved' | 'duplicate-id'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO snag_photos (id, snag_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'reserved', ?, NULL)`,
        )
        .bind(
          p.id,
          p.snagId,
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
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async markPhotoStored(id: string, actorUserId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          "UPDATE snag_photos SET state = 'stored', stored_at = ? WHERE id = ? AND state = 'reserved'",
        )
        .bind(at, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'snag.photo', 'snag', snag_id, ?, json_object('photo', id)
           FROM snag_photos WHERE id = ? AND changes() = 1`,
        )
        .bind(this.newId(), actorUserId, at, id),
    ]);
  }

  async staleReservations(before: string, limit: number): Promise<SnagPhoto[]> {
    const rows = await this.db
      .prepare(
        "SELECT * FROM snag_photos WHERE state = 'reserved' AND created_at < ? ORDER BY created_at LIMIT ?",
      )
      .bind(before, limit)
      .all<PhotoRow>();
    return rows.results.map(toPhoto);
  }

  async deleteReservation(id: string): Promise<void> {
    await this.db
      .prepare("DELETE FROM snag_photos WHERE id = ? AND state = 'reserved'")
      .bind(id)
      .run();
  }

  async expiredPhotos(before: string, limit: number): Promise<SnagPhoto[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.* FROM snag_photos p JOIN snags n ON n.id = p.snag_id
         WHERE p.state = 'stored' AND p.stored_at < ? AND n.state = 'accepted'
         ORDER BY p.stored_at LIMIT ?`,
      )
      .bind(before, limit)
      .all<PhotoRow>();
    return rows.results.map(toPhoto);
  }

  async deleteExpiredPhotos(ids: readonly string[], at: string): Promise<void> {
    if (ids.length === 0) return;
    await this.db.batch(
      ids.flatMap((id) => [
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, NULL, 'snag.photo-expired', 'snag', snag_id, ?, json_object('photo', id)
             FROM snag_photos WHERE id = ? AND state = 'stored'`,
          )
          .bind(this.newId(), at, id),
        this.db.prepare("DELETE FROM snag_photos WHERE id = ? AND state = 'stored'").bind(id),
      ]),
    );
  }
}
