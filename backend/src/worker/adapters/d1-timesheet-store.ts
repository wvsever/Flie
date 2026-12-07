import type {
  ApprovalEvent,
  TimesheetApproval,
  TimesheetRecord,
  TimesheetStore,
} from '../../application/time-ports';

interface Row {
  worker_id: string;
  week_start: string;
  state: TimesheetRecord['state'];
  revision: string;
  approved_by: string | null;
  approved_at: string | null;
  snapshot: string | null;
  version: number;
}

const toRecord = (r: Row): TimesheetRecord => ({
  workerId: r.worker_id,
  weekStart: r.week_start,
  state: r.state,
  revision: r.revision,
  approvedBy: r.approved_by,
  approvedAt: r.approved_at,
  snapshot: r.snapshot,
  version: r.version,
});

interface ApprovalRow {
  id: string;
  worker_id: string;
  week_start: string;
  sequence: number;
  revision: string;
  snapshot: string;
  approved_by: string | null;
  approved_at: string;
  reopened_by: string | null;
  reopened_at: string | null;
  reopen_reason: string | null;
  approved_by_name: string | null;
  reopened_by_name: string | null;
}

const toApproval = (r: ApprovalRow): TimesheetApproval => ({
  id: r.id,
  workerId: r.worker_id,
  weekStart: r.week_start,
  sequence: r.sequence,
  revision: r.revision,
  snapshot: r.snapshot,
  approvedBy: r.approved_by,
  approvedAt: r.approved_at,
  reopenedBy: r.reopened_by,
  reopenedAt: r.reopened_at,
  reopenReason: r.reopen_reason,
  approvedByName: r.approved_by_name,
  reopenedByName: r.reopened_by_name,
});

const APPROVALS = `SELECT a.*, ua.display_name AS approved_by_name, ur.display_name AS reopened_by_name
  FROM timesheet_approvals a
  LEFT JOIN users ua ON ua.id = a.approved_by
  LEFT JOIN users ur ON ur.id = a.reopened_by`;

export class D1TimesheetStore implements TimesheetStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(workerId: string, weekStart: string): Promise<TimesheetRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM timesheets WHERE worker_id = ? AND week_start = ?')
      .bind(workerId, weekStart)
      .first<Row>();
    return row === null ? null : toRecord(row);
  }

  async listWeek(weekStart: string): Promise<TimesheetRecord[]> {
    const rows = await this.db
      .prepare('SELECT * FROM timesheets WHERE week_start = ? LIMIT 1000')
      .bind(weekStart)
      .all<Row>();
    return rows.results.map(toRecord);
  }

  async approvedWeeks(
    workerIds: readonly string[],
    fromWeek: string,
    toWeek: string,
  ): Promise<{ readonly workerId: string; readonly weekStart: string }[]> {
    if (workerIds.length === 0) return [];
    const statements: D1PreparedStatement[] = [];
    for (let offset = 0; offset < workerIds.length; offset += 90) {
      const ids = workerIds.slice(offset, offset + 90);
      statements.push(
        this.db
          .prepare(
            `SELECT worker_id, week_start FROM timesheets WHERE state = 'approved' AND week_start >= ? AND week_start <= ? AND worker_id IN (${ids.map(() => '?').join(', ')})`,
          )
          .bind(fromWeek, toWeek, ...ids),
      );
    }
    type Week = { readonly worker_id: string; readonly week_start: string };
    const results =
      statements.length === 1
        ? [await (statements[0] as D1PreparedStatement).all<Week>()]
        : await this.db.batch<Week>(statements);
    return results.flatMap((result) =>
      result.results.map((row) => ({ workerId: row.worker_id, weekStart: row.week_start })),
    );
  }

  async save(
    r: TimesheetRecord,
    expectedVersion: number | null,
    actorId: string,
    action: string,
    now: string,
    event?: ApprovalEvent,
  ): Promise<boolean> {
    const write =
      expectedVersion === null
        ? this.db
            .prepare(
              `INSERT INTO timesheets (worker_id, week_start, state, revision, submitted_at, approved_by, approved_at, snapshot, version, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(
              r.workerId,
              r.weekStart,
              r.state,
              r.revision,
              r.state === 'submitted' ? now : null,
              r.approvedBy,
              r.approvedAt,
              r.snapshot,
              now,
            )
        : this.db
            .prepare(
              `UPDATE timesheets SET state = ?, revision = ?, submitted_at = CASE WHEN ? = 'submitted' THEN ? ELSE submitted_at END,
                 approved_by = ?, approved_at = ?, snapshot = ?, version = version + 1, updated_at = ?
               WHERE worker_id = ? AND week_start = ? AND version = ?`,
            )
            .bind(
              r.state,
              r.revision,
              r.state,
              now,
              r.approvedBy,
              r.approvedAt,
              r.snapshot,
              now,
              r.workerId,
              r.weekStart,
              expectedVersion,
            );
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'timesheet', ?, ?, json_object('revision', ?) WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, action, `${r.workerId}/${r.weekStart}`, now, r.revision),
      // changes() is the audit insert's, which only happened if the timesheet write applied.
      ...(event === undefined ? [] : [this.approvalStatement(r, actorId, now, event)]),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  private approvalStatement(
    r: TimesheetRecord,
    actorId: string,
    now: string,
    event: ApprovalEvent,
  ): D1PreparedStatement {
    if (event.kind === 'approved') {
      return this.db
        .prepare(
          `INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at)
           SELECT ?, ?, ?, COALESCE((SELECT MAX(sequence) FROM timesheet_approvals WHERE worker_id = ? AND week_start = ?), 0) + 1,
                  ?, ?, ?, ?
           WHERE changes() = 1`,
        )
        .bind(
          event.id,
          r.workerId,
          r.weekStart,
          r.workerId,
          r.weekStart,
          r.revision,
          r.snapshot ?? '{}',
          r.approvedBy,
          r.approvedAt ?? now,
        );
    }
    return this.db
      .prepare(
        `UPDATE timesheet_approvals SET reopened_by = ?, reopened_at = ?, reopen_reason = ?
         WHERE worker_id = ? AND week_start = ? AND reopened_at IS NULL AND changes() = 1
           AND sequence = (SELECT MAX(sequence) FROM timesheet_approvals WHERE worker_id = ? AND week_start = ?)`,
      )
      .bind(actorId, now, event.reason, r.workerId, r.weekStart, r.workerId, r.weekStart);
  }

  async approvals(workerId: string, weekStart: string): Promise<TimesheetApproval[]> {
    const rows = await this.db
      .prepare(`${APPROVALS} WHERE a.worker_id = ? AND a.week_start = ? ORDER BY a.sequence`)
      .bind(workerId, weekStart)
      .all<ApprovalRow>();
    return rows.results.map(toApproval);
  }

  async getApproval(id: string): Promise<TimesheetApproval | null> {
    const rows = await this.db.prepare(`${APPROVALS} WHERE a.id = ?`).bind(id).all<ApprovalRow>();
    const row = rows.results[0];
    return row === undefined ? null : toApproval(row);
  }
}
