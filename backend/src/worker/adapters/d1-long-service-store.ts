import type { OfficeRecord } from '../../application/office-records';
import type {
  LongServiceStore,
  ServiceEngagement,
  ServiceEngagementStore,
  WorkWindow,
} from '../../application/long-service';
import type { RecordSealer } from '../../application/sealed-records';
import type { LeaveAllowance } from '../../domain/leave-allowances';
import type { LongService } from '../../domain/long-service';
import { D1SealedRecordStore } from './d1-sealed-record-store';

/** It only bounds the listing. */
const ENGAGEMENTS_MAX = 5000;

/** The encrypted register of BC126 (ADR 0241), which also adds a year's extra days to BC71's figure. */
export class D1LongServiceStore
  extends D1SealedRecordStore<LongService>
  implements LongServiceStore
{
  constructor(db: D1Database, key: () => Promise<RecordSealer | null>) {
    super(db, key, 'long-service');
  }

  async addLeave(
    record: OfficeRecord<LongService>,
    year: number,
    allowance: Pick<OfficeRecord<LeaveAllowance>, 'id' | 'version'>,
    halfDays: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const { id, version, ...fields } = record;
    const sealed = await this.seal(id, {
      ...fields,
      leaveYears: [...fields.leaveYears, year].sort((a, b) => a - b),
    });
    const auditId = crypto.randomUUID();
    const [added] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE leave_allowances SET half_days = half_days + ?1, version = version + 1, updated_at = ?2
           WHERE id = ?3 AND version = ?4
             AND EXISTS (SELECT 1 FROM sealed_worker_records WHERE id = ?5 AND version = ?6)`,
        )
        .bind(halfDays, at, allowance.id, allowance.version, id, version),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'leave-allowance.update', 'leave-allowance', ?3, ?4, '{}' WHERE changes() = 1`,
        )
        .bind(auditId, actorId, allowance.id, at),
      this.db
        .prepare(
          `UPDATE sealed_worker_records SET sealed = ?1, version = version + 1, updated_at = ?2
           WHERE id = ?3 AND version = ?4 AND EXISTS (SELECT 1 FROM audit_events WHERE id = ?5)`,
        )
        .bind(sealed, at, id, version, auditId),
      this.audit('update', id, actorId, at, '{}', 'changes() = 1'),
    ]);
    return added?.meta.changes === 1;
  }
}

/** The company's own engagements, without erased workers. */
export const ownEngagements = (db: D1Database): D1PreparedStatement =>
  db
    .prepare(
      `SELECT e.id, e.worker_id AS workerId, e.starts_on AS startsOn, e.ends_on AS endsOn,
         e.worker_category AS category
       FROM engagements e JOIN employers m ON m.id = e.employer_id
       JOIN workers w ON w.id = e.worker_id
       WHERE m.own_company = 1 AND w.erased_at IS NULL
       ORDER BY e.starts_on DESC, e.id LIMIT ?`,
    )
    .bind(ENGAGEMENTS_MAX);

export const serviceEngagements = (db: D1Database): ServiceEngagementStore => ({
  async own(): Promise<ServiceEngagement[]> {
    return (await ownEngagements(db).all<ServiceEngagement>()).results;
  },

  /** A start that was corrected away does not count; one added by a correction does. */
  async worked(windows: readonly WorkWindow[]): Promise<string[]> {
    const rows = await db
      .prepare(
        `SELECT w.value ->> 'engagementId' AS id FROM json_each(?1) w
         WHERE EXISTS (SELECT 1 FROM time_events t WHERE t.worker_id = w.value ->> 'workerId'
             AND t.event_type = 'start' AND t.occurred_at >= w.value ->> 'from'
             AND t.occurred_at < w.value ->> 'before'
             AND NOT EXISTS (SELECT 1 FROM time_adjustments v
               WHERE v.kind = 'void' AND v.target_event_id = t.id))
           OR EXISTS (SELECT 1 FROM time_adjustments a WHERE a.worker_id = w.value ->> 'workerId'
             AND a.kind = 'add' AND a.event_type = 'start' AND a.occurred_at >= w.value ->> 'from'
             AND a.occurred_at < w.value ->> 'before')`,
      )
      .bind(JSON.stringify(windows))
      .all<{ id: string }>();
    return rows.results.map((row) => row.id);
  },
});
