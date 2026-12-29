/**
 * The mark that an approved week was given to payroll (BC53, ADR 0199): which approvals a file
 * holds and which weeks of a worker still have no mark. Pure functions.
 */
import {
  buildPayrollFile,
  type PayPeriod,
  type PayrollLine,
  type PayrollWeek,
} from '../shared/payroll';
import { shiftDays } from '../shared/today';

/** One approved week of one worker, named as the server names it. */
export interface GivenApproval {
  readonly workerId: string;
  readonly weekStart: string;
  readonly approvedAt: string;
}

export interface GivenWeek {
  readonly workerId: string;
  readonly weekStart: string;
  /** Null while the week is reopened. */
  readonly approvedAt: string | null;
  readonly givenAt: string | null;
  /** The last mark on an approval that was reopened since. */
  readonly givenBefore: string | null;
}

export type LaterChange = 'wage-category' | 'travel-day' | 'supplement-hours' | 'leave';

/** A marked week of which something changed after the mark. */
export interface ChangedWeek extends GivenApproval {
  readonly givenAt: string;
  readonly kinds: readonly LaterChange[];
}

export interface ChangedWorker {
  readonly workerId: string;
  /** Oldest first. */
  readonly weeks: readonly ChangedWeek[];
  readonly kinds: readonly LaterChange[];
}

/** The changed weeks per worker, so one retroactive wage category is one line. */
export function changedByWorker(weeks: readonly ChangedWeek[]): ChangedWorker[] {
  return [...new Set(weeks.map((week) => week.workerId))].map((workerId) => {
    const own = weeks
      .filter((week) => week.workerId === workerId)
      .sort((a, b) => a.weekStart.localeCompare(b.weekStart));
    return { workerId, weeks: own, kinds: [...new Set(own.flatMap((week) => week.kinds))].sort() };
  });
}

export interface PayrollGiven {
  /** The earliest week marked for anyone; null while the company does not use the mark. */
  readonly since: string | null;
  readonly weeks: readonly GivenWeek[];
}

/** The approved weeks with a line in the week's file. Leave alone has no approved week to mark. */
export function givenOfWeek(
  week: PayrollWeek,
  lines: readonly Pick<PayrollLine, 'workerId'>[],
): GivenApproval[] {
  const inFile = new Set(lines.map((line) => line.workerId));
  return week.workers.flatMap(({ workerId, timesheet, approvedAt }) =>
    timesheet === 'approved' && approvedAt !== null && inFile.has(workerId)
      ? [{ workerId, weekStart: week.week, approvedAt }]
      : [],
  );
}

/**
 * The approvals of the weeks whose Sunday lies in the period: with this file payroll has the whole
 * week. A week that runs on after the period is marked with the next file.
 */
export function weeksEndingIn(period: PayPeriod, weeks: readonly PayrollWeek[]): GivenApproval[] {
  return weeks
    .filter((week) => {
      const sunday = shiftDays(week.week, 6);
      return sunday >= period.from && sunday <= period.to;
    })
    .flatMap((week) => givenOfWeek(week, buildPayrollFile(week).lines));
}

/**
 * The Mondays of a worker's approved weeks without the mark, from the first week the company
 * marked for anyone: before that, no mark says nothing.
 */
export function notGiven(since: string | null, weeks: readonly GivenWeek[]): string[] {
  if (since === null) return [];
  return weeks
    .filter((week) => week.weekStart >= since && week.approvedAt !== null && week.givenAt === null)
    .map((week) => week.weekStart);
}
