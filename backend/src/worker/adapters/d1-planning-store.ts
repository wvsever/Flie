import type {
  Absence,
  PlannedDays,
  PlanningStore,
  ScheduleRevision,
} from '../../application/planning-ports';
import type { AbsenceCategory } from '../../domain/absence-requests';
import type { CalendarEntry, CalendarKind } from '../../domain/calendar';
import type { SiteRegion } from '../../domain/sites';
import type { PlannedShift } from '../../domain/planning';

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
interface AbsenceRow {
  id: string;
  worker_id: string;
  absence_date: string;
  starts_at: string;
  ends_at: string;
  reason: string;
  request_id: string | null;
  category: AbsenceCategory | null;
  catch_up_rest: number;
  construction_catch_up: number | null;
  kind: 'other' | 'economic_unemployment';
}
interface RevisionRow {
  number: number;
  mutation_id: string;
  published_by: string;
  published_at: string;
  from_date: string;
  shifts: string;
}

const toShift = (r: ShiftRow): PlannedShift => ({
  id: r.id,
  workerId: r.worker_id,
  worksiteId: r.worksite_id,
  date: r.shift_date,
  startsAt: r.starts_at,
  endsAt: r.ends_at,
  note: r.note,
  dayOffReason: r.day_off_reason,
});
const toAbsence = (r: AbsenceRow): Absence => ({
  id: r.id,
  workerId: r.worker_id,
  date: r.absence_date,
  startsAt: r.starts_at,
  endsAt: r.ends_at,
  reason: r.reason,
  requestId: r.request_id,
  category: r.category,
  catchUpRest: r.catch_up_rest === 1,
  ...(r.construction_catch_up === 1 ? { constructionCatchUp: true as const } : {}),
  kind: r.kind === 'economic_unemployment' ? 'economic-unemployment' : 'other',
});
const parseShifts = (json: string): PlannedShift[] =>
  (JSON.parse(json) as (Omit<PlannedShift, 'dayOffReason'> & Partial<PlannedShift>)[]).map(
    (shift) => ({ ...shift, dayOffReason: shift.dayOffReason ?? null }),
  );
const toRevision = (r: RevisionRow, parts: readonly PartRow[]): ScheduleRevision => ({
  number: r.number,
  mutationId: r.mutation_id,
  publishedBy: r.published_by,
  publishedAt: r.published_at,
  fromDate: r.from_date,
  shifts: [r.shifts, ...parts.map((part) => part.shifts)].flatMap(parseShifts),
});

interface PartRow {
  revision_number: number;
  shifts: string;
}

/** D1 refuses a row over 2,000,000 bytes; this leaves room for the revision's other columns. */
const PART_BYTES = 1_500_000;

/** The shifts as JSON arrays that each fit in one row, in order; one empty array for no shifts. */
function shiftParts(shifts: readonly PlannedShift[]): [string, ...string[]] {
  const encoder = new TextEncoder();
  const full: string[] = [];
  let part: string[] = [];
  let size = 2;
  for (const shift of shifts) {
    const json = JSON.stringify(shift);
    const bytes = encoder.encode(json).byteLength + 1;
    if (part.length > 0 && size + bytes > PART_BYTES) {
      full.push(`[${part.join(',')}]`);
      part = [];
      size = 2;
    }
    part.push(json);
    size += bytes;
  }
  const last = `[${part.join(',')}]`;
  const [first, ...rest] = full;
  return first === undefined ? [last] : [first, ...rest, last];
}

interface CalendarRow {
  id: string;
  kind: CalendarKind;
  name: string;
  starts_on: string;
  ends_on: string;
  origin: string | null;
  worksite_id: string | null;
  region: SiteRegion | null;
}
const toEntry = (r: CalendarRow): CalendarEntry => ({
  id: r.id,
  kind: r.kind,
  name: r.name,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  origin: r.origin,
  ...(r.worksite_id === null ? {} : { worksiteId: r.worksite_id }),
  ...(r.region === null ? {} : { region: r.region }),
});

/** Absences with the category and rest mark of the request they come from, if any. */
const ABSENCES = `SELECT a.*, r.category, r.construction_catch_up FROM absences a
  LEFT JOIN absence_requests r ON r.id = a.request_id`;

const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1PlanningStore implements PlanningStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    type: string,
    id: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at) VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .bind(this.newId(), actorId, action, type, id, at);
  }

  async shiftsBetween(from: string, to: string): Promise<PlannedShift[]> {
    // No LIMIT: publishing stores what this returns, and a cut would drop the newest shifts unseen.
    const rows = await this.db
      .prepare(
        'SELECT * FROM shifts WHERE shift_date BETWEEN ? AND ? ORDER BY shift_date, starts_at',
      )
      .bind(from, to)
      .all<ShiftRow>();
    return rows.results.map(toShift);
  }

  async shiftsAtSites(siteIds: readonly string[], from: string): Promise<PlannedShift[]> {
    if (siteIds.length === 0) return [];
    // No LIMIT: the callers count days over months, and a cut would drop the newest ones unseen.
    const rows = await this.db
      .prepare(
        `SELECT * FROM shifts WHERE worksite_id IN (SELECT value FROM json_each(?))
         AND shift_date >= ? ORDER BY shift_date, starts_at`,
      )
      .bind(JSON.stringify(siteIds), from)
      .all<ShiftRow>();
    return rows.results.map(toShift);
  }

  async sitesPlannedBefore(siteIds: readonly string[], day: string): Promise<string[]> {
    if (siteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT value AS id FROM json_each(?)
         WHERE EXISTS (SELECT 1 FROM shifts WHERE worksite_id = value AND shift_date < ?)`,
      )
      .bind(JSON.stringify(siteIds), day)
      .all<{ id: string }>();
    return rows.results.map((row) => row.id);
  }

  async shiftsOn(workerId: string, date: string): Promise<PlannedShift[]> {
    const rows = await this.db
      .prepare('SELECT * FROM shifts WHERE shift_date = ? AND worker_id = ?')
      .bind(date, workerId)
      .all<ShiftRow>();
    return rows.results.map(toShift);
  }

  async getShift(id: string): Promise<PlannedShift | null> {
    const rows = await this.db
      .prepare('SELECT * FROM shifts WHERE id = ?')
      .bind(id)
      .all<ShiftRow>();
    const row = rows.results[0];
    return row === undefined ? null : toShift(row);
  }

  async addShift(s: PlannedShift, actorId: string, at: string): Promise<'added' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            'INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, day_off_reason, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          )
          .bind(
            s.id,
            s.workerId,
            s.worksiteId,
            s.date,
            s.startsAt,
            s.endsAt,
            s.note,
            s.dayOffReason,
            actorId,
            at,
          ),
        this.audit(actorId, 'shift.add', 'shift', s.id, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }

  async deleteShift(id: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM shifts WHERE id = ?').bind(id),
      this.audit(actorId, 'shift.delete', 'shift', id, at),
    ]);
    // A visit planned from a maintenance contract leaves with it, and counts as a change too.
    return (result?.meta.changes ?? 0) > 0;
  }

  async absencesBetween(from: string, to: string): Promise<Absence[]> {
    const rows = await this.db
      .prepare(
        `${ABSENCES} WHERE a.absence_date BETWEEN ? AND ? ORDER BY a.absence_date, a.starts_at`,
      )
      .bind(from, to)
      .all<AbsenceRow>();
    return rows.results.map(toAbsence);
  }

  async absencesOn(workerId: string, date: string): Promise<Absence[]> {
    const rows = await this.db
      .prepare(`${ABSENCES} WHERE a.absence_date = ? AND a.worker_id = ?`)
      .bind(date, workerId)
      .all<AbsenceRow>();
    return rows.results.map(toAbsence);
  }

  async economicDaysBetween(from: string, to: string): Promise<Absence[]> {
    // A crew's days for a whole service year pass the plan's list limit, and a count that misses
    // days would be wrong without saying so.
    const rows = await this.db
      .prepare(
        `${ABSENCES} WHERE a.kind = 'economic_unemployment' AND a.absence_date BETWEEN ? AND ?
         ORDER BY a.absence_date, a.starts_at LIMIT 20000`,
      )
      .bind(from, to)
      .all<AbsenceRow>();
    return rows.results.map(toAbsence);
  }

  async plannedFor(
    workerIds: readonly string[],
    from: string,
    to: string,
  ): Promise<{ shifts: PlannedShift[]; absences: Absence[] }> {
    const ids = JSON.stringify(workerIds);
    const [shifts, absences] = await Promise.all([
      this.db
        .prepare(
          `SELECT * FROM shifts WHERE worker_id IN (SELECT value FROM json_each(?1))
             AND shift_date BETWEEN ?2 AND ?3`,
        )
        .bind(ids, from, to)
        .all<ShiftRow>(),
      this.db
        .prepare(
          `${ABSENCES} WHERE a.worker_id IN (SELECT value FROM json_each(?1))
             AND a.absence_date BETWEEN ?2 AND ?3`,
        )
        .bind(ids, from, to)
        .all<AbsenceRow>(),
    ]);
    return { shifts: shifts.results.map(toShift), absences: absences.results.map(toAbsence) };
  }

  async addEconomicDays(
    days: readonly Absence[],
    worksiteId: string,
    actorId: string,
    at: string,
  ): Promise<PlannedDays[]> {
    // Three statements whatever the number of workers and days, in one transaction.
    const rows = JSON.stringify(
      days.map(({ id, workerId, date, startsAt, endsAt, reason }) => ({
        id,
        workerId,
        date,
        startsAt,
        endsAt,
        reason,
      })),
    );
    const auditIds = JSON.stringify(
      [...new Set(days.map((day) => day.workerId))].map((workerId) => ({
        workerId,
        auditId: this.newId(),
      })),
    );
    const written = `SELECT a.id, a.worker_id, a.absence_date FROM json_each(?1) j
      JOIN absences a ON a.id = json_extract(j.value, '$.id')`;
    const results = await this.db.batch<{ workerId: string; days: number }>([
      this.db
        .prepare(
          `INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, catch_up_rest, kind, created_by, created_at)
           SELECT json_extract(j.value, '$.id'), json_extract(j.value, '$.workerId'), json_extract(j.value, '$.date'),
                  json_extract(j.value, '$.startsAt'), json_extract(j.value, '$.endsAt'), json_extract(j.value, '$.reason'),
                  0, 'economic_unemployment', ?2, ?3
           FROM json_each(?1) j
           WHERE NOT EXISTS (
             SELECT 1 FROM absences e WHERE e.worker_id = json_extract(j.value, '$.workerId')
               AND e.absence_date = json_extract(j.value, '$.date') AND e.kind = 'economic_unemployment')`,
        )
        .bind(rows, actorId, at),
      // One event per worker, on the last day written: the plan's retention deletes the oldest
      // days first, so the event stays as long as any of the days it describes.
      this.db
        .prepare(
          `WITH written AS (${written}),
             per_worker AS (SELECT worker_id, count(*) AS days, min(absence_date) AS first_day,
                                   max(absence_date) AS last_day FROM written GROUP BY worker_id)
           INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT json_extract(i.value, '$.auditId'), ?3, 'absence.add-crew', 'absence', w.id, ?4,
                  json_object('kind', 'economic_unemployment', 'worksiteId', ?5, 'days', p.days,
                              'firstDay', p.first_day, 'lastDay', p.last_day)
           FROM per_worker p
           JOIN written w ON w.worker_id = p.worker_id AND w.absence_date = p.last_day
           JOIN json_each(?2) i ON json_extract(i.value, '$.workerId') = p.worker_id`,
        )
        .bind(rows, auditIds, actorId, at, worksiteId),
      this.db
        .prepare(
          `SELECT worker_id AS workerId, count(*) AS days FROM (${written}) GROUP BY worker_id`,
        )
        .bind(rows),
    ]);
    return results[2]?.results ?? [];
  }

  async getAbsence(id: string): Promise<Absence | null> {
    const rows = await this.db.prepare(`${ABSENCES} WHERE a.id = ?`).bind(id).all<AbsenceRow>();
    const row = rows.results[0];
    return row === undefined ? null : toAbsence(row);
  }

  async addAbsence(a: Absence, actorId: string, at: string): Promise<'added' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            'INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, catch_up_rest, kind, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          )
          .bind(
            a.id,
            a.workerId,
            a.date,
            a.startsAt,
            a.endsAt,
            a.reason,
            a.catchUpRest ? 1 : 0,
            a.kind === 'economic-unemployment' ? 'economic_unemployment' : 'other',
            actorId,
            at,
          ),
        this.audit(actorId, 'absence.add', 'absence', a.id, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }

  async deleteAbsence(id: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM absences WHERE id = ?').bind(id),
      this.audit(actorId, 'absence.delete', 'absence', id, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async latestRevisions(count: number): Promise<ScheduleRevision[]> {
    return this.revisions(
      'SELECT number FROM schedule_revisions ORDER BY number DESC LIMIT ?',
      count,
    );
  }

  async revisionByMutation(mutationId: string): Promise<ScheduleRevision | null> {
    const [revision] = await this.revisions(
      'SELECT number FROM schedule_revisions WHERE mutation_id = ?',
      mutationId,
    );
    return revision ?? null;
  }

  /** The revisions whose numbers the query selects, newest first, each with all its parts. */
  private async revisions(numbers: string, value: string | number): Promise<ScheduleRevision[]> {
    // One batch reads one state, so a revision never comes without its parts.
    const [rows, parts] = await this.db.batch<RevisionRow | PartRow>([
      this.db
        .prepare(
          `SELECT * FROM schedule_revisions WHERE number IN (${numbers}) ORDER BY number DESC`,
        )
        .bind(value),
      this.db
        .prepare(
          `SELECT revision_number, shifts FROM schedule_revision_parts
           WHERE revision_number IN (${numbers}) ORDER BY revision_number, position`,
        )
        .bind(value),
    ]);
    const further = (parts?.results ?? []) as PartRow[];
    return ((rows?.results ?? []) as RevisionRow[]).map((row) =>
      toRevision(
        row,
        further.filter((part) => part.revision_number === row.number),
      ),
    );
  }

  async publish(r: ScheduleRevision): Promise<'published' | 'taken'> {
    const [first, ...further] = shiftParts(r.shifts);
    try {
      await this.db.batch([
        this.db
          .prepare(
            'INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (?, ?, ?, ?, ?, ?)',
          )
          .bind(r.number, r.mutationId, r.publishedBy, r.publishedAt, r.fromDate, first),
        ...further.map((shifts, index) =>
          this.db
            .prepare(
              'INSERT INTO schedule_revision_parts (revision_number, position, shifts) VALUES (?, ?, ?)',
            )
            .bind(r.number, index + 2, shifts),
        ),
        this.audit(r.publishedBy, 'schedule.publish', 'schedule', String(r.number), r.publishedAt),
      ]);
      return 'published';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'taken';
      throw error;
    }
  }

  async calendarBetween(from: string, to: string): Promise<CalendarEntry[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM calendar_entries WHERE starts_on <= ? AND ends_on >= ? AND worksite_id IS NULL AND region IS NULL ORDER BY starts_on, ends_on, id LIMIT 500',
      )
      .bind(to, from)
      .all<CalendarRow>();
    return rows.results.map(toEntry);
  }

  async calendarWithSites(from: string, to: string): Promise<CalendarEntry[]> {
    // The company's own days first, so many site entries never push one out of the limit.
    const rows = await this.db
      .prepare(
        `SELECT * FROM calendar_entries WHERE starts_on <= ? AND ends_on >= ?
         ORDER BY worksite_id IS NOT NULL OR region IS NOT NULL, starts_on, ends_on, id LIMIT 1000`,
      )
      .bind(to, from)
      .all<CalendarRow>();
    return rows.results.map(toEntry);
  }

  async calendarEntries(ids: readonly string[]): Promise<CalendarEntry[]> {
    if (ids.length === 0) return [];
    const rows = await this.db
      .prepare('SELECT * FROM calendar_entries WHERE id IN (SELECT value FROM json_each(?))')
      .bind(JSON.stringify(ids))
      .all<CalendarRow>();
    return rows.results.map(toEntry);
  }

  async addCalendarEntries(
    entries: readonly CalendarEntry[],
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate-id'> {
    try {
      // Two statements whatever the number of entries: a free plan allows few queries a request.
      const rows = entries.map((e) => ({ ...e, auditId: this.newId() }));
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO calendar_entries (id, kind, name, starts_on, ends_on, origin, worksite_id, region, created_at)
             SELECT json_extract(value, '$.id'), json_extract(value, '$.kind'), json_extract(value, '$.name'), json_extract(value, '$.startsOn'),
                    json_extract(value, '$.endsOn'), json_extract(value, '$.origin'),
                    json_extract(value, '$.worksiteId'), json_extract(value, '$.region'), ?2
             FROM json_each(?1)`,
          )
          .bind(JSON.stringify(rows), at),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at)
             SELECT json_extract(value, '$.auditId'), ?2, 'calendar.add', 'calendar-entry', json_extract(value, '$.id'), ?3
             FROM json_each(?1)`,
          )
          .bind(JSON.stringify(rows), actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }

  async deleteCalendarEntry(id: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM calendar_entries WHERE id = ?').bind(id),
      this.audit(actorId, 'calendar.delete', 'calendar-entry', id, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
