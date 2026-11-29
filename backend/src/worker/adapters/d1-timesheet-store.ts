import type { TimesheetRecord, TimesheetStore } from '../../application/time-ports';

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

  async save(
    r: TimesheetRecord,
    expectedVersion: number | null,
    actorId: string,
    action: string,
    now: string,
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
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
