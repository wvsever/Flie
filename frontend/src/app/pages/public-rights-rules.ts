/**
 * What a contractor may do when the authority sets no start day, stops the works or pays late,
 * worked out in the browser (BC117, ADR 0221) from the royal decree of 14 January 2013: arts.
 * 38/12, 66, 70 and 76, § 3. Advice only: Flie shows the later, safe day where the text leaves a
 * doubt, and the documents may set other rules where the decree lets them.
 */
import { workingDay } from '../shared/last-day';
import { shiftDays } from '../shared/today';
import { claimPeriods, type PaymentTerm, type PublicClaim } from './public-contract-rules';
import {
  countedDays,
  daysBetween,
  type PublicTerm,
  type TermDays,
  type TermFacts,
} from './public-term-rules';
import { classFor } from './recognition-rules';

/** Art. 70: days after the processing period without payment. */
const UNPAID_DAYS = 30;
/** Art. 70: days between the notice and the slower or stopped works. */
export const NOTICE_DAYS = 15;
/** Art. 66, § 2: how long one stop lasts before a part payment. */
const PART_PAYMENT_DAYS = 30;
/** Art. 38/12, § 1, 1°: the least stopped days, in the unit of the term. */
const LEAST_STOPPED = { working: 10, calendar: 15 } as const;
/** Art. 38/14: days to report the facts behind a claim. */
const REPORT_DAYS = 30;
/** Art. 76, § 3. */
const START_LIMIT = { normal: 120, large: 150 } as const;
const AFTER_ORDER_DAYS = 30;
/** Art. 76, § 2, 2°: from this class the authority has the longer period, whatever the documents say. */
const LARGE_CLASS = 6;

export type LateClaimDays = Omit<PublicClaim, 'id' | 'projectId' | 'amountCents' | 'version'>;

export interface LatePayment<C extends LateClaimDays = LateClaimDays> {
  readonly claim: C;
  readonly payBy: string;
  /** The last of the thirty days after the processing period. */
  readonly thirtyEnds: string;
  /** The first safe working day to send the notice. */
  readonly noticeFrom: string;
  /**
   * The day from which the works may slow down or stop, with the notice that was sent or, without
   * one, with a notice on the first safe day or today. Null once the claim is paid.
   */
  readonly slowFrom: string | null;
  /** Whether the notice sent, or none, is behind `slowFrom`. */
  readonly noticeSent: boolean;
}

/**
 * The claims paid, or still unpaid, after the processing period; the latest first. A claim whose
 * period still waits for the contractor's own invoice is left out.
 */
export function latePayments<C extends LateClaimDays>(
  claims: readonly C[],
  payment: PaymentTerm,
  today: string,
): LatePayment<C>[] {
  return claims.flatMap((claim): LatePayment<C>[] => {
    const { payBy, suspended, lateDays } = claimPeriods(claim, payment, today);
    if (suspended || lateDays === 0) return [];
    const thirtyEnds = shiftDays(payBy, UNPAID_DAYS);
    if (claim.paidOn !== null && claim.paidOn <= thirtyEnds) return [];
    const first = shiftDays(thirtyEnds, 1);
    const noticeFrom = workingDay(first, 1);
    const safeNotice = noticeFrom > today ? noticeFrom : today;
    // A notice sent before the thirty days are over counts from the day after them.
    const notice = claim.slowNoticeOn ?? safeNotice;
    return [
      {
        claim,
        payBy,
        thirtyEnds,
        noticeFrom,
        slowFrom:
          claim.paidOn === null ? shiftDays(notice > first ? notice : first, NOTICE_DAYS) : null,
        noticeSent: claim.slowNoticeOn !== null,
      },
    ];
  });
}

/**
 * The days of extra time to ask for late payments: from the end of the thirty days up to the
 * payment, or today while unpaid. Days on which two claims were late count once (art. 70).
 */
export function lateDays(late: readonly LatePayment[], today: string): number {
  const spans = late
    .map(({ claim, thirtyEnds }) => [thirtyEnds, claim.paidOn ?? today] as const)
    .filter(([from, to]) => to > from)
    .sort((a, b) => a[0].localeCompare(b[0]));
  let [total, until] = [0, ''];
  for (const [from, to] of spans) {
    const start = from > until ? from : until;
    if (to > start) total += daysBetween(start, to);
    if (to > until) until = to;
  }
  return total;
}

export interface StoppedWorks {
  /** All stops together, in the unit of the term and within it. */
  readonly days: number;
  readonly total: number;
  /** Longer than one twentieth of the term and than the least number of days. */
  readonly damages: boolean;
}

/** Null without a stop, a start day or a length of the term. */
export function stoppedWorks(
  facts: TermFacts<TermDays>,
  endsOn: string | null,
  today: string,
): StoppedWorks | null {
  const { stoppages, startOn, termCount, termUnit } = facts.term;
  if (stoppages.length === 0 || startOn === null || termCount === null || termUnit === null)
    return null;
  const last = endsOn === null || endsOn > today ? today : endsOn;
  const days = stoppages.reduce((sum, { from, restartedOn }) => {
    const until = restartedOn === null ? today : shiftDays(restartedOn, -1);
    const first = from > startOn ? from : startOn;
    return sum + countedDays(first, until < last ? until : last, facts);
  }, 0);
  return {
    days,
    total: termCount,
    damages: days * 20 > termCount && days >= LEAST_STOPPED[termUnit],
  };
}

/** The calendar days of the longest single stop, so far while it lasts. */
export function longestStop({ stoppages }: Pick<TermDays, 'stoppages'>, today: string): number {
  return Math.max(
    0,
    ...stoppages.map(({ from, restartedOn }) =>
      // The day of the restart is worked; today still counts while the site stands still.
      restartedOn === null ? daysBetween(from, today) + 1 : daysBetween(from, restartedOn),
    ),
  );
}
export const partPayment = (term: Pick<TermDays, 'stoppages'>, today: string): boolean =>
  longestStop(term, today) >= PART_PAYMENT_DAYS;

/** The last day to report a stop that began on `from` to the authority. */
export const reportBy = (from: string): string => shiftDays(from, REPORT_DAYS);

export interface NoStart {
  /** The day after which the contractor may ask for the end of the contract. */
  readonly limitOn: string;
  readonly limitDays: number;
  /**
   * Why the period needs a word: the contract's class gives the longer one, or no value says which
   * class it is and the shorter one was taken. Null when the documents settled it or class 5 or
   * lower is known.
   */
  readonly because: 'class' | 'no-value' | null;
  /** The first day the end can be asked: after day 120 or 150, moved off a weekend or holiday. */
  readonly from: string;
  readonly open: boolean;
  /** After a late order to start: the last day to ask; null while no order came. */
  readonly until: string | null;
}

/** Null without the day of conclusion, or once the start was ordered in time. */
export function noStart(
  concludedOn: string | null,
  term: {
    readonly startLetterOn: string | null;
    readonly startOn: string | null;
    readonly largeWorks: boolean | null;
  } | null,
  valueCents: number | null,
  today: string,
): NoStart | null {
  if (concludedOn === null) return null;
  const byClass = valueCents !== null && classFor(valueCents) >= LARGE_CLASS;
  // For a lower class only special techniques named in the documents give it (§ 2, 3°).
  const large = byClass || term?.largeWorks === true;
  const limitDays = START_LIMIT[large ? 'large' : 'normal'];
  const limitOn = shiftDays(concludedOn, limitDays);
  const from = shiftDays(workingDay(limitOn, 1), 1);
  const letter = term?.startLetterOn ?? null;
  // A start day without the letter's own day: whether it was ordered late cannot be told.
  if (letter === null ? (term?.startOn ?? null) !== null : letter < from) return null;
  const until = letter === null ? null : shiftDays(letter, AFTER_ORDER_DAYS);
  return {
    limitOn,
    limitDays,
    because: byClass ? 'class' : !large && valueCents === null ? 'no-value' : null,
    from,
    open: today >= from && (until === null || today <= workingDay(until, 1)),
    until,
  };
}

/** How long before its last day the Overview asks to report a stop. */
const REPORT_AHEAD_DAYS = 14;

/** A contract as `GET /public-terms` gives it under `waiting`. */
export interface WaitingContract extends PaymentTerm {
  readonly projectId: string;
  readonly projectLabel: string;
  readonly valueCents: number | null;
  readonly concludedOn: string | null;
  readonly term: Pick<PublicTerm, 'startLetterOn' | 'startOn' | 'largeWorks' | 'stoppages'> | null;
  readonly claims: readonly LateClaimDays[];
}
export interface AuthorityLine {
  readonly projectId: string;
  readonly projectLabel: string;
  readonly kind: 'unpaid' | 'stop' | 'no-start';
  /** The last day to pay, the last day to report, or the first day to ask for the end. */
  readonly on: string;
}

/**
 * What the Overview says about an authority: a claim it did not pay in time, a stop to report within
 * two weeks and, while no start was ordered, the end of the contract that can be asked. Each at most
 * once per contract, on its first day.
 */
export function authorityLines(
  contracts: readonly WaitingContract[],
  today: string,
): AuthorityLine[] {
  return contracts.flatMap((contract) => {
    const { projectId, projectLabel, term, valueCents, concludedOn } = contract;
    const line = (kind: AuthorityLine['kind'], days: readonly string[]): AuthorityLine[] => {
      const [on] = [...days].sort();
      return on === undefined ? [] : [{ projectId, projectLabel, kind, on }];
    };
    const start = noStart(concludedOn, term, valueCents, today);
    return [
      ...line(
        'unpaid',
        latePayments(contract.claims, contract, today).map(({ payBy }) => payBy),
      ),
      ...line(
        'stop',
        (term?.stoppages ?? [])
          .map(({ from }) => reportBy(from))
          .filter((by) => by >= today && by <= shiftDays(today, REPORT_AHEAD_DAYS)),
      ),
      // Once a start was ordered, late or not, its page says what is still possible.
      ...line('no-start', start?.open === true && start.until === null ? [start.from] : []),
    ];
  });
}
