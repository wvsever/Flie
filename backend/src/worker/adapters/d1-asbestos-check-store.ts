import type {
  AsbestosCheckStore,
  AsbestosOutcome,
  AsbestosRecord,
  AsbestosRemoval,
  PlannedRemoval,
  Stamp,
} from '../../application/asbestos-check-ports';
import type {
  AsbestosAnswer,
  AsbestosAnswerFields,
  AsbestosOutcomeFields,
  AsbestosRemovalFields,
  AsbestosResult,
} from '../../domain/asbestos-check';

/*
 * The asbestos check (BC48, ADR 0096). Every audit event is written under the work order, so it
 * goes with the order under work-order retention, and says which fields were set, never the
 * references. Names are read from users, never copied, so erasure holds.
 */

interface RecordRow {
  work_order_id: string;
  answer: AsbestosAnswer | null;
  answered_on: string | null;
  reference: string | null;
  version: number;
  updated_by_name: string;
  updated_at: string;
}

interface OutcomeRow {
  finding_id: string;
  result: AsbestosResult | null;
  result_on: string | null;
  result_reference: string | null;
  restart_on: string | null;
  restart_by: string | null;
  version: number;
  updated_by_name: string;
  updated_at: string;
}

export class D1AsbestosCheckStore implements AsbestosCheckStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(workOrderId: string): Promise<AsbestosRecord | null> {
    const r = await this.db
      .prepare(
        `SELECT a.*, u.display_name AS updated_by_name FROM work_order_asbestos a
         JOIN users u ON u.id = a.updated_by WHERE a.work_order_id = ?`,
      )
      .bind(workOrderId)
      .first<RecordRow>();
    return r === null
      ? null
      : {
          workOrderId: r.work_order_id,
          answer: r.answer,
          answeredOn: r.answered_on,
          reference: r.reference,
          version: r.version,
          updatedByName: r.updated_by_name,
          updatedAt: r.updated_at,
        };
  }

  async save(
    workOrderId: string,
    fields: AsbestosAnswerFields,
    stamp: Stamp,
  ): Promise<'saved' | 'stale'> {
    const values = [
      fields.answer,
      fields.answeredOn,
      fields.reference,
      stamp.version,
      stamp.actorUserId,
      stamp.at,
    ];
    const [result] = await this.db.batch([
      stamp.version === 1
        ? this.db
            .prepare(
              `INSERT INTO work_order_asbestos (work_order_id, answer, answered_on, reference, version,
                 updated_by, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (work_order_id) DO NOTHING`,
            )
            .bind(workOrderId, ...values)
        : this.db
            .prepare(
              `UPDATE work_order_asbestos SET answer = ?, answered_on = ?, reference = ?, version = ?,
                 updated_by = ?, updated_at = ?
               WHERE work_order_id = ? AND version = ?`,
            )
            .bind(...values, workOrderId, stamp.version - 1),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'asbestos-check.save', 'work-order', ?, ?,
             json_object('version', ?, 'answer', ?, 'reference', ?)
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          stamp.actorUserId,
          workOrderId,
          stamp.at,
          stamp.version,
          fields.answer,
          fields.reference === null ? 0 : 1,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'saved' : 'stale';
  }

  async listOutcomes(workOrderId: string): Promise<AsbestosOutcome[]> {
    const rows = await this.db
      .prepare(
        `SELECT o.*, u.display_name AS updated_by_name FROM asbestos_finding_outcomes o
         JOIN ground_findings f ON f.id = o.finding_id
         JOIN users u ON u.id = o.updated_by WHERE f.work_order_id = ? LIMIT 50`,
      )
      .bind(workOrderId)
      .all<OutcomeRow>();
    return rows.results.map((r) => ({
      findingId: r.finding_id,
      result: r.result,
      resultOn: r.result_on,
      resultReference: r.result_reference,
      restartOn: r.restart_on,
      restartBy: r.restart_by,
      version: r.version,
      updatedByName: r.updated_by_name,
      updatedAt: r.updated_at,
    }));
  }

  async saveOutcome(
    findingId: string,
    fields: AsbestosOutcomeFields,
    stamp: Stamp,
  ): Promise<'saved' | 'stale'> {
    const values = [
      fields.result,
      fields.resultOn,
      fields.resultReference,
      fields.restartOn,
      fields.restartBy,
      stamp.version,
      stamp.actorUserId,
      stamp.at,
    ];
    const [result] = await this.db.batch([
      stamp.version === 1
        ? this.db
            .prepare(
              `INSERT INTO asbestos_finding_outcomes (finding_id, result, result_on, result_reference,
                 restart_on, restart_by, version, updated_by, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (finding_id) DO NOTHING`,
            )
            .bind(findingId, ...values)
        : this.db
            .prepare(
              `UPDATE asbestos_finding_outcomes SET result = ?, result_on = ?, result_reference = ?,
                 restart_on = ?, restart_by = ?, version = ?, updated_by = ?, updated_at = ?
               WHERE finding_id = ? AND version = ?`,
            )
            .bind(...values, findingId, stamp.version - 1),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'asbestos-find.outcome', 'work-order', f.work_order_id, ?,
             json_object('finding', f.id, 'version', ?, 'result', ?, 'restart', ?)
           FROM ground_findings f WHERE f.id = ? AND changes() = 1`,
        )
        .bind(
          this.newId(),
          stamp.actorUserId,
          stamp.at,
          stamp.version,
          fields.result,
          fields.restartOn === null ? 0 : 1,
          findingId,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'saved' : 'stale';
  }

  async getRemoval(workOrderId: string): Promise<AsbestosRemoval | null> {
    return this.db
      .prepare(
        `SELECT r.method, r.notice_sent_on AS noticeSentOn, r.notice_start_on AS noticeStartOn,
           r.notice_reference AS noticeReference, r.agreed_on AS agreedOn, r.version,
           u.display_name AS updatedByName, r.updated_at AS updatedAt
         FROM work_order_asbestos_removals r JOIN users u ON u.id = r.updated_by
         WHERE r.work_order_id = ?`,
      )
      .bind(workOrderId)
      .first<AsbestosRemoval>();
  }

  async saveRemoval(
    workOrderId: string,
    fields: AsbestosRemovalFields,
    stamp: Stamp,
  ): Promise<'saved' | 'stale'> {
    const values = [
      fields.method,
      fields.noticeSentOn,
      fields.noticeStartOn,
      fields.noticeReference,
      fields.agreedOn,
      stamp.version,
      stamp.actorUserId,
      stamp.at,
    ];
    const [result] = await this.db.batch([
      stamp.version === 1
        ? this.db
            .prepare(
              `INSERT INTO work_order_asbestos_removals (work_order_id, method, notice_sent_on,
                 notice_start_on, notice_reference, agreed_on, version, updated_by, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (work_order_id) DO NOTHING`,
            )
            .bind(workOrderId, ...values)
        : this.db
            .prepare(
              `UPDATE work_order_asbestos_removals SET method = ?, notice_sent_on = ?,
                 notice_start_on = ?, notice_reference = ?, agreed_on = ?, version = ?,
                 updated_by = ?, updated_at = ?
               WHERE work_order_id = ? AND version = ?`,
            )
            .bind(...values, workOrderId, stamp.version - 1),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'asbestos-removal.save', 'work-order', ?, ?,
             json_object('version', ?, 'method', ?, 'notice', ?)
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          stamp.actorUserId,
          workOrderId,
          stamp.at,
          stamp.version,
          fields.method,
          fields.noticeSentOn === null ? 0 : 1,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'saved' : 'stale';
  }

  async removalsOn(date: string): Promise<PlannedRemoval[]> {
    const rows = await this.db
      .prepare(
        `SELECT o.id AS workOrderId, o.title, o.worksite_id AS worksiteId, s.label AS worksiteLabel,
           r.method, r.notice_sent_on AS noticeSentOn, r.notice_start_on AS noticeStartOn,
           r.agreed_on AS agreedOn
         FROM work_order_asbestos_removals r
         JOIN work_orders o ON o.id = r.work_order_id
         JOIN worksites s ON s.id = o.worksite_id
         WHERE o.planned_on = ? AND o.state <> 'accepted' AND r.method IS NOT NULL
           AND s.country = 'BE'
         ORDER BY o.created_at LIMIT 500`,
      )
      .bind(date)
      .all<PlannedRemoval>();
    return rows.results;
  }
}
