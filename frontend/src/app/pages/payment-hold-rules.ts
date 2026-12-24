/**
 * Letters by which a bailiff or the tax office claims what the company owes to another company
 * (BC82, ADR 0158), arranged in the browser. The last day for the declaration is an estimate:
 * fifteen days after the day the letter came (Judicial Code, arts. 52, 53 and 1452). Pure functions.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import type { PayableDocument, ToPay } from './supplier-to-pay-rules';

export const CLAIMANT_KINDS = ['bailiff', 'tax', 'other'] as const;
export type ClaimantKind = (typeof CLAIMANT_KINDS)[number];
export const HOLD_KINDS = ['hold', 'pay-over', 'other'] as const;
export type HoldKind = (typeof HOLD_KINDS)[number];

export interface PaymentHold {
  readonly id: string;
  readonly partyName: string;
  readonly companyNumber: string;
  readonly claimantKind: ClaimantKind;
  readonly claimant: string;
  readonly reference: string | null;
  readonly receivedOn: string;
  readonly kind: HoldKind;
  readonly amountCents: number | null;
  readonly declaredOn: string | null;
  readonly closedOn: string | null;
  readonly version: number;
}
export interface PaymentHolds {
  readonly enabled: boolean;
  readonly years: number;
  readonly holds: readonly PaymentHold[];
}
export interface ClaimedCompanies {
  readonly companies: readonly { readonly companyNumber: string; readonly claims: number }[];
}

/** The day itself, or the first day after it that is no Saturday, Sunday or public holiday. */
export function workingDayFrom(day: string): string {
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
  const free =
    weekday === 0 ||
    weekday === 6 ||
    belgianPublicHolidays(Number(day.slice(0, 4))).some(({ date }) => date === day);
  return free ? workingDayFrom(shiftDays(day, 1)) : day;
}

/** Null for a claim with rules of its own, about which Flie gives no day. */
export function declareBy(hold: Pick<PaymentHold, 'kind' | 'receivedOn'>): string | null {
  return hold.kind === 'other' ? null : workingDayFrom(shiftDays(hold.receivedOn, 15));
}

export type HoldState = 'closed' | 'declared' | 'no-day' | 'open' | 'passed';
export function holdState(hold: PaymentHold, today: string): HoldState {
  if (hold.closedOn !== null) return 'closed';
  if (hold.declaredOn !== null) return 'declared';
  const by = declareBy(hold);
  if (by === null) return 'no-day';
  return by < today ? 'passed' : 'open';
}

/** Open claims on the same company that came before this one, or the same day; oldest first. */
export function earlierClaims(
  hold: PaymentHold,
  holds: readonly PaymentHold[],
): readonly PaymentHold[] {
  return holds
    .filter(
      (other) =>
        other.id !== hold.id &&
        other.companyNumber === hold.companyNumber &&
        other.closedOn === null &&
        other.receivedOn <= hold.receivedOn,
    )
    .sort((a, b) => a.receivedOn.localeCompare(b.receivedOn));
}

export interface PaidSince {
  readonly paidOn: string;
  readonly amountCents: number;
}
export interface Owed {
  /** Invoices with something open, and credit notes not used yet. */
  readonly documents: readonly PayableDocument[];
  /** The open invoices minus the credit notes, never below zero. */
  readonly cents: number;
}

/** What Flie knows that the company still owes to the company the claim is against. */
export function owedTo(companyNumber: string, toPay: Pick<ToPay, 'documents'>): Owed {
  const documents = toPay.documents.filter(
    (document) => document.companyNumber === companyNumber && document.openCents > 0,
  );
  const cents = documents.reduce(
    (sum, { kind, openCents }) => sum + (kind === 'invoice' ? openCents : -openCents),
    0,
  );
  return { documents, cents: Math.max(0, cents) };
}
