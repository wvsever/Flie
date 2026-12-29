import type { Submission, SubmissionStore } from '../../application/official-attendance-ports';
import type { LocalDate } from '../../domain/dates';
import type {
  OfficialAction,
  OfficialProviderId,
  SubmissionState,
} from '../../domain/official-attendance';

interface Row {
  id: string;
  provider: OfficialProviderId;
  worker_id: string;
  worksite_id: string;
  declaration_reference: string;
  action: OfficialAction;
  occurred_at: string;
  registration_date: LocalDate;
  state: SubmissionState;
  lease_until: string | null;
  attempts: number;
  receipt_reference: string | null;
  problems: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

const toSubmission = (r: Row): Submission => ({
  id: r.id,
  provider: r.provider,
  workerId: r.worker_id,
  worksiteId: r.worksite_id,
  declarationReference: r.declaration_reference,
  action: r.action,
  occurredAt: r.occurred_at,
  registrationDate: r.registration_date,
  state: r.state,
  leaseUntil: r.lease_until,
  attempts: r.attempts,
  receiptReference: r.receipt_reference,
  problems: JSON.parse(r.problems) as string[],
  createdBy: r.created_by,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

/** Official submissions in D1 (BE2). Every state change is conditional on the state read. */
export class D1SubmissionStore implements SubmissionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<Submission | null> {
    const row = await this.db
      .prepare('SELECT * FROM official_submissions WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toSubmission(row);
  }

  async create(s: Submission): Promise<boolean> {
    const results = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO official_submissions (id, provider, worker_id, worksite_id, declaration_reference, action,
             occurred_at, registration_date, state, lease_until, attempts, receipt_reference, problems, created_by,
             created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'prepared', NULL, 0, NULL, '[]', ?, ?, ?)
           ON CONFLICT (id) DO NOTHING`,
        )
        .bind(
          s.id,
          s.provider,
          s.workerId,
          s.worksiteId,
          s.declarationReference,
          s.action,
          s.occurredAt,
          s.registrationDate,
          s.createdBy,
          s.createdAt,
          s.updatedAt,
        ),
      // Identifiers only: no names, no national numbers.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'official-submission.prepared', 'official-submission', ?, ?,
             json_object('provider', ?, 'action', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), s.createdBy, s.id, s.createdAt, s.provider, s.action),
    ]);
    return (results[0]?.meta.changes ?? 0) === 1;
  }

  async lease(id: string, until: string, now: string): Promise<Submission | null> {
    const row = await this.db
      .prepare(
        `UPDATE official_submissions SET state = 'dispatching', lease_until = ?, attempts = attempts + 1, updated_at = ?
         WHERE id = ? AND state = 'prepared'
         RETURNING *`,
      )
      .bind(until, now, id)
      .first<Row>();
    return row === null ? null : toSubmission(row);
  }

  async settle(
    id: string,
    from: SubmissionState,
    to: SubmissionState,
    receiptReference: string | null,
    problems: readonly string[],
    now: string,
  ): Promise<Submission | null> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE official_submissions SET state = ?, receipt_reference = ?, problems = ?, lease_until = NULL, updated_at = ?
           WHERE id = ? AND state = ?
           RETURNING *`,
        )
        .bind(to, receiptReference, JSON.stringify(problems), now, id, from),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, NULL, 'official-submission.' || ?, 'official-submission', ?, ?, json_object('from', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), to, id, now, from),
    ]);
    const row = updated?.results[0] as Row | undefined;
    return row === undefined ? null : toSubmission(row);
  }

  async listForWorker(workerId: string, limit: number): Promise<Submission[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM official_submissions WHERE worker_id = ? ORDER BY created_at DESC LIMIT ?',
      )
      .bind(workerId, limit)
      .all<Row>();
    return rows.results.map(toSubmission);
  }

  async listForDay(date: string, limit: number): Promise<Submission[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM official_submissions WHERE registration_date = ? ORDER BY created_at DESC LIMIT ?',
      )
      .bind(date, limit)
      .all<Row>();
    return rows.results.map(toSubmission);
  }

  async listForSite(worksiteId: string, from: string, to: string): Promise<Submission[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM official_submissions
         WHERE worksite_id = ? AND registration_date BETWEEN ? AND ?
         ORDER BY registration_date, occurred_at, created_at`,
      )
      .bind(worksiteId, from, to)
      .all<Row>();
    return rows.results.map(toSubmission);
  }

  async listUnsettled(limit: number): Promise<Submission[]> {
    const rows = await this.db
      .prepare(
        "SELECT * FROM official_submissions WHERE state NOT IN ('received', 'rejected') ORDER BY created_at DESC LIMIT ?",
      )
      .bind(limit)
      .all<Row>();
    return rows.results.map(toSubmission);
  }
}
