/**
 * Temporary agency workers and agency invoices (BC15, ADR 0038). An administrator types, per
 * agency and ISO week, the hours each worker's line on the agency's invoice lists; the office
 * compares them with the approved hours and accepts or disputes each line with a note. Flie keeps
 * an invoice reference, never a copy of the invoice, and receives nothing from the agency.
 * Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { addDays } from './timesheets';

/** A week holds at most 7 × 24 hours. */
export const WEEK_MINUTES = 7 * 24 * 60;
export const DECISIONS = ['open', 'accepted', 'disputed'] as const;
export type Decision = (typeof DECISIONS)[number];

export interface AgencyInvoiceLine {
  /** Chosen by the browser, so a repeated request is recognised. */
  readonly id: string;
  /** The agency: an employer marked as a temporary work agency. */
  readonly employerId: string;
  readonly weekStart: LocalDate;
  readonly workerId: string;
  /** The agency's invoice number or another reference, as printed; never a copy of the invoice. */
  readonly invoiceReference: string;
  /** The hours the invoice lists for this worker and week, in whole minutes. */
  readonly invoicedMinutes: number;
  readonly decision: Decision;
  readonly decisionNote: string | null;
  /**
   * The approved minutes on the agency's days that the office compared with when it decided,
   * worked out by the server from the approval snapshot; null when the week had no approved time.
   */
  readonly decidedApprovedMinutes: number | null;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly withdrawnAt: string | null;
  readonly version: number;
}

export type Problem = { readonly field: string; readonly reason: string };
type Read<T> = ({ readonly ok: true } & T) | ({ readonly ok: false } & Problem);

const bad = (field: string, reason: string): { ok: false } & Problem => ({
  ok: false,
  field,
  reason,
});

/** One line of text, trimmed and with runs of white space made one space. */
function oneLine(raw: unknown, max: number): string | null | undefined {
  if (raw === null || raw === undefined || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
}

export function readReference(raw: unknown): Read<{ readonly value: string }> {
  const value = oneLine(raw, 40);
  return value === undefined || value === null
    ? bad('invoiceReference', value === null ? 'required' : 'length')
    : { ok: true, value };
}

export function readMinutes(raw: unknown): Read<{ readonly value: number }> {
  return typeof raw === 'number' && Number.isInteger(raw) && raw >= 0 && raw <= WEEK_MINUTES
    ? { ok: true, value: raw }
    : bad('invoicedMinutes', 'range');
}

/**
 * Reads a decision. A dispute needs a note of at least 3 characters, so the agency can be told
 * why; an acceptance may carry one. `approvedMinutes` is what the office saw approved: a whole
 * number of minutes, or null when nothing was approved.
 */
export function readDecision(body: Readonly<Record<string, unknown>>): Read<{
  readonly decision: Exclude<Decision, 'open'>;
  readonly note: string | null;
  readonly approvedMinutes: number | null;
}> {
  const decision = body['decision'];
  if (decision !== 'accepted' && decision !== 'disputed')
    return bad('decision', 'unknown-decision');
  const note = oneLine(body['note'], 300);
  if (note === undefined) return bad('note', 'length');
  if (decision === 'disputed' && (note === null || note.length < 3)) return bad('note', 'required');
  const approved = body['approvedMinutes'];
  if (
    approved !== null &&
    !(typeof approved === 'number' && Number.isInteger(approved) && approved >= 0)
  )
    return bad('approvedMinutes', 'required');
  return { ok: true, decision, note, approvedMinutes: approved };
}

/**
 * The approved minutes of a week, from its approval snapshot's milliseconds: rounded once to whole
 * minutes, as the T3 export's `total_minutes` and the payroll file do (ADR 0008, ADR 0023).
 */
export function approvedMinutes(totalMs: number): number {
  return Math.round(totalMs / 60_000);
}

/** Whether an engagement, inclusive of both days, covers any day of the week starting on Monday. */
export function engagedDuring(
  engagement: { readonly startsOn: LocalDate; readonly endsOn: LocalDate | null },
  monday: LocalDate,
  sunday: LocalDate,
): boolean {
  return (
    engagement.startsOn <= sunday && (engagement.endsOn === null || engagement.endsOn >= monday)
  );
}

/**
 * The approved minutes on the days of the week that these engagements, all with one agency, cover:
 * in a mixed week the agency invoices its own days only. A fully covered week is its total.
 * Rounded once, after adding up, as above.
 */
export function agencyMinutes(
  engagements: readonly { readonly startsOn: LocalDate; readonly endsOn: LocalDate | null }[],
  monday: LocalDate,
  approved: { readonly dailyMs?: readonly number[]; readonly totalMs?: number },
): number {
  const covered = [0, 1, 2, 3, 4, 5, 6].filter((day) => {
    const date = addDays(monday, day);
    return engagements.some((engagement) => engagedDuring(engagement, date, date));
  });
  return approvedMinutes(
    covered.length === 7
      ? (approved.totalMs ?? 0)
      : covered.reduce((sum, day) => sum + (approved.dailyMs?.[day] ?? 0), 0),
  );
}

/**
 * Whether a repeated decision is the one already stored: the version moved on by exactly one and
 * everything asked for is what is there.
 */
export function sameDecision(
  stored: AgencyInvoiceLine,
  basedOnVersion: number,
  asked: {
    readonly decision: Decision;
    readonly note: string | null;
    readonly approvedMinutes: number | null;
  },
): boolean {
  return (
    stored.version === basedOnVersion + 1 &&
    stored.decision === asked.decision &&
    stored.decisionNote === asked.note &&
    stored.decidedApprovedMinutes === asked.approvedMinutes
  );
}
