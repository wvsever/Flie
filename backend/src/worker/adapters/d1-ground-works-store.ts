import type {
  FindingPhoto,
  FindingSubject,
  GroundFinding,
  GroundFindingChange,
  GroundWorks,
  GroundWorksStore,
  GroundWorksWrite,
  NewGroundFinding,
  PipelineWorks,
} from '../../application/ground-works-ports';
import type { Installation, Situation } from '../../domain/ground-works';
import type { PhotoType } from '../../domain/photos';

/*
 * Ground works and utility plans (BC27, ADR 0066). Every audit event is written under the work
 * order (resource type 'work-order'), so it goes with the order under work-order retention.
 * Names are read from users, never copied, so erasure holds.
 */

interface RecordRow {
  work_order_id: string;
  flagged: number;
  klip_reference: string | null;
  requested_on: string | null;
  plans_received_on: string | null;
  near_pipeline: number;
  operators_notified_on: string | null;
  operators_answered_on: string | null;
  start_confirmed_on: string | null;
  findings_signed_on: string | null;
  near_gas: number;
  version: number;
  updated_by_name: string;
  updated_at: string;
}

const toRecord = (r: RecordRow): GroundWorks => ({
  workOrderId: r.work_order_id,
  flagged: r.flagged === 1,
  klipReference: r.klip_reference,
  requestedOn: r.requested_on,
  plansReceivedOn: r.plans_received_on,
  nearPipeline: r.near_pipeline === 1,
  operatorsNotifiedOn: r.operators_notified_on,
  operatorsAnsweredOn: r.operators_answered_on,
  startConfirmedOn: r.start_confirmed_on,
  findingsSignedOn: r.findings_signed_on,
  nearGas: r.near_gas === 1,
  version: r.version,
  updatedByName: r.updated_by_name,
  updatedAt: r.updated_at,
});

interface FindingRow {
  id: string;
  work_order_id: string;
  worksite_id: string;
  subject: FindingSubject;
  installation: Installation;
  situation: Situation;
  offset_cm: number | null;
  damaged: number;
  note: string | null;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
  told_whom: string | null;
  told_at: string | null;
  told_by_name: string | null;
  version: number;
  photos: string;
}

/** One row per finding with its stored photos as JSON, so a list costs one query. */
const SELECT_FINDING = `SELECT f.*, u.display_name AS recorded_by_name,
  (SELECT t.display_name FROM ground_finding_changes c JOIN users t ON t.id = c.actor_user_id
     WHERE c.finding_id = f.id AND c.action = 'report' ORDER BY c.version_after DESC LIMIT 1) AS told_by_name,
  (SELECT json_group_array(json_object('id', p.id, 'createdAt', p.created_at))
     FROM (SELECT id, created_at FROM ground_finding_photos WHERE finding_id = f.id AND state = 'stored'
           ORDER BY created_at, id) p) AS photos
  FROM ground_findings f
  JOIN users u ON u.id = f.recorded_by`;

const toFinding = (r: FindingRow): GroundFinding => ({
  id: r.id,
  workOrderId: r.work_order_id,
  worksiteId: r.worksite_id,
  subject: r.subject,
  installation: r.installation,
  situation: r.situation,
  offsetCm: r.offset_cm,
  damaged: r.damaged === 1,
  note: r.note,
  recordedBy: r.recorded_by,
  recordedByName: r.recorded_by_name,
  recordedAt: r.recorded_at,
  toldWhom: r.told_whom,
  toldAt: r.told_at,
  toldByName: r.told_by_name,
  version: r.version,
  photos: JSON.parse(r.photos) as { id: string; createdAt: string }[],
});

interface PhotoRow {
  id: string;
  finding_id: string;
  uploader_user_id: string;
  object_key: string;
  content_type: PhotoType;
  size_bytes: number;
  sha256: string;
  state: FindingPhoto['state'];
  created_at: string;
}

const toPhoto = (r: PhotoRow): FindingPhoto => ({
  id: r.id,
  findingId: r.finding_id,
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

export class D1GroundWorksStore implements GroundWorksStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(workOrderId: string): Promise<GroundWorks | null> {
    const row = await this.db
      .prepare(
        `SELECT g.*, u.display_name AS updated_by_name FROM work_order_ground_works g
         JOIN users u ON u.id = g.updated_by WHERE g.work_order_id = ?`,
      )
      .bind(workOrderId)
      .first<RecordRow>();
    return row === null ? null : toRecord(row);
  }

  async save(record: GroundWorksWrite, expectedVersion: number): Promise<'saved' | 'stale'> {
    const values = [
      record.flagged ? 1 : 0,
      record.klipReference,
      record.requestedOn,
      record.plansReceivedOn,
      record.nearPipeline ? 1 : 0,
      record.operatorsNotifiedOn,
      record.operatorsAnsweredOn,
      record.startConfirmedOn,
      record.findingsSignedOn,
      record.nearGas ? 1 : 0,
      record.version,
      record.updatedBy,
      record.updatedAt,
    ];
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO work_order_ground_works (work_order_id, flagged, klip_reference, requested_on,
                 plans_received_on, near_pipeline, operators_notified_on, operators_answered_on,
                 start_confirmed_on, findings_signed_on, near_gas, version, updated_by, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (work_order_id) DO NOTHING`,
            )
            .bind(record.workOrderId, ...values)
        : this.db
            .prepare(
              `UPDATE work_order_ground_works SET flagged = ?, klip_reference = ?, requested_on = ?,
                 plans_received_on = ?, near_pipeline = ?, operators_notified_on = ?,
                 operators_answered_on = ?, start_confirmed_on = ?, findings_signed_on = ?,
                 near_gas = ?, version = ?, updated_by = ?, updated_at = ?
               WHERE work_order_id = ? AND version = ?`,
            )
            .bind(...values, record.workOrderId, expectedVersion);
    const [result] = await this.db.batch([
      write,
      // Which fields were set, never their values: the reference stays in the record only.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'ground-works.save', 'work-order', ?, ?,
             json_object('version', ?, 'flagged', ?, 'reference', ?, 'requested', ?, 'plansReceived', ?,
               'nearPipeline', ?, 'operatorsNotified', ?, 'operatorsAnswered', ?, 'startConfirmed', ?,
               'findingsSigned', ?, 'nearGas', ?)
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          record.updatedBy,
          record.workOrderId,
          record.updatedAt,
          record.version,
          record.flagged ? 1 : 0,
          record.klipReference === null ? 0 : 1,
          record.requestedOn === null ? 0 : 1,
          record.plansReceivedOn === null ? 0 : 1,
          record.nearPipeline ? 1 : 0,
          record.operatorsNotifiedOn === null ? 0 : 1,
          record.operatorsAnsweredOn === null ? 0 : 1,
          record.startConfirmedOn === null ? 0 : 1,
          record.findingsSignedOn === null ? 0 : 1,
          record.nearGas ? 1 : 0,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'saved' : 'stale';
  }

  async pipelineWorks(from: string, to: string): Promise<PipelineWorks[]> {
    const rows = await this.db
      .prepare(
        `SELECT o.id, o.title, o.worksite_id, s.label, s.country, o.planned_on,
           g.operators_answered_on IS NOT NULL AS answered,
           g.start_confirmed_on IS NOT NULL AS confirmed,
           g.findings_signed_on IS NOT NULL AS signed
         FROM work_order_ground_works g
         JOIN work_orders o ON o.id = g.work_order_id
         JOIN worksites s ON s.id = o.worksite_id
         WHERE g.flagged = 1 AND g.near_pipeline = 1 AND o.state <> 'accepted'
           AND o.planned_on BETWEEN ? AND ?
         ORDER BY o.planned_on, o.created_at, o.id LIMIT 500`,
      )
      .bind(from, to)
      .all<{
        id: string;
        title: string;
        worksite_id: string;
        label: string;
        country: string;
        planned_on: string;
        answered: number;
        confirmed: number;
        signed: number;
      }>();
    return rows.results.map((r) => ({
      workOrderId: r.id,
      title: r.title,
      worksiteId: r.worksite_id,
      worksiteLabel: r.label,
      country: r.country,
      plannedOn: r.planned_on,
      answered: r.answered === 1,
      startConfirmed: r.confirmed === 1,
      findingsSigned: r.signed === 1,
    }));
  }

  async getFinding(id: string): Promise<GroundFinding | null> {
    const row = await this.db
      .prepare(`${SELECT_FINDING} WHERE f.id = ?`)
      .bind(id)
      .first<FindingRow>();
    return row === null ? null : toFinding(row);
  }

  async listFindings(workOrderId: string, subject: FindingSubject): Promise<GroundFinding[]> {
    const rows = await this.db
      .prepare(
        `${SELECT_FINDING} WHERE f.work_order_id = ? AND f.subject = ? ORDER BY f.recorded_at, f.id LIMIT 50`,
      )
      .bind(workOrderId, subject)
      .all<FindingRow>();
    return rows.results.map(toFinding);
  }

  async countFindings(workOrderId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM ground_findings WHERE work_order_id = ?')
      .bind(workOrderId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async getChange(id: string): Promise<GroundFindingChange | null> {
    const row = await this.db
      .prepare('SELECT * FROM ground_finding_changes WHERE id = ?')
      .bind(id)
      .first<{
        id: string;
        finding_id: string;
        action: GroundFindingChange['action'];
        actor_user_id: string;
        told_whom: string | null;
        told_at: string | null;
        version_after: number;
        occurred_at: string;
      }>();
    return row === null
      ? null
      : {
          id: row.id,
          findingId: row.finding_id,
          action: row.action,
          actorUserId: row.actor_user_id,
          toldWhom: row.told_whom,
          toldAt: row.told_at,
          versionAfter: row.version_after,
          occurredAt: row.occurred_at,
        };
  }

  /** The history row and its audit event; with `onlyIfChanged`, only when the update applied. */
  private changeStatements(
    change: GroundFindingChange,
    onlyIfChanged: boolean,
  ): D1PreparedStatement[] {
    const guard = onlyIfChanged ? ' WHERE changes() = 1' : '';
    return [
      this.db
        .prepare(
          `INSERT INTO ground_finding_changes (id, finding_id, action, actor_user_id, told_whom, told_at, version_after, occurred_at)
           SELECT ?, ?, ?, ?, ?, ?, ?, ?${guard}`,
        )
        .bind(
          change.id,
          change.findingId,
          change.action,
          change.actorUserId,
          change.toldWhom,
          change.toldAt,
          change.versionAfter,
          change.occurredAt,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'work-order', f.work_order_id, ?, json_object('finding', f.id, 'version', ?)
           FROM ground_findings f
           WHERE f.id = ? AND EXISTS (SELECT 1 FROM ground_finding_changes WHERE id = ? AND finding_id = ?)`,
        )
        .bind(
          this.newId(),
          change.actorUserId,
          `ground-finding.${change.action}`,
          change.occurredAt,
          change.versionAfter,
          change.findingId,
          change.id,
          change.findingId,
        ),
    ];
  }

  async createFinding(
    f: NewGroundFinding,
    change: GroundFindingChange,
  ): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ground_findings (id, work_order_id, worksite_id, subject, installation, situation, offset_cm,
               damaged, note, recorded_by, recorded_at, version, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
          )
          .bind(
            f.id,
            f.workOrderId,
            f.worksiteId,
            f.subject,
            f.installation,
            f.situation,
            f.offsetCm,
            f.damaged ? 1 : 0,
            f.note,
            f.recordedBy,
            f.recordedAt,
            f.recordedAt,
          ),
        ...this.changeStatements(change, false),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async report(
    change: GroundFindingChange,
    expectedVersion: number,
  ): Promise<'updated' | 'stale' | 'duplicate-id'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE ground_findings SET told_whom = ?, told_at = ?, version = ?, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(
            change.toldWhom,
            change.toldAt,
            change.versionAfter,
            change.occurredAt,
            change.findingId,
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

  async getPhoto(id: string): Promise<FindingPhoto | null> {
    const row = await this.db
      .prepare('SELECT * FROM ground_finding_photos WHERE id = ?')
      .bind(id)
      .first<PhotoRow>();
    return row === null ? null : toPhoto(row);
  }

  async countPhotos(findingId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM ground_finding_photos WHERE finding_id = ?')
      .bind(findingId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async reservePhoto(p: FindingPhoto): Promise<'reserved' | 'duplicate-id'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO ground_finding_photos (id, finding_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'reserved', ?, NULL)`,
        )
        .bind(
          p.id,
          p.findingId,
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
          "UPDATE ground_finding_photos SET state = 'stored', stored_at = ? WHERE id = ? AND state = 'reserved'",
        )
        .bind(at, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'ground-finding.photo', 'work-order', f.work_order_id, ?,
             json_object('finding', f.id, 'photo', p.id)
           FROM ground_finding_photos p JOIN ground_findings f ON f.id = p.finding_id
           WHERE p.id = ? AND changes() = 1`,
        )
        .bind(this.newId(), actorUserId, at, id),
    ]);
  }

  async staleReservations(before: string, limit: number): Promise<FindingPhoto[]> {
    const rows = await this.db
      .prepare(
        "SELECT * FROM ground_finding_photos WHERE state = 'reserved' AND created_at < ? ORDER BY created_at LIMIT ?",
      )
      .bind(before, limit)
      .all<PhotoRow>();
    return rows.results.map(toPhoto);
  }

  async deleteReservation(id: string): Promise<void> {
    await this.db
      .prepare("DELETE FROM ground_finding_photos WHERE id = ? AND state = 'reserved'")
      .bind(id)
      .run();
  }

  async expiredPhotos(before: string, limit: number): Promise<FindingPhoto[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.* FROM ground_finding_photos p
         JOIN ground_findings f ON f.id = p.finding_id
         JOIN work_orders o ON o.id = f.work_order_id
         WHERE p.state = 'stored' AND p.stored_at < ?1 AND o.state = 'accepted' AND o.updated_at < ?1
         ORDER BY p.stored_at LIMIT ?2`,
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
             SELECT ?, NULL, 'ground-finding.photo-expired', 'work-order', f.work_order_id, ?,
               json_object('finding', f.id, 'photo', p.id)
             FROM ground_finding_photos p JOIN ground_findings f ON f.id = p.finding_id
             WHERE p.id = ? AND p.state = 'stored'`,
          )
          .bind(this.newId(), at, id),
        this.db
          .prepare("DELETE FROM ground_finding_photos WHERE id = ? AND state = 'stored'")
          .bind(id),
      ]),
    );
  }
}
