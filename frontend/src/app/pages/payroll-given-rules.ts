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
