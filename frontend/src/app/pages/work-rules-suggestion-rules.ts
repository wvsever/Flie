/**
 * The framework the plan of the last six months fits (BC41, ADR 0063 amendment of 23 December
 * 2026), worked out in the browser: a start for the office's form, never what the work rules say
 * or allow. Planned time runs from a shift's start to its end, as in the Plan page's notes.
 */
import { isoWeekday, type PlannedShift } from '../shared/work-rules';
import { mondayOf, shiftDays } from '../shared/today';

export type PastShift = Pick<PlannedShift, 'workerId' | 'date' | 'startsAt' | 'endsAt'>;

export interface SuggestedFramework {
  readonly shifts: number;
  /** Each ISO weekday with a shift and how many it has, so one odd Saturday stands out. */
  readonly days: readonly { readonly day: number; readonly shifts: number }[];
  readonly windowStart: string;
  readonly windowEnd: string;
  /** Per person and day, and per person and week, in minutes rounded outwards to a quarter. */
  readonly minDailyMinutes: number;
  readonly maxDailyMinutes: number;
  readonly maxWeeklyMinutes: number;
}

const WEEKS = 26;
/** The days one request for the plan may cover, both ends included. */
const DAYS_PER_READ = 63;
const QUARTER = 15;

/** The 26 whole weeks before this one, in ranges the plan can be read in. */
export function pastRanges(today: string): { readonly from: string; readonly to: string }[] {
  const end = shiftDays(mondayOf(today), -1);
  const ranges: { from: string; to: string }[] = [];
  for (
    let from = shiftDays(end, 1 - WEEKS * 7);
    from <= end;
    from = shiftDays(from, DAYS_PER_READ)
  ) {
    const to = shiftDays(from, DAYS_PER_READ - 1);
    ranges.push({ from, to: to < end ? to : end });
  }
  return ranges;
}

const minutesOf = (time: string): number => {
  const [hours = '0', minutes = '0'] = time.split(':');
  return Number(hours) * 60 + Number(minutes);
};

/** The narrowest framework all these shifts fit; null without a shift. */
export function suggestFramework(shifts: readonly PastShift[]): SuggestedFramework | null {
  const [first] = shifts;
  if (first === undefined) return null;
  let windowStart = first.startsAt;
  let windowEnd = first.endsAt;
  const weekdays = new Map<number, number>();
  const daily = new Map<string, number>();
  const weekly = new Map<string, number>();
  const add = <K>(totals: Map<K, number>, key: K, amount: number): void => {
    totals.set(key, (totals.get(key) ?? 0) + amount);
  };
  for (const shift of shifts) {
    if (shift.startsAt < windowStart) windowStart = shift.startsAt;
    if (shift.endsAt > windowEnd) windowEnd = shift.endsAt;
    const minutes = minutesOf(shift.endsAt) - minutesOf(shift.startsAt);
    add(weekdays, isoWeekday(shift.date), 1);
    add(daily, `${shift.workerId}|${shift.date}`, minutes);
    add(weekly, `${shift.workerId}|${mondayOf(shift.date)}`, minutes);
  }
  const most = (totals: Map<string, number>): number =>
    Math.ceil(Math.max(...totals.values()) / QUARTER) * QUARTER;
  return {
    shifts: shifts.length,
    days: [...weekdays]
      .map(([day, count]) => ({ day, shifts: count }))
      .sort((a, b) => a.day - b.day),
    windowStart,
    windowEnd,
    minDailyMinutes: Math.max(QUARTER, Math.floor(Math.min(...daily.values()) / QUARTER) * QUARTER),
    maxDailyMinutes: most(daily),
    maxWeeklyMinutes: most(weekly),
  };
}
