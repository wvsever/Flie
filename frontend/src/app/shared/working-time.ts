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
