/**
 * A price revision by the formula in the contract (BC10, ADR 0068 amendment of 24 December 2026):
 * p = P × (x1 × s/S + x2 × i/I + (1 − x1 − x2)), the usual type described in the FPS Economy's
 * guide on index I-2021 (guidance, not law). The office types the weights and the index values;
 * Flie holds none. Worked out exactly and rounded once, to the cent, halves away from zero.
 */
import { divideRounded, parseCents, parseDecimal } from './invoice-rules';

/** Weights and index values are read with at most five decimals. */
export const REVISION_DECIMALS = 5;
const ONE = 10n ** BigInt(REVISION_DECIMALS);

export type RevisionField =
  | 'amount'
  | 'wageWeight'
  | 'wageStart'
  | 'wageNow'
  | 'materialWeight'
  | 'materialStart'
  | 'materialNow';

export type RevisionTyped = Readonly<Record<RevisionField, string>>;

export interface PriceRevision {
  readonly originalCents: number;
  readonly revisedCents: number;
  /** What the revision adds, or takes off when negative. */
  readonly differenceCents: number;
  /** The whole bracket of the formula, rounded to five decimals for showing only. */
  readonly factor: number;
  /** The weights and index values as they were read; an index without a weight is left out. */
  readonly wage: RevisionPart | null;
  readonly material: RevisionPart | null;
  /** The part of the price that is never revised, 1 − x1 − x2. */
  readonly fixed: number;
}

export interface RevisionPart {
  readonly weight: number;
  readonly start: number;
  readonly now: number;
}

export type RevisionOutcome =
  | { readonly kind: 'revision'; readonly revision: PriceRevision }
  | { readonly kind: 'incomplete' }
  | { readonly kind: 'invalid'; readonly fields: readonly RevisionField[] }
  /** Together the two weights cover more than the whole price. */
  | { readonly kind: 'weights' };

const shown = (scaled: bigint): number => Number(scaled) / Number(ONE);

export function priceRevision(typed: RevisionTyped): RevisionOutcome {
  const invalid: RevisionField[] = [];
  const missing: RevisionField[] = [];
  const read = (field: RevisionField, minimum: bigint): bigint => {
    const text = typed[field].trim();
    if (text === '') {
      missing.push(field);
      return 0n;
    }
    const value = field === 'amount' ? parseCents(text) : parseDecimal(text, REVISION_DECIMALS);
    if (value === null || BigInt(value) < minimum) {
      invalid.push(field);
      return 0n;
    }
    return BigInt(value);
  };
  /** An index counts only with a weight; without one its two values are not needed. */
  const part = (
    weight: bigint,
    start: RevisionField,
    now: RevisionField,
  ): { start: bigint; now: bigint } =>
    weight === 0n ? { start: ONE, now: ONE } : { start: read(start, 1n), now: read(now, 1n) };

  const amount = read('amount', 1n);
  const wageWeight = read('wageWeight', 0n);
  const materialWeight = read('materialWeight', 0n);
  const wage = part(wageWeight, 'wageStart', 'wageNow');
  const material = part(materialWeight, 'materialStart', 'materialNow');
  if (invalid.length > 0) return { kind: 'invalid', fields: invalid };
  const fixed = ONE - wageWeight - materialWeight;
  if (fixed < 0n) return { kind: 'weights' };
  if (missing.length > 0) return { kind: 'incomplete' };

  const numerator =
    wageWeight * wage.now * material.start +
    materialWeight * material.now * wage.start +
    fixed * wage.start * material.start;
  const denominator = ONE * wage.start * material.start;
  const revised = divideRounded(amount * numerator, denominator);
  const partShown = (
    weight: bigint,
    values: { start: bigint; now: bigint },
  ): RevisionPart | null =>
    weight === 0n
      ? null
      : { weight: shown(weight), start: shown(values.start), now: shown(values.now) };
  return {
    kind: 'revision',
    revision: {
      originalCents: Number(amount),
      revisedCents: Number(revised),
      differenceCents: Number(revised - amount),
      factor: shown(divideRounded(numerator * ONE, denominator)),
      wage: partShown(wageWeight, wage),
      material: partShown(materialWeight, material),
      fixed: shown(fixed),
    },
  };
}
