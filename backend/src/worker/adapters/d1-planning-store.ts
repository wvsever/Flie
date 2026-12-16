import type { Absence, PlanningStore, ScheduleRevision } from '../../application/planning-ports';
import type { AbsenceCategory } from '../../domain/absence-requests';
import type { CalendarEntry, CalendarKind } from '../../domain/calendar';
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
  kind: r.kind === 'economic_unemployment' ? 'economic-unemployment' : 'other',
});
const toRevision = (r: RevisionRow): ScheduleRevision => ({
  number: r.number,
  mutationId: r.mutation_id,
  publishedBy: r.published_by,
  publishedAt: r.published_at,
  fromDate: r.from_date,
  shifts: (
    JSON.parse(r.shifts) as (Omit<PlannedShift, 'dayOffReason'> & Partial<PlannedShift>)[]
  ).map((shift) => ({ ...shift, dayOffReason: shift.dayOffReason ?? null })),
});

interface CalendarRow {
  id: string;
  kind: CalendarKind;
  name: string;
  starts_on: string;
  ends_on: string;
  origin: string | null;
}
const toEntry = (r: CalendarRow): CalendarEntry => ({
  id: r.id,
  kind: r.kind,
  name: r.name,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  origin: r.origin,
});

/** Absences with the category of the request they come from, if any. */
const ABSENCES = `SELECT a.*, r.category FROM absences a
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
    const rows = await this.db
      .prepare(
        'SELECT * FROM shifts WHERE shift_date BETWEEN ? AND ? ORDER BY shift_date, starts_at LIMIT 2000',
      )
      .bind(from, to)
      .all<ShiftRow>();
    return rows.results.map(toShift);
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
    return (result?.meta.changes ?? 0) === 1;
  }

  async absencesBetween(from: string, to: string): Promise<Absence[]> {
    const rows = await this.db
      .prepare(
        `${ABSENCES} WHERE a.absence_date BETWEEN ? AND ? ORDER BY a.absence_date, a.starts_at LIMIT 1000`,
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
    const rows = await this.db
      .prepare('SELECT * FROM schedule_revisions ORDER BY number DESC LIMIT ?')
      .bind(count)
      .all<RevisionRow>();
    return rows.results.map(toRevision);
  }

  async revisionByMutation(mutationId: string): Promise<ScheduleRevision | null> {
    const rows = await this.db
      .prepare('SELECT * FROM schedule_revisions WHERE mutation_id = ?')
      .bind(mutationId)
      .all<RevisionRow>();
    const row = rows.results[0];
    return row === undefined ? null : toRevision(row);
  }

  async publish(r: ScheduleRevision): Promise<'published' | 'taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            'INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (?, ?, ?, ?, ?, ?)',
          )
          .bind(
            r.number,
            r.mutationId,
            r.publishedBy,
            r.publishedAt,
            r.fromDate,
            JSON.stringify(r.shifts),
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
        'SELECT * FROM calendar_entries WHERE starts_on <= ? AND ends_on >= ? ORDER BY starts_on, ends_on, id LIMIT 500',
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
            `INSERT INTO calendar_entries (id, kind, name, starts_on, ends_on, origin, created_at)
             SELECT json_extract(value, '$.id'), json_extract(value, '$.kind'), json_extract(value, '$.name'), json_extract(value, '$.startsOn'),
                    json_extract(value, '$.endsOn'), json_extract(value, '$.origin'), ?2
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
