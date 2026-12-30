/**
 * Whether a changed levy or a cost that jumped passes the first test on a public works contract,
 * worked out in the browser (BC118, ADR 0223) from the royal decree of 14 January 2013, arts. 38/8
 * and 38/9. Never an answer to whether a claim is due: the other conditions stay the office's.
 */
import { shiftDays } from '../shared/today';

/** Art. 38/8, 1°: the levy started after this many days before the last moment for tenders. */
const LEVY_DAYS = 10;
/** Art. 38/9, § 3, 1°, for works: 2.5% of the original amount. */
const LIMIT_PER_MILLE = 25;
/** The same article: fixed amounts for larger contracts awarded mainly on price. */
const FIXED_LIMITS = [
  { aboveCents: 3_000_000_000, limitCents: 30_000_000 },
  { aboveCents: 1_500_000_000, limitCents: 22_500_000 },
  { aboveCents: 750_000_000, limitCents: 17_500_000 },
] as const;
export const FIXED_FROM_CENTS = 750_000_000;

/** The extra cost of the whole quantity; negative when it fell. */
export const extraCents = (oldCents: number, newCents: number, thousandths: number): number =>
  Math.round(((newCents - oldCents) * thousandths) / 1000);

export interface LevyTest {
  /** The tenth day before the last day for tenders. */
  readonly tenthDay: string;
  readonly inForceAfter: boolean;
}
export function levyTest(levyOn: string, tendersOn: string): LevyTest {
  const tenthDay = shiftDays(tendersOn, -LEVY_DAYS);
  return { tenthDay, inForceAfter: levyOn > tenthDay };
}

export interface CostTest {
  readonly limitCents: number;
  /** The fixed amount decides, not the percentage. */
  readonly fixed: boolean;
  readonly reached: boolean;
}
/** `mainlyPrice`: price or cost alone, or a price criterion of at least half the weight. */
export function costTest(extra: number, valueCents: number, mainlyPrice: boolean): CostTest {
  // Rounded up: an amount a cent below 2.5% does not reach it.
  const share = Math.ceil((valueCents * LIMIT_PER_MILLE) / 1000);
  const fixed = mainlyPrice
    ? FIXED_LIMITS.find(({ aboveCents }) => valueCents > aboveCents)?.limitCents
    : undefined;
  const limitCents = Math.min(share, fixed ?? share);
  return { limitCents, fixed: limitCents < share, reached: extra >= limitCents };
}
