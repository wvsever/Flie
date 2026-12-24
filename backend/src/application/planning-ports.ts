import type { AbsenceCategory } from '../domain/absence-requests';
import type { CalendarEntry } from '../domain/calendar';
import type { PlannedShift, TimeRange } from '../domain/planning';

export interface Absence extends TimeRange {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly reason: string;
  /** The approved absence request this day comes from (ADR 0024); null when entered on the plan. */
  readonly requestId: string | null;
  readonly category: AbsenceCategory | null;
  /**
   * Marked by the administrator as a catch-up rest day (BC22, ADR 0044 amendment); the
   * working-time ledger counts it as rest granted. Changes no payroll kind.
   */
  readonly catchUpRest: boolean;
  /**
   * Set when the administrator approved the request as construction catch-up rest (royal decree
   * no. 213 or a PC 124 agreement, ADR 0024): not rest for Sunday or public-holiday work.
   */
  readonly constructionCatchUp?: true;
  /**
   * 'economic-unemployment': a day of "no work, economic reasons" (BC42 Part B, ADR 0064); set by
   * a supervisor for the workers of their sites or by an administrator. 'other' for anything else.
   */
  readonly kind: AbsenceKind;
}

export const ABSENCE_KINDS = ['other', 'economic-unemployment'] as const;
export type AbsenceKind = (typeof ABSENCE_KINDS)[number];

export interface ScheduleRevision {
  readonly number: number;
  readonly mutationId: string;
  readonly publishedBy: string;
  readonly publishedAt: string;
  readonly fromDate: string;
  readonly shifts: readonly PlannedShift[];
}

/** What was written for one worker by a day off planned for several workers at once. */
export interface PlannedDays {
  readonly workerId: string;
  readonly days: number;
}

/** Draft shifts and absences, and the immutable published revisions. */
export interface PlanningStore {
  shiftsBetween(from: string, to: string): Promise<PlannedShift[]>;
  /** Every shift at these sites from the day on, by date; never cut off. */
  shiftsAtSites(siteIds: readonly string[], from: string): Promise<PlannedShift[]>;
  /** Which of these sites had anyone planned before the day, in the draft (BC11, ADR 0032). */
  sitesPlannedBefore(siteIds: readonly string[], day: string): Promise<string[]>;
  shiftsOn(workerId: string, date: string): Promise<PlannedShift[]>;
  getShift(id: string): Promise<PlannedShift | null>;
  /** 'duplicate-id' when the id exists. Writes an audit event. */
  addShift(shift: PlannedShift, actorId: string, at: string): Promise<'added' | 'duplicate-id'>;
  deleteShift(id: string, actorId: string, at: string): Promise<boolean>;
  absencesBetween(from: string, to: string): Promise<Absence[]>;
  absencesOn(workerId: string, date: string): Promise<Absence[]>;
  /** The days of economic unemployment of every worker in the inclusive range, by date. */
  economicDaysBetween(from: string, to: string): Promise<Absence[]>;
  /** The shifts and absences of these workers in the inclusive range, read by id. */
  plannedFor(
    workerIds: readonly string[],
    from: string,
    to: string,
  ): Promise<{ readonly shifts: PlannedShift[]; readonly absences: Absence[] }>;
  /**
   * Writes days of economic unemployment for several workers in one batch, with one audit event
   * per worker that names the site, the period and the number of days. A day the worker already
   * has is not written twice, also when two requests cross. Answers what was written.
   */
  addEconomicDays(
    days: readonly Absence[],
    worksiteId: string,
    actorId: string,
    at: string,
  ): Promise<PlannedDays[]>;
  getAbsence(id: string): Promise<Absence | null>;
  addAbsence(absence: Absence, actorId: string, at: string): Promise<'added' | 'duplicate-id'>;
  deleteAbsence(id: string, actorId: string, at: string): Promise<boolean>;
  /** The latest revision and the one before it, newest first. */
  latestRevisions(count: number): Promise<ScheduleRevision[]>;
  revisionByMutation(mutationId: string): Promise<ScheduleRevision | null>;
  /** Inserts revision `number`; 'taken' when another publish took that number first. */
  publish(revision: ScheduleRevision): Promise<'published' | 'taken'>;
  /** Calendar entries that touch the inclusive range (BC12, ADR 0033). */
  /** Days off of the whole company; those of one site or region are left out. */
  calendarBetween(from: string, to: string): Promise<CalendarEntry[]>;
  /** Every day off, those of one site or region included (ADR 0033, 23 December 2026). */
  calendarWithSites(from: string, to: string): Promise<CalendarEntry[]>;
  calendarEntries(ids: readonly string[]): Promise<CalendarEntry[]>;
  /** All or none; 'duplicate-id' when one of the ids exists. Writes an audit event per entry. */
  addCalendarEntries(
    entries: readonly CalendarEntry[],
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate-id'>;
  deleteCalendarEntry(id: string, actorId: string, at: string): Promise<boolean>;
}
