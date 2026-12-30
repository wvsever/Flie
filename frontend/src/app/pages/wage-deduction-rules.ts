/**
 * Taking something off a worker's wage (BC99, ADR 0242): whether the reason is on the closed list
 * of the Wage Protection Act of 12 April 1965, art. 23, how much one payment can carry, and how
 * many payments a sum takes. Advice for a paper: Flie never says that a sum is owed.
 */
import { nextWorkingDay } from './next-working-day';

export const REASONS = ['advance', 'damage', 'lost', 'fine', 'traffic'] as const;
export type Reason = (typeof REASONS)[number];

/** How damage or a loss came about (Employment Contracts Act, arts. 18 and 19). */
export const CAUSES = [
  'unknown',
  'fraud',
  'serious',
  'habitual',
  'single',
  'wear',
  'accepted',
  'accident',
] as const;
export type Cause = (typeof CAUSES)[number];

export interface Deduction {
  readonly reason: Reason;
  /** The wage in cash of one payment, after tax and social security. */
  readonly netCents: number | null;
  readonly sumCents: number | null;
  readonly cause: Cause;
  readonly happenedOn: string;
  /** Empty while there is no agreement yet: the paper then leaves the day open. */
  readonly agreedOn: string;
  /** The worker ended the contract of their own accord before this was settled. */
  readonly leftFreely: boolean;
  readonly dayWageCents: number | null;
  /** The day the company established the breach of the work rules. */
  readonly foundOn: string;
  /** The day the worker was told; empty while that has not happened. */
  readonly toldOn: string;
}

export interface PaymentPlan {
  /** One fifth of the payment, in cents, rounded down. */
  readonly limitCents: number;
  readonly count: number;
  readonly lastCents: number;
}

/** Why there is no plan. */
export type Refusal =
  /** The list does not name it: only a question for the payroll office. */
  | 'not-listed'
  | 'cause-unknown'
  | 'single-fault'
  | 'wear'
  | 'accident'
  /** The work was accepted: the worker no longer answers for bad work. */
  | 'accepted'
  /** A fine told too late is void (Work Rules Act of 8 April 1965, art. 17). */
  | 'told-too-late'
  | 'agreed-too-early'
  | 'above-day-limit'
  | 'net-too-low';

export interface Finding {
  readonly refusal: Refusal | null;
  readonly plan: PaymentPlan | null;
  /** One fifth does not bind: the worker left of their own accord before settling. */
  readonly noLimit: boolean;
  /** One fifth of the day's wage, for a fine under the work rules. */
  readonly dayLimitCents: number | null;
  /** The last day to tell the worker of that fine. */
  readonly tellBy: string | null;
  /** Told after that day, but in time if Saturday is no working day. */
  readonly toldLate: boolean;
}

export const isDamage = (reason: Reason): boolean => reason === 'damage' || reason === 'lost';

/** At most one fifth of each payment comes off, everything together. */
export function paymentPlan(netCents: number, sumCents: number): PaymentPlan | null {
  const limitCents = Math.floor(netCents / 5);
  if (limitCents <= 0 || sumCents <= 0) return null;
  const count = Math.ceil(sumCents / limitCents);
  return { limitCents, count, lastCents: sumCents - (count - 1) * limitCents };
}

/** The payments one by one. */
export const payments = (plan: PaymentPlan): number[] =>
  Array.from({ length: plan.count }, (_, index) =>
    index === plan.count - 1 ? plan.lastCents : plan.limitCents,
  );

const NOT_LIABLE: Partial<Record<Cause, Refusal>> = {
  unknown: 'cause-unknown',
  single: 'single-fault',
  wear: 'wear',
  accident: 'accident',
  accepted: 'accepted',
};

export function judge(input: Deduction): Finding {
  const { reason, netCents, sumCents } = input;
  const dayLimitCents =
    reason === 'fine' && input.dayWageCents !== null ? Math.floor(input.dayWageCents / 5) : null;
  const tellBy = reason === 'fine' && input.foundOn !== '' ? nextWorkingDay(input.foundOn) : null;
  const toldLate = tellBy !== null && input.toldOn > tellBy;
  const refused = (refusal: Refusal): Finding => ({
    refusal,
    plan: null,
    noLimit: false,
    dayLimitCents,
    tellBy,
    toldLate,
  });
  if (reason === 'traffic') return refused('not-listed');
  if (isDamage(reason)) {
    const refusal = NOT_LIABLE[input.cause];
    if (refusal !== undefined) return refused(refusal);
    if (input.agreedOn !== '' && input.happenedOn !== '' && input.agreedOn < input.happenedOn)
      return refused('agreed-too-early');
  }
  if (toldLate && input.toldOn > nextWorkingDay(input.foundOn, false))
    return refused('told-too-late');
  if (dayLimitCents !== null && sumCents !== null && sumCents > dayLimitCents)
    return refused('above-day-limit');
  const noLimit = isDamage(reason) && input.leftFreely;
  const ready = netCents !== null && sumCents !== null && sumCents > 0;
  const plan = ready && !noLimit ? paymentPlan(netCents, sumCents) : null;
  if (ready && !noLimit && plan === null) return refused('net-too-low');
  return { refusal: null, plan, noLimit, dayLimitCents, tellBy, toldLate };
}
