import { localDateIn, localInstant, type LocalDate } from './dates';
import type { Session, WorkedSpan } from './time';

export type TimesheetState = 'draft' | 'submitted' | 'approved';

/** The Monday that starts the ISO week containing a local date. */
export function weekStart(date: LocalDate): LocalDate {
  const [year, month, day] = date.split('-').map(Number);
  const utc = new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1));
  const weekday = (utc.getUTCDay() + 6) % 7; // Monday = 0
  utc.setUTCDate(utc.getUTCDate() - weekday);
  return utc.toISOString().slice(0, 10);
}

export function addDays(date: LocalDate, days: number): LocalDate {
  const [year, month, day] = date.split('-').map(Number);
  const utc = new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, (day ?? 1) + days));
  return utc.toISOString().slice(0, 10);
}

export function isWeekStart(value: unknown): value is LocalDate {
  return (
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && weekStart(value) === value
  );
}

export interface WeekSummary {
  /** Worked milliseconds per day, Monday first, attributed to the local date of each session's start. */
  readonly dailyMs: readonly number[];
  readonly totalMs: number;
  readonly sessionCount: number;
  readonly openSessions: number;
  readonly pendingSiteSessions: number;
}

/** Totals for a week. Sessions belong to the day they started, so an overnight shift is not split. */
export function summarizeWeek(
  sessionsInWeek: readonly (Session & { readonly worksiteId: string | null })[],
  monday: LocalDate,
  timeZone: string,
): WeekSummary {
  const dailyMs = [0, 0, 0, 0, 0, 0, 0];
  let openSessions = 0;
  let pendingSiteSessions = 0;
  for (const session of sessionsInWeek) {
    const date = localDateIn(new Date(session.startedAt), timeZone);
    const index = Math.round((Date.parse(date) - Date.parse(monday)) / 86_400_000);
    if (index < 0 || index > 6) continue;
    dailyMs[index] = (dailyMs[index] ?? 0) + session.workedMs;
    if (session.endedAt === null) openSessions += 1;
    if (session.worksiteId === null) pendingSiteSessions += 1;
  }
  return {
    dailyMs,
    totalMs: dailyMs.reduce((sum, ms) => sum + ms, 0),
    sessionCount: sessionsInWeek.length,
    openSessions,
    pendingSiteSessions,
  };
}

/**
 * Worked milliseconds per day, Monday first, between 20:00 and 22:00 and between 22:00 and 06:00
 * (BC5, ADR 0023). Two bands, because the Labour Act's night starts at 20:00 and that of the
 * construction agreement at 22:00: the Act's night is both bands, the agreement's the later one.
 */
export interface NightWork {
  readonly from20Ms: readonly number[];
  readonly from22Ms: readonly number[];
}

/** The night work of a week. As with the daily totals, a session belongs to the day it started. */
export function nightWork(
  sessionsInWeek: readonly {
    readonly session: Pick<Session, 'startedAt'>;
    readonly spans: readonly WorkedSpan[];
  }[],
  monday: LocalDate,
  timeZone: string,
): NightWork {
  const from20Ms = [0, 0, 0, 0, 0, 0, 0];
  const from22Ms = [0, 0, 0, 0, 0, 0, 0];
  const within = (span: WorkedSpan, date: LocalDate, start: string, end: string): number => {
    const from = localInstant(date, start, timeZone);
    const to = localInstant(date, end, timeZone);
    // Only the hour that clocks skip in spring has no instant; no band starts or ends in it.
    if (from === null || to === null) return 0;
    return Math.max(0, Math.min(span.to, to) - Math.max(span.from, from));
  };
  for (const { session, spans } of sessionsInWeek) {
    const day = localDateIn(new Date(session.startedAt), timeZone);
    const index = Math.round((Date.parse(day) - Date.parse(monday)) / 86_400_000);
    if (index < 0 || index > 6) continue;
    for (const span of spans) {
      const last = localDateIn(new Date(span.to), timeZone);
      for (
        let date = localDateIn(new Date(span.from), timeZone);
        date <= last;
        date = addDays(date, 1)
      ) {
        from20Ms[index] = (from20Ms[index] ?? 0) + within(span, date, '20:00', '22:00');
        from22Ms[index] =
          (from22Ms[index] ?? 0) +
          within(span, date, '00:00', '06:00') +
          within(span, date, '22:00', '24:00');
      }
    }
  }
  return { from20Ms, from22Ms };
}

/**
 * A revision identifies exactly which records a week's totals came from.
 * Events, site links and adjustments are append-only, so any change produces a new value.
 */
export function revisionOf(lastSequence: number, linkCount: number, adjustmentCount = 0): string {
  return `${String(lastSequence)}.${String(linkCount)}.${String(adjustmentCount)}`;
}

export type ApprovalViolation =
  'stale-revision' | 'open-session' | 'site-pending' | 'already-approved' | 'nothing-to-approve';

export function checkApproval(
  current: { readonly state: TimesheetState; readonly revision: string },
  requestedRevision: string,
  summary: WeekSummary,
): ApprovalViolation | null {
  if (current.state === 'approved') return 'already-approved';
  if (current.revision !== requestedRevision) return 'stale-revision';
  if (summary.sessionCount === 0) return 'nothing-to-approve';
  if (summary.openSessions > 0) return 'open-session';
  if (summary.pendingSiteSessions > 0) return 'site-pending';
  return null;
}

const FORMULA_START = /^[=+\-@\t\r]/;

/** One CSV field: quoted, quotes doubled, and spreadsheet formulas neutralised with a leading apostrophe. */
export function csvField(value: string | number): string {
  const text = String(value);
  const safe = typeof value === 'string' && FORMULA_START.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function csvLine(values: readonly (string | number)[]): string {
  return values.map(csvField).join(',');
}
