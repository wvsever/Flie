import type {
  AbsenceRequest,
  AbsenceRequestChange,
  AbsenceRequestFields,
  AbsenceRequestStore,
  AbsenceRequestUpdate,
  ApprovedAbsence,
} from '../../application/absence-request-ports';
import type {
  AbsenceCategory,
  CountedDay,
  DecisionReason,
  RequestState,
} from '../../domain/absence-requests';
import type { PlannedShift } from '../../domain/planning';

interface RequestRow {
  id: string;
  worker_id: string;
  worker_name: string;
  category: AbsenceCategory;
  first_date: string;
  last_date: string;
  minutes: number;
  days: string;
  state: RequestState;
  decision_reason: DecisionReason | null;
  construction_catch_up: number;
  decided_at: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

interface ChangeRow {
  id: string;
  request_id: string;
  action: AbsenceRequestChange['action'];
  actor_user_id: string;
  reason: DecisionReason | null;
  version_after: number;
  occurred_at: string;
}

interface ShiftRow {
  id: string;
  worker_id: string;
  worksite_id: string;
  shift_date: string;
  starts_at: string;
  ends_at: string;
  note: string;
  day_off_reason: string | null;
}

/** Every read carries the days, in date order, so a request is one row and one query. */
const SELECT = `SELECT r.id, r.worker_id, w.display_name AS worker_name, r.category, r.first_date,
    r.last_date, r.minutes, r.state, r.decision_reason, r.construction_catch_up, r.decided_at, r.version, r.created_at,
    r.updated_at,
    (SELECT json_group_array(json_object('date', d.day_date, 'startsAt', d.starts_at,
        'endsAt', d.ends_at, 'minutes', d.minutes))
       FROM (SELECT * FROM absence_request_days WHERE request_id = r.id ORDER BY day_date) d) AS days
  FROM absence_requests r JOIN workers w ON w.id = r.worker_id`;

const toRequest = (r: RequestRow): AbsenceRequest => ({
  id: r.id,
  workerId: r.worker_id,
  workerName: r.worker_name,
  category: r.category,
  firstDate: r.first_date,
  lastDate: r.last_date,
  minutes: r.minutes,
  days: JSON.parse(r.days) as CountedDay[],
  state: r.state,
  decisionReason: r.decision_reason,
  constructionCatchUp: r.construction_catch_up === 1,
  decidedAt: r.decided_at,
  version: r.version,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

const toChange = (r: ChangeRow): AbsenceRequestChange => ({
  id: r.id,
  requestId: r.request_id,
  action: r.action,
  actorUserId: r.actor_user_id,
  reason: r.reason,
  versionAfter: r.version_after,
  occurredAt: r.occurred_at,
});

const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1AbsenceRequestStore implements AbsenceRequestStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private async many(sql: string, ...values: unknown[]): Promise<AbsenceRequest[]> {
    const rows = await this.db
      .prepare(`${SELECT} ${sql}`)
      .bind(...values)
      .all<RequestRow>();
    return rows.results.map(toRequest);
  }

  async get(id: string): Promise<AbsenceRequest | null> {
    return (await this.many('WHERE r.id = ?', id))[0] ?? null;
  }

  listForWorker(workerId: string): Promise<AbsenceRequest[]> {
    return this.many('WHERE r.worker_id = ? ORDER BY r.first_date DESC LIMIT 100', workerId);
  }

  listOpen(from: string): Promise<AbsenceRequest[]> {
    return this.many(
      `WHERE r.state = 'pending' OR (r.state = 'approved' AND r.last_date >= ?)
       ORDER BY r.state DESC, r.first_date LIMIT 200`,
      from,
    );
  }

  approvedHolidaysBetween(from: string, to: string): Promise<AbsenceRequest[]> {
    return this.many(
      `WHERE r.state = 'approved' AND r.category = 'holiday' AND r.first_date <= ? AND r.last_date >= ?
       ORDER BY r.worker_id, r.first_date LIMIT 1000`,
      to,
      from,
    );
  }

  openForWorkerBetween(workerId: string, from: string, to: string): Promise<AbsenceRequest[]> {
    return this.many(
      `WHERE r.worker_id = ? AND r.state IN ('pending', 'approved')
         AND r.first_date <= ? AND r.last_date >= ?`,
      workerId,
      to,
      from,
    );
  }

  async shiftsOf(workerIds: readonly string[], from: string, to: string): Promise<PlannedShift[]> {
    if (workerIds.length === 0) return [];
    // No LIMIT: a cut would drop the newest shifts, and their clashes with a request, unseen.
    const rows = await this.db
      .prepare(
        `SELECT * FROM shifts WHERE shift_date BETWEEN ?1 AND ?2
           AND worker_id IN (SELECT value FROM json_each(?3))
         ORDER BY shift_date, starts_at`,
      )
      .bind(from, to, JSON.stringify(workerIds))
      .all<ShiftRow>();
    return rows.results.map((r) => ({
      id: r.id,
      workerId: r.worker_id,
      worksiteId: r.worksite_id,
      date: r.shift_date,
      startsAt: r.starts_at,
      endsAt: r.ends_at,
      note: r.note,
      dayOffReason: r.day_off_reason,
    }));
  }

  async getChange(id: string): Promise<AbsenceRequestChange | null> {
    const rows = await this.db
      .prepare('SELECT * FROM absence_request_changes WHERE id = ?')
      .bind(id)
      .all<ChangeRow>();
    const row = rows.results[0];
    return row === undefined ? null : toChange(row);
  }

  /** The change, then its audit event, written only when the change row is there. */
  private changeStatements(
    change: AbsenceRequestChange,
    onlyIfChanged: boolean,
  ): D1PreparedStatement[] {
    const guard = onlyIfChanged ? ' WHERE changes() = 1' : '';
    return [
      this.db
        .prepare(
          `INSERT INTO absence_request_changes (id, request_id, action, actor_user_id, reason, version_after, occurred_at)
           SELECT ?, ?, ?, ?, ?, ?, ?${guard}`,
        )
        .bind(
          change.id,
          change.requestId,
          change.action,
          change.actorUserId,
          change.reason,
          change.versionAfter,
          change.occurredAt,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'absence-request', ?, ?, json_object('version', ?)
           WHERE EXISTS (SELECT 1 FROM absence_request_changes WHERE id = ? AND request_id = ?)`,
        )
        .bind(
          this.newId(),
          change.actorUserId,
          `absence-request.${change.action}`,
          change.requestId,
          change.occurredAt,
          change.versionAfter,
          change.id,
          change.requestId,
        ),
    ];
  }

  async create(
    r: AbsenceRequestFields,
    change: AbsenceRequestChange,
  ): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state,
               decision_reason, decided_by, decided_at, version, requested_by, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            r.id,
            r.workerId,
            r.category,
            r.firstDate,
            r.lastDate,
            r.minutes,
            r.state,
            r.decisionReason,
            r.decidedBy,
            r.decidedAt,
            r.version,
            r.requestedBy,
            r.createdAt,
            r.updatedAt,
          ),
        // One statement for every day: D1 limits the parameters of a statement, not its rows.
        this.db
          .prepare(
            `INSERT INTO absence_request_days (request_id, day_date, starts_at, ends_at, minutes)
             SELECT ?1, json_extract(value, '$.date'), json_extract(value, '$.startsAt'),
               json_extract(value, '$.endsAt'), json_extract(value, '$.minutes')
             FROM json_each(?2)`,
          )
          .bind(r.id, JSON.stringify(r.days)),
        ...this.changeStatements(change, false),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }

  async transition(
    r: AbsenceRequestUpdate,
    expectedVersion: number,
    change: AbsenceRequestChange,
    effect: {
      readonly add: readonly ApprovedAbsence[];
      readonly removeAbsences: boolean;
      readonly removeShifts?: readonly string[];
    },
  ): Promise<'updated' | 'stale' | 'duplicate-id'> {
    const removeShifts = effect.removeShifts ?? [];
    // Everything after the update runs only when the change row of this batch exists.
    const applied = (changeId: string): string =>
      `EXISTS (SELECT 1 FROM absence_request_changes WHERE id = ${changeId} AND request_id = ?1)`;
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            // A null decider keeps the one on record: a worker's cancellation is not a decision.
            `UPDATE absence_requests SET state = ?, decision_reason = ?, construction_catch_up = ?,
               decided_by = coalesce(?, decided_by), decided_at = coalesce(?, decided_at),
               version = ?, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(
            r.state,
            r.decisionReason,
            r.constructionCatchUp ? 1 : 0,
            r.decidedBy,
            r.decidedAt,
            r.version,
            r.updatedAt,
            r.id,
            expectedVersion,
          ),
        ...this.changeStatements(change, true),
        ...(effect.add.length > 0
          ? [
              this.db
                .prepare(
                  `INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, created_by, created_at, request_id)
                   SELECT json_extract(j.value, '$.id'), r.worker_id, json_extract(j.value, '$.date'),
                     json_extract(j.value, '$.startsAt'), json_extract(j.value, '$.endsAt'), '', ?4, ?5, r.id
                   FROM json_each(?2) j JOIN absence_requests r ON r.id = ?1
                   WHERE ${applied('?3')}`,
                )
                .bind(
                  r.id,
                  JSON.stringify(effect.add),
                  change.id,
                  change.actorUserId,
                  change.occurredAt,
                ),
            ]
          : []),
        ...(effect.removeAbsences
          ? [
              this.db
                .prepare(`DELETE FROM absences WHERE request_id = ?1 AND ${applied('?2')}`)
                .bind(r.id, change.id),
            ]
          : []),
        // Approve and remove the overlapping draft shifts (ADR 0024, amendment of 4 December
        // 2026): each removal is audited as on the plan, only for the request's own worker.
        ...removeShifts.map((shiftId) =>
          this.db
            .prepare(
              `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
               SELECT ?3, ?4, 'shift.delete', 'shift', s.id, ?5, json_object('absenceRequest', ?1)
               FROM shifts s JOIN absence_requests r ON r.id = ?1
               WHERE s.id = ?2 AND s.worker_id = r.worker_id AND ${applied('?6')}`,
            )
            .bind(r.id, shiftId, this.newId(), change.actorUserId, change.occurredAt, change.id),
        ),
        ...(removeShifts.length > 0
          ? [
              this.db
                .prepare(
                  `DELETE FROM shifts
                   WHERE id IN (SELECT value FROM json_each(?2))
                     AND worker_id = (SELECT worker_id FROM absence_requests WHERE id = ?1)
                     AND ${applied('?3')}`,
                )
                .bind(r.id, JSON.stringify(removeShifts), change.id),
            ]
          : []),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      // A reused mutation id fails the history insert, which rolls the whole batch back.
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }
}
