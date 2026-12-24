/**
 * Holiday days taken and left (BC71, ADR 0142), counted in the browser from what the office typed,
 * the approved holiday requests and the company calendar. Flie works out no entitlement: it knows
 * no status, working pattern or earned days, so the count is for a five-day week, Monday to Friday,
 * and the office corrects it. All amounts are half days. Pure functions.
 */
import { isWholeDay, type RequestDay } from '../shared/absences';
import type { DayOff } from '../shared/calendar';
import { notHolidayDayOn } from '../shared/holiday-days';
import { shiftDays } from '../shared/today';
import { weekday } from './economic-unemployment-rules';

export interface LeaveAllowance {
  readonly workerId: string;
  readonly year: number;
  readonly halfDays: number;
  readonly correctionHalfDays: number;
}

export interface OwnEngagement {
  readonly workerId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
}

export interface LeaveYear {
  readonly enabled: boolean;
  readonly year: number;
  readonly allowances: readonly (LeaveAllowance & {
    readonly id: string;
    readonly version: number;
  })[];
  readonly holidays: readonly {
    readonly workerId: string;
    readonly days: readonly Pick<RequestDay, 'date' | 'startsAt' | 'endsAt'>[];
  }[];
  readonly engagements: readonly OwnEngagement[];
}

export interface LeaveCount {
  /** Approved holiday on a day that would be worked. */
  readonly approved: number;
  /** Closure days of the building holiday on top of that, while the worker is engaged. */
  readonly closure: number;
  /** What is left of the typed days; null while none are typed. Below zero when more is taken. */
  readonly left: number | null;
}

const engagedOn = (engagements: readonly OwnEngagement[], date: string): boolean =>
  engagements.some(({ startsOn, endsOn }) => startsOn <= date && (endsOn ?? date) >= date);

export function leaveCount(
  workerId: string,
  read: LeaveYear,
  daysOff: readonly DayOff[],
): LeaveCount {
  const [from, to] = [`${read.year}-01-01`, `${read.year}-12-31`];
  const counts = (date: string): boolean =>
    weekday(date) !== 0 && weekday(date) !== 6 && notHolidayDayOn(daysOff, date) === null;
  const taken = new Map<string, number>();
  for (const request of read.holidays)
    if (request.workerId === workerId)
      for (const day of request.days)
        if (day.date >= from && day.date <= to && counts(day.date))
          // A part of a day is half a day, and a day never counts for more than one.
          taken.set(day.date, Math.min(2, (taken.get(day.date) ?? 0) + (isWholeDay(day) ? 2 : 1)));
  const approved = [...taken.values()].reduce((sum, halves) => sum + halves, 0);

  const own = read.engagements.filter((engagement) => engagement.workerId === workerId);
  const closed = new Set<string>();
  for (const entry of daysOff)
    if (entry.kind === 'building-holiday')
      for (
        let date = entry.startsOn < from ? from : entry.startsOn;
        date <= entry.endsOn && date <= to;
        date = shiftDays(date, 1)
      )
        if (counts(date) && engagedOn(own, date)) closed.add(date);
  // A closure inside approved leave is counted once.
  const closure = [...closed].reduce((sum, date) => sum + 2 - (taken.get(date) ?? 0), 0);

  const typed = read.allowances.find((one) => one.workerId === workerId && one.year === read.year);
  return {
    approved,
    closure,
    left:
      typed === undefined ? null : typed.halfDays - typed.correctionHalfDays - approved - closure,
  };
}

/** The day the worker's last engagement with the company ends, when it ends in the year. */
export function leavesOn(workerId: string, read: LeaveYear): string | null {
  const own = read.engagements.filter((engagement) => engagement.workerId === workerId);
  if (own.length === 0 || own.some(({ endsOn }) => endsOn === null)) return null;
  const last = own.reduce((day, { endsOn }) => ((endsOn ?? '') > day ? (endsOn ?? '') : day), '');
  return last <= `${read.year}-12-31` ? last : null;
}
