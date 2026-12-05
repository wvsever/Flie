/**
 * Expense receipts by photo (BC14 first slice, ADR 0037). A worker records what they paid for
 * the company, with a photo of the receipt; a supervisor of the site or an administrator approves
 * or rejects it. Amounts are whole euro cents, so no floating point enters a cost. The category is
 * a label for the office only: Flie decides nothing about VAT or deductibility. Pure functions.
 */
import { isLocalDate, type LocalDate } from './dates';

export const EXPENSE_CATEGORIES = [
  'parking',
  'fuel',
  'toll',
  'public-transport',
  'small-material',
  'tools',
  'meal',
  'other',
] as const;
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export type ExpenseReceiptState = 'reserved' | 'submitted' | 'approved' | 'rejected';
export type ExpenseDecision = 'approve' | 'reject';

/** 100,000.00 euro: far above a receipt a crew pays on site, a guard against a typing slip. */
export const AMOUNT_MAX_CENTS = 10_000_000;
export const NOTE_MAX = 200;
export const REASON_MAX = 300;
/** A receipt may be recorded up to a year after the day it was paid, never for a later day. */
export const SPENT_ON_MAX_AGE_DAYS = 366;
/** Receipts waiting for a decision that one person may hold at once, so a phone cannot flood the review. */
export const OPEN_RECEIPTS_PER_PERSON = 50;

/**
 * How long a decided receipt and its photo are kept (ADR 0037 amendment of 5 December 2026): whole
 * years, counted to the end of a year from the year of the decision, as for time records (ADR 0012).
 * Seven by default: VAT Code art. 60, Economic Law Code art. III.86 and Income Tax Code art. 315
 * keep such documents seven years. Whether a receipt photo is such a document is for the company's
 * accountant; an administrator may save any period in the range, and nothing blocks.
 */
export const RECEIPT_YEARS_DEFAULT = 7;
export const RECEIPT_YEARS_RANGE = [1, 30] as const;

/** True for a whole number of years the administrator may choose for decided receipts. */
export function isReceiptYears(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= RECEIPT_YEARS_RANGE[0] &&
    value <= RECEIPT_YEARS_RANGE[1]
  );
}

const yearOf = (day: LocalDate): number => Number(day.slice(0, 4));
const padYear = (year: number): string => String(year).padStart(4, '0');

/** The last day a receipt decided on `decidedOn` is kept: 31 December, `years` years later. */
export function receiptKeptUntil(decidedOn: LocalDate, years: number): LocalDate {
  return `${padYear(yearOf(decidedOn) + years)}-12-31`;
}

/**
 * Receipts decided before this day, in the company's time zone, are past their period on `today`.
 * With seven years, on any day of 2034 that is 1 January 2027: a receipt of 2026 goes on 1 January 2034.
 */
export function receiptCutoffDay(today: LocalDate, years: number): LocalDate {
  return `${padYear(yearOf(today) - years)}-01-01`;
}

/**
 * Whether the nightly cleanup deletes this receipt on `today`: only a decided one, and only after
 * 31 December of the year `years` years after its decision. A waiting receipt is never deleted by
 * age. The store's query applies the same rule through `receiptCutoffDay`.
 */
export function receiptHasExpired(
  receipt: { readonly state: ExpenseReceiptState; readonly decidedOn: LocalDate | null },
  today: LocalDate,
  years: number,
): boolean {
  if (receipt.state !== 'approved' && receipt.state !== 'rejected') return false;
  if (receipt.decidedOn === null) return false;
  return receiptKeptUntil(receipt.decidedOn, years) < today;
}

export function isExpenseCategory(value: unknown): value is ExpenseCategory {
  return typeof value === 'string' && (EXPENSE_CATEGORIES as readonly string[]).includes(value);
}

export interface ReceiptDetails {
  readonly worksiteId: string;
  readonly workOrderId: string | null;
  readonly spentOn: LocalDate;
  readonly amountCents: number;
  readonly category: ExpenseCategory;
  readonly note: string | null;
}

export type DetailsProblem = { readonly field: string; readonly reason: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const daysBetween = (from: LocalDate, to: LocalDate): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

/** The receipt's details as typed, or the first field that is wrong. `today` is the company's day. */
export function readReceiptDetails(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
): ReceiptDetails | DetailsProblem {
  const worksiteId = body['worksiteId'];
  if (typeof worksiteId !== 'string' || !UUID.test(worksiteId))
    return { field: 'worksiteId', reason: 'uuid' };
  const workOrderId = body['workOrderId'] ?? null;
  if (workOrderId !== null && (typeof workOrderId !== 'string' || !UUID.test(workOrderId)))
    return { field: 'workOrderId', reason: 'uuid' };
  const spentOn = body['spentOn'];
  if (!isLocalDate(spentOn)) return { field: 'spentOn', reason: 'date' };
  if (spentOn > today) return { field: 'spentOn', reason: 'future' };
  if (daysBetween(spentOn, today) > SPENT_ON_MAX_AGE_DAYS)
    return { field: 'spentOn', reason: 'too-old' };
  const amount = body['amountCents'];
  if (
    typeof amount !== 'number' ||
    !Number.isInteger(amount) ||
    amount < 1 ||
    amount > AMOUNT_MAX_CENTS
  )
    return { field: 'amountCents', reason: 'range' };
  const category = body['category'];
  if (!isExpenseCategory(category)) return { field: 'category', reason: 'unknown' };
  const rawNote = body['note'] ?? null;
  if (rawNote !== null && typeof rawNote !== 'string') return { field: 'note', reason: 'text' };
  const note = rawNote === null || rawNote.trim() === '' ? null : rawNote.trim();
  if (note !== null && note.length > NOTE_MAX) return { field: 'note', reason: 'too-long' };
  return { worksiteId, workOrderId, spentOn, amountCents: amount, category, note };
}

export function sameDetails(a: ReceiptDetails, b: ReceiptDetails): boolean {
  return (
    a.worksiteId === b.worksiteId &&
    a.workOrderId === b.workOrderId &&
    a.spentOn === b.spentOn &&
    a.amountCents === b.amountCents &&
    a.category === b.category &&
    a.note === b.note
  );
}

export interface DecisionInput {
  readonly decision: ExpenseDecision;
  readonly reason: string | null;
  readonly version: number;
}

/** A decision as sent: a rejection needs a reason, an approval may carry one. */
export function readDecision(
  body: Readonly<Record<string, unknown>>,
): DecisionInput | DetailsProblem {
  const decision = body['decision'];
  if (decision !== 'approve' && decision !== 'reject')
    return { field: 'decision', reason: 'unknown' };
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return { field: 'version', reason: 'integer' };
  const raw = body['reason'] ?? null;
  if (raw !== null && typeof raw !== 'string') return { field: 'reason', reason: 'text' };
  const reason = raw === null || raw.trim() === '' ? null : raw.trim();
  if (reason !== null && reason.length > REASON_MAX) return { field: 'reason', reason: 'too-long' };
  if (decision === 'reject' && reason === null) return { field: 'reason', reason: 'required' };
  return { decision, reason, version };
}

/** Only a receipt waiting for a decision can be decided; an approval is final. */
export function decidable(state: ExpenseReceiptState): boolean {
  return state === 'submitted';
}

export function stateAfter(decision: ExpenseDecision): 'approved' | 'rejected' {
  return decision === 'approve' ? 'approved' : 'rejected';
}

/**
 * Resubmitting a rejected receipt (ADR 0037 amendment, 3 December 2026). The worker who submitted
 * it sends corrected details, optionally a new photo, against the version they saw; the receipt
 * waits for a decision again and each rejection stays in its history.
 */
export const RESUBMISSIONS_MAX = 5;

export interface ResubmissionInput {
  readonly mutationId: string;
  readonly version: number;
  readonly details: ReceiptDetails;
}

export function readResubmission(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
): ResubmissionInput | DetailsProblem {
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return { field: 'mutationId', reason: 'uuid' };
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return { field: 'version', reason: 'integer' };
  const details = readReceiptDetails(body, today);
  if (!('amountCents' in details)) return details;
  return { mutationId, version, details };
}

/** Only a rejected receipt can be sent again; an approved or waiting one cannot. */
export function resubmittable(state: ExpenseReceiptState): boolean {
  return state === 'rejected';
}

/** What a resubmission asked, in a fixed order, so a resend can be told from a different one. */
export function resubmissionFingerprint(
  details: ReceiptDetails,
  imageSha256: string | null,
): string {
  return JSON.stringify([
    details.worksiteId,
    details.workOrderId,
    details.spentOn,
    details.amountCents,
    details.category,
    details.note,
    imageSha256,
  ]);
}

/** One period in which a person worked on a site, as far as a receipt is concerned. */
export interface AssignedPeriod {
  readonly worksiteId: string;
  readonly from: LocalDate;
  readonly to: LocalDate;
}

/**
 * The days within [from, to] on which each assignment counted: the assignment and one of the
 * person's engagements both ran. The server checks the chosen day again on submission.
 */
export function assignedPeriods(
  assignments: readonly {
    readonly worksiteId: string;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }[],
  engagements: readonly { readonly startsOn: LocalDate; readonly endsOn: LocalDate | null }[],
  from: LocalDate,
  to: LocalDate,
): AssignedPeriod[] {
  const periods: AssignedPeriod[] = [];
  for (const assignment of assignments)
    for (const engagement of engagements) {
      const start = [assignment.startsOn, engagement.startsOn, from].sort()[2] ?? from;
      const end = [assignment.endsOn ?? to, engagement.endsOn ?? to, to].sort()[0] ?? to;
      if (start <= end) periods.push({ worksiteId: assignment.worksiteId, from: start, to: end });
    }
  return periods.sort(
    (a, b) => b.to.localeCompare(a.to) || a.worksiteId.localeCompare(b.worksiteId),
  );
}
