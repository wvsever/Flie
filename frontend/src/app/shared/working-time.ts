/**
 * Working-time advice (BC22, ADR 0044): notes on one worker's week against the Labour Act of
 * 16 March 1971, worked out in the browser from the week's time entries and the company's public
 * holidays. Advice only: nothing here refuses a time record, an approval or an export, computes
 * pay or files anything. Derogations a company may rely on are not known to Flie, so a limit that
 * a derogation can lift reads "check whether a derogation applies".
 */
import type { EventType } from '../api/models';
import { shiftDays } from './today';

export interface TimeEntry {
  readonly type: EventType;
  readonly occurredAt: string;
}

const HOUR = 3_600_000;
/** Art. 19: normal limits. */
export const NORMAL_DAY_MS = 8 * HOUR;
export const NORMAL_WEEK_MS = 40 * HOUR;
/** Art. 27, § 1: the ceilings, outside accidents and urgent work. */
export const CEILING_DAY_MS = 11 * HOUR;
export const CEILING_WEEK_MS = 50 * HOUR;
/** Art. 38ter: eleven consecutive hours of rest. */
export const DAILY_REST_MS = 11 * HOUR;
/** Art. 38quater: no more than six hours without a break. */
export const NO_BREAK_MS = 6 * HOUR;
/** Art. 16: Sunday work of more than four hours gives a full day of catch-up rest. */
const SUNDAY_HALF_DAY_MS = 4 * HOUR;

/** One worked session: a start, its stretches of work between breaks, and its stop. */
export interface Shift {
  /** The local date of the start; a shift across midnight is one day. */
  readonly day: string;
  readonly start: number;
  /** Null while the session is still open. */
  readonly end: number | null;
  readonly stretches: readonly (readonly [number, number])[];
}

export type WorkingTimeNote =
  | { readonly kind: 'day-ceiling'; readonly date: string; readonly ms: number }
  | { readonly kind: 'week-ceiling'; readonly ms: number }
  | { readonly kind: 'day-normal'; readonly dates: readonly string[] }
  | { readonly kind: 'week-normal'; readonly ms: number }
  | { readonly kind: 'short-rest'; readonly date: string; readonly restMs: number }
  | { readonly kind: 'no-break'; readonly date: string; readonly ms: number }
  | {
      readonly kind: 'sunday';
      readonly date: string;
      readonly ms: number;
      readonly fullDay: boolean;
      readonly restBy: string;
    }
  | {
      readonly kind: 'public-holiday';
      readonly date: string;
      readonly name: string;
      readonly ms: number;
      readonly restBy: string;
    }
  | { readonly kind: 'night'; readonly dates: readonly string[] }
  | { readonly kind: 'open-session'; readonly date: string };

export type NoteKind = WorkingTimeNote['kind'];

/** A local date and minute of the day of an instant in a time zone. */
export function localMoment(ms: number, timeZone: string): { date: string; minute: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(ms));
  const part = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? '00';
  return {
    date: `${part('year')}-${part('month')}-${part('day')}`,
    minute: Number(part('hour')) * 60 + Number(part('minute')),
  };
}

/** Sessions from entries in any order; a start while a session is open leaves that one open. */
export function shiftsOf(entries: readonly TimeEntry[], timeZone: string): Shift[] {
  const sorted = [...entries].sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
  const shifts: Shift[] = [];
  let current: { start: number; stretches: [number, number][] } | null = null;
  let working: number | null = null;
  const close = (end: number | null): void => {
    if (current === null) return;
    shifts.push({
      day: localMoment(current.start, timeZone).date,
      start: current.start,
      end,
      stretches: current.stretches,
    });
    current = null;
    working = null;
  };
  for (const entry of sorted) {
    const at = Date.parse(entry.occurredAt);
    if (Number.isNaN(at)) continue;
    if (entry.type === 'start') {
      close(null);
      current = { start: at, stretches: [] };
      working = at;
    } else if (current === null) {
      continue;
    } else if (entry.type === 'break' || entry.type === 'stop') {
      if (working !== null && at > working) current.stretches.push([working, at]);
      working = null;
      if (entry.type === 'stop') close(at);
    } else if (working === null) {
      working = at;
    }
  }
  close(null);
  return shifts;
}

const worked = (shift: Shift): number =>
  shift.stretches.reduce((sum, [from, to]) => sum + (to - from), 0);

/** Whether a stretch has any minute between 20:00 and 06:00 local time (art. 35). */
function touchesNight(from: number, to: number, timeZone: string): boolean {
  for (let at = from; at < to; at += 60_000) {
    const { minute } = localMoment(at, timeZone);
    if (minute < 6 * 60 || minute >= 20 * 60) return true;
  }
  return false;
}

/** The daily and weekly limits of arts. 19 and 27, from worked time per local date. */
function limitNotes(days: readonly (readonly [string, number])[]): WorkingTimeNote[] {
  const notes: WorkingTimeNote[] = [];
  const total = days.reduce((sum, [, ms]) => sum + ms, 0);
  for (const [date, ms] of days)
    if (ms > CEILING_DAY_MS) notes.push({ kind: 'day-ceiling', date, ms });
  if (total > CEILING_WEEK_MS) notes.push({ kind: 'week-ceiling', ms: total });
  const longDays = days
    .filter(([, ms]) => ms > NORMAL_DAY_MS && ms <= CEILING_DAY_MS)
    .map(([d]) => d);
  if (longDays.length > 0) notes.push({ kind: 'day-normal', dates: longDays });
  if (total > NORMAL_WEEK_MS && total <= CEILING_WEEK_MS)
    notes.push({ kind: 'week-normal', ms: total });
  return notes;
}

/** Sunday work (arts. 11 and 16) and work on a public holiday (Public Holidays Act, art. 11). */
function dayNotes(
  days: readonly (readonly [string, number])[],
  sunday: string,
  holidays: ReadonlyMap<string, string>,
): WorkingTimeNote[] {
  const notes: WorkingTimeNote[] = [];
  for (const [date, ms] of days) {
    if (ms === 0) continue;
    if (date === sunday) {
      notes.push({
        kind: 'sunday',
        date,
        ms,
        fullDay: ms > SUNDAY_HALF_DAY_MS,
        restBy: shiftDays(date, 6),
      });
    }
    const name = holidays.get(date);
    if (name !== undefined)
      notes.push({ kind: 'public-holiday', date, name, ms, restBy: shiftDays(date, 42) });
  }
  return notes;
}

/**
 * The notes that the week's daily totals alone give (limits, Sunday and holiday work), for a
 * summary before the week's entries are read. `dailyMs` runs Monday to Sunday.
 */
export function totalsNotes(
  monday: string,
  dailyMs: readonly number[],
  holidays: ReadonlyMap<string, string> = new Map(),
): WorkingTimeNote[] {
  const days = dailyMs
    .map((ms, offset) => [shiftDays(monday, offset), ms] as const)
    .filter(([, ms]) => ms > 0);
  return [...limitNotes(days), ...dayNotes(days, shiftDays(monday, 6), holidays)];
}

/**
 * The notes for the week starting `monday`. `before` holds the entries of the week before, so the
 * rest before Monday's first shift is checked; leave it empty when they cannot be read.
 * `holidays` maps a date to the name of the public holiday or replacement day on it.
 */
export function weekNotes(input: {
  readonly monday: string;
  readonly entries: readonly TimeEntry[];
  readonly before: readonly TimeEntry[];
  readonly timeZone: string;
  readonly holidays: ReadonlyMap<string, string>;
}): WorkingTimeNote[] {
  const { monday, timeZone, holidays } = input;
  const sunday = shiftDays(monday, 6);
  const all = shiftsOf([...input.before, ...input.entries], timeZone);
  const week = all.filter((shift) => shift.day >= monday && shift.day <= sunday);
  const notes: WorkingTimeNote[] = [];

  const perDay = new Map<string, number>();
  for (const shift of week) perDay.set(shift.day, (perDay.get(shift.day) ?? 0) + worked(shift));
  const days = [...perDay.entries()].sort(([a], [b]) => a.localeCompare(b));
  notes.push(...limitNotes(days));

  // Rest between two working days (art. 38ter): from the end of a day's last shift to the start
  // of the next day's first shift. Shifts on the same day are split work, not daily rest.
  const ended = all.filter((shift) => shift.end !== null);
  for (const shift of week) {
    const previous = ended
      .filter((other) => other.day < shift.day && (other.end ?? 0) <= shift.start)
      .sort((a, b) => (b.end ?? 0) - (a.end ?? 0))[0];
    if (previous === undefined || previous.end === null) continue;
    const firstOfDay = week.find((other) => other.day === shift.day);
    if (firstOfDay !== shift) continue;
    const restMs = shift.start - previous.end;
    if (restMs < DAILY_REST_MS) notes.push({ kind: 'short-rest', date: shift.day, restMs });
  }

  for (const shift of week) {
    const longest = Math.max(0, ...shift.stretches.map(([from, to]) => to - from));
    if (longest > NO_BREAK_MS) notes.push({ kind: 'no-break', date: shift.day, ms: longest });
  }

  notes.push(...dayNotes(days, sunday, holidays));

  const nights = [
    ...new Set(
      week
        .filter((shift) => shift.stretches.some(([from, to]) => touchesNight(from, to, timeZone)))
        .map((shift) => shift.day),
    ),
  ].sort();
  if (nights.length > 0) notes.push({ kind: 'night', dates: nights });

  for (const shift of week)
    if (shift.end === null) notes.push({ kind: 'open-session', date: shift.day });

  return notes;
}

/** One worker's recorded time per day for a week, as the weekly review lists it. */
export interface WeekTotals {
  readonly monday: string;
  readonly rows: readonly {
    readonly workerId: string;
    readonly workerName: string;
    /** Monday to Sunday. */
    readonly dailyMs: readonly number[];
  }[];
}

/** A day the company gave as catch-up rest: a marked planned absence or approved request. */
export interface RestDay {
  readonly workerId: string;
  readonly date: string;
}

export type RestState = 'granted' | 'open' | 'overdue';

/** Catch-up rest owed for one day of Sunday or public-holiday work. */
export interface RestOwed {
  readonly workerId: string;
  readonly workerName: string;
  readonly kind: 'sunday' | 'public-holiday';
  /** The day worked. */
  readonly date: string;
  readonly holidayName: string | null;
  readonly ms: number;
  /** A full day for more than four hours of work, otherwise at least half a day. */
  readonly fullDay: boolean;
  readonly dueBy: string;
  /** The rest day counted for it, or null. */
  readonly grantedOn: string | null;
  readonly state: RestState;
}

/**
 * The catch-up rest ledger (BC22, ADR 0044 amendment of 6 December 2026): per day of Sunday
 * work, a rest day within the six days after (Labour Act, art. 16); per day of work on a public
 * holiday, a rest day within the six weeks after (Public Holidays Act, art. 11); in both, a full
 * day for more than four hours and at least half a day otherwise. Each rest day of the worker
 * after the day worked and by the due day counts once, the earliest due first. Whether the Sunday
 * work was allowed at all, and any other rule a derogation sets, is not known to Flie.
 */
export function catchUpLedger(input: {
  readonly weeks: readonly WeekTotals[];
  readonly holidays: ReadonlyMap<string, string>;
  readonly restDays: readonly RestDay[];
  readonly today: string;
}): RestOwed[] {
  const owed: Omit<RestOwed, 'grantedOn' | 'state'>[] = [];
  for (const week of input.weeks) {
    for (const row of week.rows) {
      row.dailyMs.forEach((ms, offset) => {
        if (ms <= 0) return;
        const date = shiftDays(week.monday, offset);
        const base = {
          workerId: row.workerId,
          workerName: row.workerName,
          date,
          ms,
          fullDay: ms > SUNDAY_HALF_DAY_MS,
        };
        if (offset === 6)
          owed.push({ ...base, kind: 'sunday', holidayName: null, dueBy: shiftDays(date, 6) });
        const name = input.holidays.get(date);
        if (name !== undefined)
          owed.push({
            ...base,
            kind: 'public-holiday',
            holidayName: name,
            dueBy: shiftDays(date, 42),
          });
      });
    }
  }
  const used = new Set<RestDay>();
  const rest = [...input.restDays].sort((a, b) => a.date.localeCompare(b.date));
  const byDue = [...owed].sort(
    (a, b) => a.dueBy.localeCompare(b.dueBy) || a.date.localeCompare(b.date),
  );
  const granted = new Map<(typeof owed)[number], string>();
  for (const item of byDue) {
    const day = rest.find(
      (r) =>
        !used.has(r) && r.workerId === item.workerId && r.date > item.date && r.date <= item.dueBy,
    );
    if (day === undefined) continue;
    used.add(day);
    granted.set(item, day.date);
  }
  return owed
    .map((item) => {
      const grantedOn = granted.get(item) ?? null;
      const state: RestState =
        grantedOn !== null ? 'granted' : item.dueBy < input.today ? 'overdue' : 'open';
      return { ...item, grantedOn, state };
    })
    .sort(
      (a, b) =>
        Number(a.state === 'granted') - Number(b.state === 'granted') ||
        a.dueBy.localeCompare(b.dueBy) ||
        a.workerName.localeCompare(b.workerName),
    );
}
