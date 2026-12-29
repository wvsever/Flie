/**
 * Comparing agency invoices with approved hours, on the administrator's device (BC15, ADR 0038).
 * The server keeps the typed lines, the decisions and the approved figures; this only reads them
 * and works out what to show. The approved minutes are rounded once, as the server and the
 * payroll file round them (ADR 0023), so the figure shown is the figure a decision names.
 */
import type { AgencyInvoiceLine, Employer, Engagement, Worker } from '../api/models';
import type { PayrollWeek, PayrollWorker } from '../shared/payroll';
import { monthsAfter } from '../shared/privacy-log';
import { shiftDays } from '../shared/today';

/** A week holds at most 7 × 24 hours, as the server checks. */
export const WEEK_MINUTES = 7 * 24 * 60;

export type Approval = 'approved' | 'not-approved' | 'no-time';

export interface AgencyRow {
  readonly worker: Worker;
  readonly engagement: Engagement;
  readonly line: AgencyInvoiceLine | null;
  readonly approval: Approval;
  /** Whole minutes approved on the agency's days, or null while the week is not approved. */
  readonly approvedMinutes: number | null;
  /** The whole week's approved minutes, when some were worked on days that are not the agency's. */
  readonly weekMinutes: number | null;
  /**
   * Invoiced minus approved, in minutes: positive when the agency invoices more than was approved.
   * Null without a line; with no approved week, the whole invoiced figure.
   */
  readonly difference: number | null;
  /** The line was decided against another approved figure than the one approved now. */
  readonly decidedOnOther: boolean;
}

export interface AgencySection {
  readonly agency: Employer;
  readonly rows: readonly AgencyRow[];
}

/** Whether an engagement covers any day of the week that starts on `monday`. */
export function engagedDuring(engagement: Engagement, monday: string): boolean {
  const sunday = shiftDays(monday, 6);
  return (
    engagement.startsOn <= sunday && (engagement.endsOn === null || engagement.endsOn >= monday)
  );
}

/**
 * The approved minutes on the days these engagements, all with one agency, cover, as the server
 * works them out: in a mixed week the agency invoices its own days only.
 */
export function agencyMinutes(
  engagements: readonly Pick<Engagement, 'startsOn' | 'endsOn'>[],
  monday: string,
  approved: Pick<PayrollWorker, 'dailyMs' | 'totalMs'>,
): number {
  const covered = [0, 1, 2, 3, 4, 5, 6].filter((day) => {
    const date = shiftDays(monday, day);
    return engagements.some(
      ({ startsOn, endsOn }) => startsOn <= date && (endsOn === null || endsOn >= date),
    );
  });
  return Math.round(
    (covered.length === 7
      ? (approved.totalMs ?? 0)
      : covered.reduce((sum, day) => sum + (approved.dailyMs?.[day] ?? 0), 0)) / 60_000,
  );
}

/**
 * Per agency, every worker it engaged during the week, ended engagements included, with the
 * invoice line, the approved minutes and the difference. Agencies without workers that week
 * still show, so the office sees there is nothing to check.
 */
export function agencySections(
  monday: string,
  employers: readonly Employer[],
  workers: readonly Worker[],
  lines: readonly AgencyInvoiceLine[],
  payroll: PayrollWeek | null,
): AgencySection[] {
  const approvals = new Map((payroll?.workers ?? []).map((worker) => [worker.workerId, worker]));
  return employers
    .filter((employer) => employer.temporaryAgency && !employer.ownCompany)
    .map((agency) => ({
      agency,
      rows: workers
        .flatMap((worker) => {
          const engagements = worker.engagements
            .filter(
              (candidate) => candidate.employerId === agency.id && engagedDuring(candidate, monday),
            )
            .sort((a, b) => a.startsOn.localeCompare(b.startsOn));
          // The latest one says whether the worker is still engaged.
          const engagement = engagements.at(-1);
          if (engagement === undefined) return [];
          const line =
            lines.find((item) => item.employerId === agency.id && item.workerId === worker.id) ??
            null;
          const week = approvals.get(worker.id);
          const approval: Approval = week?.timesheet ?? 'no-time';
          const approvedMinutes =
            approval === 'approved' && week !== undefined
              ? agencyMinutes(engagements, monday, week)
              : null;
          const total = Math.round((week?.totalMs ?? 0) / 60_000);
          return [
            {
              worker,
              engagement,
              line,
              approval,
              approvedMinutes,
              weekMinutes: approvedMinutes === null || approvedMinutes === total ? null : total,
              difference: line === null ? null : line.invoicedMinutes - (approvedMinutes ?? 0),
              decidedOnOther:
                line !== null &&
                line.decision !== 'open' &&
                line.decidedApprovedMinutes !== approvedMinutes,
            },
          ];
        })
        .sort((a, b) => a.worker.displayName.localeCompare(b.worker.displayName)),
    }))
    .sort((a, b) => a.agency.displayName.localeCompare(b.agency.displayName));
}

export type AgencyNote =
  | { readonly kind: 'one-day'; readonly date: string }
  | { readonly kind: 'six-months'; readonly since: string; readonly date: string }
  | { readonly kind: 'former'; readonly date: string };

/**
 * What the recorded engagements say about the limits of the PC 124 agreement on agency work of
 * 4 December 2014, for the time with agencies that runs in this week: a single day (art. 11, first
 * paragraph), more than six months without a break (second paragraph, only for a temporary
 * increase in work) and somebody who left the company in the twelve months before (art. 13, only
 * after a dismissal). Flie knows neither the case nor why someone left, so these are questions.
 */
export function agencyNotes(
  worker: Pick<Worker, 'engagements'>,
  employers: readonly Employer[],
  monday: string,
): AgencyNote[] {
  const ids = (test: (employer: Employer) => boolean): Set<string> =>
    new Set(employers.filter(test).map((employer) => employer.id));
  const agencies = ids((employer) => employer.temporaryAgency && !employer.ownCompany);
  const own = ids((employer) => employer.ownCompany);
  // Engagements that follow each other without a day between them are one stay.
  const stays: { from: string; to: string | null }[] = [];
  for (const { startsOn, endsOn } of worker.engagements
    .filter((one) => agencies.has(one.employerId))
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn))) {
    const last = stays.at(-1);
    if (last !== undefined && (last.to === null || startsOn <= shiftDays(last.to, 1))) {
      if (last.to !== null && (endsOn === null || endsOn > last.to)) last.to = endsOn;
    } else stays.push({ from: startsOn, to: endsOn });
  }
  const sunday = shiftDays(monday, 6);
  return stays
    .filter(({ from, to }) => from <= sunday && (to === null || to >= monday))
    .flatMap(({ from, to }) => {
      const notes: AgencyNote[] = [];
      if (to === from) notes.push({ kind: 'one-day', date: from });
      const limit = monthsAfter(from, 6);
      if (limit <= (to === null || to > sunday ? sunday : to))
        notes.push({ kind: 'six-months', since: from, date: shiftDays(limit, -1) });
      const left = worker.engagements
        .filter((one) => own.has(one.employerId) && one.endsOn !== null && one.endsOn < from)
        .map((one) => one.endsOn ?? '')
        .sort()
        .at(-1);
      if (left !== undefined && monthsAfter(left, 12) >= from)
        notes.push({ kind: 'former', date: left });
      return notes;
    });
}

/** Lines with a difference that nobody has decided on yet. */
export function openDifferences(sections: readonly AgencySection[]): number {
  return sections
    .flatMap((section) => section.rows)
    .filter((row) => row.line?.decision === 'open' && row.difference !== 0).length;
}

/**
 * Hours as an invoice prints them, to whole minutes: "40", "38,5", "38.25" or "37:30". Null for
 * anything else, or more than a week holds.
 */
export function parseHours(text: string): number | null {
  const value = text.trim();
  let minutes: number;
  const clock = /^(\d{1,3}):([0-5]\d)$/.exec(value);
  if (clock !== null) {
    minutes = Number(clock[1]) * 60 + Number(clock[2]);
  } else if (/^\d{1,3}([.,]\d{1,2})?$/.test(value)) {
    minutes = Math.round(Number(value.replace(',', '.')) * 60);
  } else {
    return null;
  }
  return minutes <= WEEK_MINUTES ? minutes : null;
}
