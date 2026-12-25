import { shiftDays } from '../shared/today';
import { NORMAL_DAY_MS, type WeekTotals } from '../shared/working-time';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

/** Typed hours ("12", "12,5", "12.5" or "12:30") in milliseconds; null when it is not a time. */
export function parseHours(text: string): number | null {
  const value = text.trim();
  const clock = /^(\d{1,4}):([0-5]\d)$/.exec(value);
  if (clock !== null) return (Number(clock[1]) * 60 + Number(clock[2])) * 60_000;
  return /^\d{1,4}([.,]\d{1,2})?$/.test(value)
    ? Math.round(Number(value.replace(',', '.')) * 60) * 60_000
    : null;
}

/** Hours in words, such as 12:30. */
export function clockHours(ms: number): string {
  const minutes = Math.round(ms / 60_000);
  return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
}

export interface RestLeft {
  readonly leftMs: number;
  /** Full rest days of 8 hours in it (Labour Act, art. 26bis § 3). */
  readonly days: number;
  /** What stays below a full day. */
  readonly remainderMs: number;
}

/**
 * Hours above the limits that no rest answers yet, from what the office typed; never below nothing.
 * A sum, not what the law requires: the law tests the average over the whole period.
 */
export function restLeft(aboveMs: number, noRestMs: number, daysGiven: number): RestLeft {
  const leftMs = Math.max(0, aboveMs - noRestMs - daysGiven * NORMAL_DAY_MS);
  const days = Math.floor(leftMs / NORMAL_DAY_MS);
  return { leftMs, days, remainderMs: leftMs - days * NORMAL_DAY_MS };
}

/** The last complete Sunday before today, or the period's end once that is past. */
export function countedUntil(from: string, to: string, today: string): string | null {
  if (today > to) return to;
  const weekday = (new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7;
  const sunday = shiftDays(today, -weekday - 1);
  return sunday < from ? null : sunday;
}

/** The first day with recorded time from a date on; null when there is none. */
export function firstRecorded(
  weeks: readonly WeekTotals[],
  workerId: string,
  from: string,
): string | null {
  const dates = weeks.flatMap(({ monday, rows }) =>
    rows
      .filter((row) => row.workerId === workerId)
      .flatMap((row) => row.dailyMs.flatMap((ms, day) => (ms > 0 ? [shiftDays(monday, day)] : []))),
  );
  return dates.filter((date) => date >= from).sort()[0] ?? null;
}

/** Everything recorded for a worker between two dates, both included. */
export function recordedMs(
  weeks: readonly WeekTotals[],
  workerId: string,
  from: string,
  to: string,
): number {
  return weeks.reduce(
    (total, { monday, rows }) =>
      rows
        .filter((row) => row.workerId === workerId)
        .reduce(
          (sum, row) =>
            row.dailyMs.reduce((all, ms, day) => {
              const date = shiftDays(monday, day);
              return date >= from && date <= to ? all + ms : all;
            }, sum),
          total,
        ),
    0,
  );
}

/** Weeks between two dates, both included; a part of a week counts by its days (Flie's choice). */
export const weeksBetween = (from: string, to: string): number =>
  (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`) + DAY) / (7 * DAY);

/** Hours above the average so far; negative when below it (Labour Act, art. 26bis § 1bis). */
export const aboveAverage = (input: {
  readonly recordedMs: number;
  readonly leftOutMs: number;
  readonly averageMs: number;
  readonly weeks: number;
}): number =>
  Math.round((input.recordedMs - input.leftOutMs - input.averageMs * input.weeks) / 60_000) *
  60_000;
