/**
 * The hours the company's work rules state, from a date (BC41, ADR 0063), as an administrator
 * recorded them (`GET /working-time/work-rules`). Worked out in the browser: planned shifts are
 * checked against the days, the daily window, the daily maximum and the weekly maximum the work
 * rules state (Work Rules Act, art. 6, § 1, 1°, as replaced by the Act of 18 May 2026). Advice
 * only: nothing here refuses a shift or a publication, judges the work rules or decides a
 * derogation. With nothing recorded, no note is made.
 */
import type { Api } from '../api/api';
import type { Arrangement } from './working-time';
import { shiftDays } from './today';

export interface DayWindow {
  readonly day: number;
  readonly windowStart: string;
  readonly windowEnd: string;
}

export interface WorkRulesFramework {
  /** ISO weekdays, 1 Monday to 7 Sunday. */
  readonly days: readonly number[];
  readonly windowStart: string;
  readonly windowEnd: string;
  /** Days with another window; absent from an older server. */
  readonly dayWindows?: readonly DayWindow[];
  readonly minDailyMinutes: number | null;
  readonly maxDailyMinutes: number | null;
  readonly normalWeeklyMinutes: number | null;
  readonly maxWeeklyMinutes: number | null;
}

export interface WorkRulesHours {
  readonly id: string;
  readonly startsOn: string;
  /** Null: from this date the company states no hours in Flie. */
  readonly hours: WorkRulesFramework | null;
  readonly reference: string | null;
}

/** The value in force on a day: the latest one starting on or before it. */
export function workRulesOn(
  values: readonly WorkRulesHours[],
  date: string,
): WorkRulesHours | null {
  let found: WorkRulesHours | null = null;
  for (const value of values)
    if (value.startsOn <= date && (found === null || value.startsOn > found.startsOn))
      found = value;
  return found;
}

/** The hours in force on a day, or null when none are stated. */
export const hoursOn = (
  values: readonly WorkRulesHours[],
  date: string,
): WorkRulesFramework | null => workRulesOn(values, date)?.hours ?? null;

/** ISO weekday of a local date: 1 Monday to 7 Sunday. */
export function isoWeekday(date: string): number {
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  return day === 0 ? 7 : day;
}

/** The window that counts on a weekday: its own, or the general one. */
export const windowOn = (
  hours: WorkRulesFramework,
  day: number,
): Pick<DayWindow, 'windowStart' | 'windowEnd'> =>
  hours.dayWindows?.find((window) => window.day === day) ?? hours;

/** Hours as the form shows them: whole hours bare, otherwise hours and minutes. */
export function hoursLabel(minutes: number): string {
  const whole = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? String(whole) : `${String(whole)}:${String(rest).padStart(2, '0')}`;
}

/** The weekday's name in the reader's language; 1 is Monday. */
export function weekdayName(locale: string, day: number): string {
  // 4 January 1970 was a Sunday, so 5 January was a Monday.
  return new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(1970, 0, 4 + day)),
  );
}

const minutesOf = (time: string): number => {
  const [hours = '0', minutes = '0'] = time.split(':');
  return Number(hours) * 60 + Number(minutes);
};

/** A planned shift as the Plan page holds it. Shifts start and end on the same day. */
export interface PlannedShift {
  readonly id: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

export type WorkRulesNote =
  | {
      readonly kind: 'day';
      readonly workerId: string;
      readonly workerName: string;
      readonly date: string;
      readonly shiftId: string;
      readonly startsAt: string;
      readonly endsAt: string;
    }
  | {
      readonly kind: 'early';
      readonly workerId: string;
      readonly workerName: string;
      readonly date: string;
      readonly shiftId: string;
      readonly startsAt: string;
      readonly endsAt: string;
      readonly limit: string;
    }
  | {
      readonly kind: 'late';
      readonly workerId: string;
      readonly workerName: string;
      readonly date: string;
      readonly shiftId: string;
      readonly startsAt: string;
      readonly endsAt: string;
      readonly limit: string;
    }
  | {
      /** Planned time on a day above the stated maximum, or below the stated minimum. */
      readonly kind: 'daily-max' | 'daily-min';
      readonly workerId: string;
      readonly workerName: string;
      readonly date: string;
      readonly minutes: number;
      readonly limitMinutes: number;
    }
  | {
      readonly kind: 'weekly-max';
      readonly workerId: string;
      readonly workerName: string;
      /** The Monday of the week. */
      readonly date: string;
      readonly minutes: number;
      readonly limitMinutes: number;
    };

/** The daily minimum on a weekday, never more than a shorter window of its own allows. */
function dailyMinimum(hours: WorkRulesFramework, day: number): number | null {
  if (hours.minDailyMinutes === null) return null;
  const own = hours.dayWindows?.find((window) => window.day === day);
  return own === undefined
    ? hours.minDailyMinutes
    : Math.min(hours.minDailyMinutes, minutesOf(own.windowEnd) - minutesOf(own.windowStart));
}

/**
 * The notes on one plan week, from its Monday. Each shift is checked against the hours in force
 * on its day: a day the work rules leave out, a start before or an end after the daily window.
 * Each worker's planned time on a day is checked against the daily maximum and minimum, and the week's
 * against the weekly maximum in force on the Monday (or, if none, on the first planned day).
 * Planned time runs from a shift's start to its end: the plan holds no breaks. Notes come in
 * order of worker name, date and start.
 */
export function planWeekNotes(
  values: readonly WorkRulesHours[],
  monday: string,
  shifts: readonly PlannedShift[],
): WorkRulesNote[] {
  const sunday = shiftDays(monday, 6);
  const week = shifts
    .filter((s) => s.date >= monday && s.date <= sunday)
    .sort(
      (a, b) =>
        a.workerName.localeCompare(b.workerName) ||
        a.workerId.localeCompare(b.workerId) ||
        a.date.localeCompare(b.date) ||
        a.startsAt.localeCompare(b.startsAt),
    );
  const notes: WorkRulesNote[] = [];
  const perDay = new Map<string, { shift: PlannedShift; minutes: number }>();
  const perWeek = new Map<string, { shift: PlannedShift; minutes: number }>();
  for (const shift of week) {
    const minutes = minutesOf(shift.endsAt) - minutesOf(shift.startsAt);
    const dayKey = `${shift.workerId}|${shift.date}`;
    const day = perDay.get(dayKey);
    perDay.set(dayKey, { shift: day?.shift ?? shift, minutes: (day?.minutes ?? 0) + minutes });
    const worker = perWeek.get(shift.workerId);
    perWeek.set(shift.workerId, {
      shift: worker?.shift ?? shift,
      minutes: (worker?.minutes ?? 0) + minutes,
    });
    const hours = hoursOn(values, shift.date);
    if (hours === null) continue;
    const base = {
      workerId: shift.workerId,
      workerName: shift.workerName,
      date: shift.date,
      shiftId: shift.id,
      startsAt: shift.startsAt,
      endsAt: shift.endsAt,
    };
    const window = windowOn(hours, isoWeekday(shift.date));
    if (!hours.days.includes(isoWeekday(shift.date))) notes.push({ kind: 'day', ...base });
    if (shift.startsAt < window.windowStart)
      notes.push({ kind: 'early', ...base, limit: window.windowStart });
    if (shift.endsAt > window.windowEnd)
      notes.push({ kind: 'late', ...base, limit: window.windowEnd });
  }
  for (const { shift, minutes } of perDay.values()) {
    const hours = hoursOn(values, shift.date);
    const above = hours?.maxDailyMinutes ?? null;
    const below = hours === null ? null : dailyMinimum(hours, isoWeekday(shift.date));
    const kind =
      above !== null && minutes > above
        ? 'daily-max'
        : below !== null && minutes < below
          ? 'daily-min'
          : null;
    const limit = kind === 'daily-max' ? above : below;
    if (kind !== null && limit !== null)
      notes.push({
        kind,
        workerId: shift.workerId,
        workerName: shift.workerName,
        date: shift.date,
        minutes,
        limitMinutes: limit,
      });
  }
  for (const { shift, minutes } of perWeek.values()) {
    const hours = hoursOn(values, monday) ?? hoursOn(values, shift.date);
    const limit = hours?.maxWeeklyMinutes ?? null;
    if (limit !== null && minutes > limit)
      notes.push({
        kind: 'weekly-max',
        workerId: shift.workerId,
        workerName: shift.workerName,
        date: monday,
        minutes,
        limitMinutes: limit,
      });
  }
  const order = {
    day: 0,
    early: 1,
    late: 2,
    'daily-max': 3,
    'daily-min': 4,
    'weekly-max': 5,
  } as const;
  return notes.sort(
    (a, b) =>
      a.workerName.localeCompare(b.workerName) ||
      a.workerId.localeCompare(b.workerId) ||
      (a.kind === 'weekly-max' ? 1 : 0) - (b.kind === 'weekly-max' ? 1 : 0) ||
      a.date.localeCompare(b.date) ||
      order[a.kind] - order[b.kind],
  );
}

/** Whether any day of the week has hours in force, so the Plan page shows its section. */
export const hoursInWeek = (values: readonly WorkRulesHours[], monday: string): boolean =>
  [0, 1, 2, 3, 4, 5, 6].some((offset) => hoursOn(values, shiftDays(monday, offset)) !== null);

/** Art. 19 of the Labour Act: the company-week note of BC22 is for a normal week below 40 hours. */
const LABOUR_ACT_WEEK_MINUTES = 40 * 60;

/**
 * The work rules' normal weekly hours as the company's normal week for the working-time notes
 * (BC22, ADR 0044): one 'normal-week' arrangement per value that states normal weekly hours below
 * 40, running until the next value starts. Like any arrangement, the latest-starting one wins.
 */
export function normalWeekFromWorkRules(values: readonly WorkRulesHours[]): Arrangement[] {
  const sorted = [...values].sort((a, b) => a.startsOn.localeCompare(b.startsOn));
  const out: Arrangement[] = [];
  sorted.forEach((value, index) => {
    const weekly = value.hours?.normalWeeklyMinutes ?? null;
    if (weekly === null || weekly >= LABOUR_ACT_WEEK_MINUTES) return;
    const next = sorted[index + 1];
    out.push({
      id: `work-rules-${value.id}`,
      kind: 'normal-week',
      workerId: null,
      startsOn: value.startsOn,
      endsOn: next === undefined ? null : shiftDays(next.startsOn, -1),
      weeklyMinutes: weekly,
      reference: value.reference,
    });
  });
  return out;
}

/**
 * The company's working-time arrangements with the work rules' normal week added (BC22 and BC41).
 * A failure to read the arrangements is the caller's; without the work rules' hours (an older
 * server, a role that reads none) the arrangements come alone.
 */
export async function arrangementsWithWorkRules(api: Pick<Api, 'get'>): Promise<Arrangement[]> {
  const [{ arrangements }, workRules] = await Promise.all([
    api.get<{ arrangements: Arrangement[] }>('/working-time/arrangements'),
    api
      .get<{ workRules: WorkRulesHours[] }>('/working-time/work-rules')
      .then((body) => body.workRules)
      .catch(() => [] as WorkRulesHours[]),
  ]);
  return [...arrangements, ...normalWeekFromWorkRules(workRules)];
}
