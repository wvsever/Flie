import type {
  ChangedWeek,
  GivenApproval,
  GivenWeek,
  LaterChange,
  PayrollGiven,
  PayrollGivenStore,
} from '../../application/payroll-given';

interface Row {
  worker_id: string;
  week_start: string;
  approved_at: string | null;
  given_at: string | null;
  given_before: string | null;
}

const toWeek = (r: Row): GivenWeek => ({
  workerId: r.worker_id,
  weekStart: r.week_start,
  approvedAt: r.approved_at,
  givenAt: r.given_at,
  givenBefore: r.given_before,
});

/** The approvals of ?1, as [worker, week, approved at], that are in force now. */
const NAMED = `SELECT a.id FROM json_each(?1) j JOIN timesheet_approvals a
    ON a.worker_id = j.value ->> 0 AND a.week_start = j.value ->> 1
      AND a.approved_at = j.value ->> 2
  WHERE a.reopened_at IS NULL`;

/** The mark that a week was given to payroll (BC53, ADR 0199), on the week's approval. */
export class D1PayrollGivenStore implements PayrollGivenStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async between(from: string, to: string, workerId: string | null): Promise<PayrollGiven> {
    const [since, weeks] = await this.db.batch<{ since: string | null } | Row>([
      this.db.prepare(
        'SELECT min(week_start) AS since FROM timesheet_approvals WHERE payroll_given_at IS NOT NULL',
      ),
      // At most one approval of a week is not reopened, so max() names that one.
      this.db
        .prepare(
          `SELECT worker_id, week_start,
             max(CASE WHEN reopened_at IS NULL THEN approved_at END) AS approved_at,
             max(CASE WHEN reopened_at IS NULL THEN payroll_given_at END) AS given_at,
             max(CASE WHEN reopened_at IS NOT NULL THEN payroll_given_at END) AS given_before
           FROM timesheet_approvals
           WHERE week_start BETWEEN ? AND ? ${workerId === null ? '' : 'AND worker_id = ?'}
           GROUP BY worker_id, week_start ORDER BY week_start, worker_id LIMIT 2000`,
        )
        .bind(from, to, ...(workerId === null ? [] : [workerId])),
    ]);
    return {
      since: ((since?.results ?? []) as { since: string | null }[])[0]?.since ?? null,
      weeks: ((weeks?.results ?? []) as Row[]).map(toWeek),
    };
  }

  async changedSince(from: string): Promise<ChangedWeek[]> {
    // A wage category counts until the worker's next one, so one that a later value replaced before
    // the week began changed nothing in that week.
    const { results } = await this.db
      .prepare(
        `WITH marked AS (
           SELECT worker_id, week_start, date(week_start, '+6 days') AS week_end, approved_at,
             payroll_given_at AS given_at
           FROM timesheet_approvals
           WHERE payroll_given_at IS NOT NULL AND reopened_at IS NULL AND week_start >= ?1
         ), changes AS (
           SELECT resource_type AS kind, metadata ->> 'workerId' AS worker_id,
             coalesce(metadata ->> 'date', metadata ->> 'startsOn') AS first_day,
             coalesce(metadata ->> 'date', '9999-12-31') AS last_day, occurred_at
           FROM audit_events
           WHERE resource_type IN ('wage-category', 'travel-day', 'supplement-hours')
             AND occurred_at > (SELECT min(given_at) FROM marked)
           UNION ALL
           SELECT 'leave', r.worker_id, r.first_date, r.last_date, c.occurred_at
           FROM absence_request_changes c JOIN absence_requests r ON r.id = c.request_id
           WHERE r.last_date >= ?1 AND (c.action = 'approve' OR (c.action = 'cancel' AND EXISTS (
             SELECT 1 FROM absence_request_changes a
             WHERE a.request_id = c.request_id AND a.action = 'approve')))
         )
         SELECT m.worker_id, m.week_start, m.approved_at, m.given_at,
           json_group_array(DISTINCT c.kind) AS kinds
         FROM marked m JOIN changes c ON c.worker_id = m.worker_id AND c.occurred_at > m.given_at
           AND c.first_day <= m.week_end AND c.last_day >= m.week_start
         WHERE c.kind <> 'wage-category' OR NOT EXISTS (
           SELECT 1 FROM wage_categories w WHERE w.worker_id = m.worker_id
             AND w.starts_on > c.first_day AND w.starts_on <= m.week_start)
         GROUP BY m.worker_id, m.week_start
         ORDER BY m.week_start DESC, m.worker_id LIMIT 2000`,
      )
      .bind(from)
      .all<{
        worker_id: string;
        week_start: string;
        approved_at: string;
        given_at: string;
        kinds: string;
      }>();
    return results.map((r) => ({
      workerId: r.worker_id,
      weekStart: r.week_start,
      approvedAt: r.approved_at,
      givenAt: r.given_at,
      kinds: (JSON.parse(r.kinds) as LaterChange[]).sort(),
    }));
  }

  async mark(
    approvals: readonly GivenApproval[],
    given: boolean,
    actorId: string,
    at: string,
    told: string | null = null,
  ): Promise<boolean> {
    const named = JSON.stringify(approvals.map((a) => [a.workerId, a.weekStart, a.approvedAt]));
    const [found] = await this.db.batch<{ n: number }>([
      this.db.prepare(`SELECT count(*) AS n FROM (${NAMED})`).bind(named),
      this.db
        .prepare(
          `UPDATE timesheet_approvals SET payroll_given_at = ?2
           WHERE id IN (${NAMED})
             AND ((payroll_given_at IS NULL) = ?3 OR payroll_given_at < ?5)
             AND (SELECT count(*) FROM (${NAMED})) = ?4`,
        )
        .bind(named, given ? (told ?? at) : null, given ? 1 : 0, approvals.length, told),
      // Names the weeks and the number of approvals, never the people; nothing when nothing changed.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'payroll-week', ?, ?, json_object('weeks', json(?), 'approvals', changes())
           WHERE changes() > 0`,
        )
        .bind(
          this.newId(),
          actorId,
          given ? 'payroll-week.given' : 'payroll-week.not-given',
          approvals.map((a) => a.weekStart).sort()[0] ?? '',
          at,
          JSON.stringify([...new Set(approvals.map((a) => a.weekStart))].sort()),
        ),
    ]);
    return found?.results[0]?.n === approvals.length;
  }
}
