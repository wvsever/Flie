/**
 * What the law lets a company ask for a customer's late payment (BC66, ADR 0177), worked out in the
 * browser from what the office recorded. Between businesses and for a public authority: the Act of
 * 2 August 2002, arts. 5 and 6. For a private person: the Economic Law Code, arts. XIX.2 and XIX.4,
 * and only what the company's own terms claim. An AI reading; nothing is claimed or stored.
 */
import { shiftDays } from '../shared/today';
import {
  askableCents,
  consumerTerm,
  heldOpenCents,
  remindersOf,
  type CollectedInvoice,
} from './customer-payment-rules';
import { interestOn, type Balance, type Interest, type InterestRate } from './interest-rules';

/** Act of 2 August 2002, art. 6: due with the interest, without a reminder. */
export const FIXED_COSTS_CENTS = 4_000;

/** The highest fixed compensation for a private person, by what is still to pay (art. XIX.4, 2°). */
export function consumerCompensationMax(openCents: number): number {
  if (openCents <= 0) return 0;
  if (openCents <= 15_000) return 2_000;
  if (openCents <= 50_000) return 3_000 + Math.floor((openCents - 15_000) / 10);
  return Math.min(6_500 + Math.floor((openCents - 50_000) / 20), 200_000);
}

/** What the office knows of the company's own terms; none of it is stored. */
export interface ClaimTerms {
  /** The last day to pay: the invoice's due day, or typed where it has none. */
  readonly lastDay: string | null;
  /** The interest its terms ask, or null when they name none. */
  readonly rateBp: number | null;
  /** The fixed compensation its terms ask of a private person, or null. */
  readonly compensationCents: number | null;
  /** The company is an SME and lets interest run from the day after the reminder (XIX.2, § 4). */
  readonly fromReminder: boolean;
}

export type LateClaim =
  | {
      readonly state:
        'unknown-customer' | 'disputed' | 'no-day' | 'not-late' | 'no-reminder' | 'no-terms';
    }
  | { readonly state: 'term-runs'; readonly until: string }
  | {
      readonly state: 'ready';
      readonly interest: Interest;
      /** The €40 of the Act, or the compensation of the company's terms, lowered to the most allowed. */
      readonly costsCents: number;
      readonly costsLowered: boolean;
      readonly rateLowered: boolean;
      readonly openCents: number;
      readonly totalCents: number;
    };

/**
 * What stayed unpaid, day by day. A payment counts from the day after it, so its own day still
 * bears interest. Credit notes and money held back are left out from the first day: the company
 * then never asks too much.
 */
export function unpaidByDay(invoice: CollectedInvoice): Balance[] {
  let cents = invoice.grossCents - invoice.creditedCents - heldOpenCents(invoice);
  const balances: Balance[] = [{ from: '0001-01-01', cents: Math.max(0, cents) }];
  const moves = invoice.entries
    .filter(({ kind }) => kind !== 'reminder')
    .sort((a, b) => a.happenedOn.localeCompare(b.happenedOn));
  for (const { kind, happenedOn, amountCents } of moves) {
    cents += kind === 'refund' ? (amountCents ?? 0) : -(amountCents ?? 0);
    const from = shiftDays(happenedOn, 1);
    if (balances.at(-1)?.from === from) balances.pop();
    balances.push({ from, cents: Math.max(0, cents) });
  }
  return balances;
}

export function lateClaim(
  invoice: CollectedInvoice,
  terms: ClaimTerms,
  today: string,
  typed: readonly InterestRate[],
): LateClaim {
  if (invoice.customerKind === 'unknown') return { state: 'unknown-customer' };
  if (invoice.disputedSince !== null) return { state: 'disputed' };
  const { lastDay } = terms;
  if (lastDay === null) return { state: 'no-day' };
  const openCents = askableCents(invoice);
  const balances = unpaidByDay(invoice);
  const ready = (
    interest: Interest,
    costsCents: number,
    lowered: [boolean, boolean],
  ): LateClaim => ({
    state: 'ready',
    interest,
    costsCents,
    rateLowered: lowered[0],
    costsLowered: lowered[1],
    openCents,
    totalCents: Math.max(0, openCents) + interest.totalCents + costsCents,
  });

  if (invoice.customerKind !== 'consumer') {
    // An agreement on another rate does not bind a public authority (art. 5, last paragraph but one).
    const own = invoice.customerKind === 'business' ? terms.rateBp : null;
    const interest = interestOn(
      balances,
      shiftDays(lastDay, 1),
      today,
      'commercial',
      typed,
      (officialBp) => own ?? officialBp,
    );
    return interest.lines.length === 0 && interest.missing.length === 0
      ? { state: 'not-late' }
      : ready(interest, FIXED_COSTS_CENTS, [false, false]);
  }

  if (openCents <= 0 || today <= lastDay) return { state: 'not-late' };
  // A reminder before the invoice was late starts no term.
  const first = remindersOf(invoice).find(({ happenedOn }) => happenedOn > lastDay);
  if (first === undefined) return { state: 'no-reminder' };
  const { until } = consumerTerm(first.happenedOn, first.channel ?? 'post');
  if (today <= until) return { state: 'term-runs', until };
  const { rateBp, compensationCents } = terms;
  if (rateBp === null && compensationCents === null) return { state: 'no-terms' };
  let rateLowered = false;
  const interest: Interest =
    rateBp === null
      ? { lines: [], totalCents: 0, missing: [] }
      : interestOn(
          balances,
          shiftDays(terms.fromReminder ? first.happenedOn : until, 1),
          today,
          'commercial',
          typed,
          (officialBp) => {
            if (officialBp === null) return null;
            rateLowered ||= rateBp > officialBp;
            return Math.min(rateBp, officialBp);
          },
        );
  const most = consumerCompensationMax(openCents);
  const costs = Math.min(compensationCents ?? 0, most);
  return ready(interest, costs, [rateLowered, (compensationCents ?? 0) > most]);
}
