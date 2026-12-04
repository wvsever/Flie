/**
 * Comparing agency invoices with approved hours, on the administrator's device (BC15, ADR 0038).
 * The server keeps the typed lines, the decisions and the approved figures; this only reads them
 * and works out what to show. The approved minutes are rounded once, as the server and the
 * payroll file round them (ADR 0023), so the figure shown is the figure a decision names.
 */
import type { AgencyInvoiceLine, Employer, Engagement, Worker } from '../api/models';
import type { PayrollWeek } from '../shared/payroll';
import { shiftDays } from '../shared/today';

/** A week holds at most 7 × 24 hours, as the server checks. */
export const WEEK_MINUTES = 7 * 24 * 60;

export type Approval = 'approved' | 'not-approved' | 'no-time';

export interface AgencyRow {
  readonly worker: Worker;
  readonly engagement: Engagement;
  readonly line: AgencyInvoiceLine | null;
  readonly approval: Approval;
  /** Whole minutes approved, or null while the week is not approved. */
  readonly approvedMinutes: number | null;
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
          const engagement = worker.engagements.find(
            (candidate) => candidate.employerId === agency.id && engagedDuring(candidate, monday),
          );
          if (engagement === undefined) return [];
          const line =
            lines.find((item) => item.employerId === agency.id && item.workerId === worker.id) ??
            null;
          const week = approvals.get(worker.id);
          const approval: Approval = week?.timesheet ?? 'no-time';
          const approvedMinutes =
            approval === 'approved' ? Math.round((week?.totalMs ?? 0) / 60_000) : null;
          return [
            {
              worker,
              engagement,
              line,
              approval,
              approvedMinutes,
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
