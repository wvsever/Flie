import type { PartTimeEngagement, PartTimeStore } from '../../application/part-time';
import type { PartTimeSchedule, PartTimeTerms, PublishedPlan } from '../../domain/part-time';

interface Row {
  id: string;
  worker_id: string;
  worker_name: string;
  employer_name: string;
  own_company: number;
  starts_on: string;
  ends_on: string | null;
  part_time_schedule: PartTimeSchedule | null;
  part_time_weekly_minutes: number | null;
  part_time_reference_months: number | null;
  version: number;
}

interface ShiftRow {
  number: number;
  worker_id: string;
  worksite_id: string;
  shift_date: string;
  starts_at: string;
  ends_at: string;
}

const SELECT = `SELECT e.id, e.worker_id, w.display_name AS worker_name,
    m.display_name AS employer_name, m.own_company, e.starts_on, e.ends_on,
    e.part_time_schedule, e.part_time_weekly_minutes, e.part_time_reference_months, e.version
  FROM engagements e
  JOIN workers w ON w.id = e.worker_id
  JOIN employers m ON m.id = e.employer_id`;

const toEngagement = (r: Row): PartTimeEngagement => ({
  engagementId: r.id,
  workerId: r.worker_id,
  workerName: r.worker_name,
  employerName: r.employer_name,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  terms:
    r.part_time_schedule === null
      ? null
      : {
          schedule: r.part_time_schedule,
          weeklyMinutes: r.part_time_weekly_minutes ?? 0,
          referenceMonths: r.part_time_reference_months,
        },
  version: r.version,
});

/**
 * Part-time terms on an engagement, and the published plans of part-time workers (BC55, ADR 0124).
 * The audit event names the engagement and the change, never the hours.
 */
export class D1PartTimeStore implements PartTimeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async engagements(from: string, to: string): Promise<PartTimeEngagement[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE m.own_company = 1 AND w.erased_at IS NULL
           AND e.starts_on <= ?2 AND (e.ends_on IS NULL OR e.ends_on >= ?1)
         ORDER BY w.display_name COLLATE NOCASE, e.worker_id, e.starts_on`,
      )
      .bind(from, to)
      .all<Row>();
    return rows.results.map(toEngagement);
  }

  async engagement(
    id: string,
  ): Promise<(PartTimeEngagement & { readonly ownCompany: boolean }) | null> {
    const row = await this.db
      .prepare(`${SELECT} WHERE e.id = ? AND w.erased_at IS NULL`)
      .bind(id)
      .first<Row>();
    return row === null ? null : { ...toEngagement(row), ownCompany: row.own_company === 1 };
  }

  async setTerms(
    actorId: string,
    engagementId: string,
    terms: PartTimeTerms | null,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE engagements SET part_time_schedule = ?, part_time_weekly_minutes = ?,
             part_time_reference_months = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(
          terms?.schedule ?? null,
          terms?.weeklyMinutes ?? null,
          terms?.referenceMonths ?? null,
          now,
          engagementId,
          expectedVersion,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'engagement.part-time.set', 'engagement', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, engagementId, now),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async publishedPlans(
    workerIds: readonly string[],
    from: string,
    to: string,
    since: string,
  ): Promise<{ readonly plans: PublishedPlan[]; readonly complete: boolean }> {
    // The last plan before `since` is what the first change is compared with.
    const base = `coalesce(
      (SELECT max(number) FROM schedule_revisions WHERE published_at < ?1), 0)`;
    const [heads, shifts, oldest] = await this.db.batch<
      | { number: number; published_at: string; from_date: string }
      | ShiftRow
      | { number: number | null }
    >([
      this.db
        .prepare(
          `SELECT number, published_at, from_date FROM schedule_revisions
           WHERE number >= ${base} AND from_date <= ?2 ORDER BY number`,
        )
        .bind(since, to),
      // Read inside the database: a plan holds every worker's shifts.
      this.db
        .prepare(
          `SELECT p.number, s.value ->> 'workerId' AS worker_id,
             s.value ->> 'worksiteId' AS worksite_id, s.value ->> 'date' AS shift_date,
             s.value ->> 'startsAt' AS starts_at, s.value ->> 'endsAt' AS ends_at
           FROM (
             SELECT number, shifts FROM schedule_revisions
             WHERE number >= ${base} AND from_date <= ?2
             UNION ALL
             SELECT r.number, x.shifts FROM schedule_revision_parts x
             JOIN schedule_revisions r ON r.number = x.revision_number
             WHERE r.number >= ${base} AND r.from_date <= ?2
           ) p, json_each(p.shifts) s
           WHERE s.value ->> 'date' BETWEEN ?3 AND ?2
             AND s.value ->> 'workerId' IN (SELECT value FROM json_each(?4))
           ORDER BY p.number`,
        )
        .bind(since, to, from, JSON.stringify(workerIds)),
      this.db.prepare('SELECT min(number) AS number FROM schedule_revisions'),
    ]);
    const byPlan = new Map<number, ShiftRow[]>();
    for (const row of (shifts?.results ?? []) as ShiftRow[]) {
      const list = byPlan.get(row.number);
      if (list === undefined) byPlan.set(row.number, [row]);
      else list.push(row);
    }
    const plans = (
      (heads?.results ?? []) as { number: number; published_at: string; from_date: string }[]
    ).map((head) => ({
      number: head.number,
      publishedAt: head.published_at,
      fromDate: head.from_date,
      shifts: (byPlan.get(head.number) ?? []).map((row) => ({
        workerId: row.worker_id,
        worksiteId: row.worksite_id,
        date: row.shift_date,
        startsAt: row.starts_at,
        endsAt: row.ends_at,
      })),
    }));
    const first = (oldest?.results[0] as { number: number | null } | undefined)?.number ?? 1;
    const reaches = plans[0] !== undefined && plans[0].publishedAt < since;
    return { plans, complete: first <= 1 || reaches };
  }
}
