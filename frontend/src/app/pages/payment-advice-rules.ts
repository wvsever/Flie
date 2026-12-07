/**
 * Advice before a payment to a counterparty (BC3, ADR 0053), worked out in the browser from the
 * withholding checks the office recorded (ADR 0041). Advice only: nothing here blocks a payment,
 * says one is cleared, computes an amount to withhold or moves money. Nothing is stored.
 */
import { localToday } from '../shared/today';
import type { WithholdingCheck } from './withholding-check-rules';

/** One line of advice; `warning` lines ask the office to act before paying. */
export type AdviceKind =
  /** No check recorded for this company on or before the payment day. */
  | 'none'
  /** The latest check is older than the company's stale period on the payment day. */
  | 'stale'
  /** The latest check is within the stale period but from an earlier day. */
  | 'other-day'
  /** The latest check reported an obligation to withhold. */
  | 'obligation'
  /** The service gave no answer at the latest check, which is not "no obligation". */
  | 'unavailable'
  /** A check on the payment day reported no obligation. A fact, never a clearance. */
  | 'same-day'
  /** Checks recorded after the payment day, not used for a payment made earlier. */
  | 'later';

export interface AdviceLine {
  readonly kind: AdviceKind;
  readonly warning: boolean;
}

export interface PaymentAdvice {
  /** The latest check whose day, in the company's zone, is on or before the payment day. */
  readonly latest: WithholdingCheck | null;
  /** Calendar days from that check's day to the payment day; null without a check. */
  readonly ageDays: number | null;
  /** How many checks fall after the payment day. */
  readonly laterCount: number;
  readonly lines: readonly AdviceLine[];
}

/** Whole calendar days from one YYYY-MM-DD date to another. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** Whether a string is a real YYYY-MM-DD calendar date. */
export function isDay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

/**
 * The advice for paying the company with this number on `paymentDay` (YYYY-MM-DD in the company's
 * zone). The latest check on or before that day counts, so a payment made earlier is judged by
 * what was known then. Stale, as on the checks page, once more than `staleAfterDays` days have
 * passed; here counted in calendar days to the payment day.
 */
export function paymentAdvice(
  checks: readonly WithholdingCheck[],
  companyNumber: string,
  paymentDay: string,
  staleAfterDays: number,
  timeZone: string,
): PaymentAdvice {
  let latest: WithholdingCheck | null = null;
  let latestDay = '';
  let laterCount = 0;
  for (const check of checks) {
    if (check.companyNumber !== companyNumber) continue;
    const day = localToday(timeZone, new Date(check.checkedAt));
    if (day > paymentDay) {
      laterCount += 1;
      continue;
    }
    if (
      latest === null ||
      check.checkedAt > latest.checkedAt ||
      (check.checkedAt === latest.checkedAt && check.recordedAt > latest.recordedAt)
    ) {
      latest = check;
      latestDay = day;
    }
  }
  const lines: AdviceLine[] = [];
  const ageDays = latest === null ? null : daysBetween(latestDay, paymentDay);
  if (latest === null || ageDays === null) {
    lines.push({ kind: 'none', warning: true });
  } else {
    if (ageDays > staleAfterDays) lines.push({ kind: 'stale', warning: true });
    else if (ageDays > 0) lines.push({ kind: 'other-day', warning: false });
    if (latest.outcome === 'obligation') lines.push({ kind: 'obligation', warning: true });
    if (latest.outcome === 'unavailable') lines.push({ kind: 'unavailable', warning: true });
    if (latest.outcome === 'no-obligation' && ageDays === 0)
      lines.push({ kind: 'same-day', warning: false });
  }
  if (laterCount > 0) lines.push({ kind: 'later', warning: false });
  return { latest, ageDays, laterCount, lines };
}
