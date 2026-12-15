/**
 * Itemised quotations in the browser (B1, ADR 0067): the shapes the server answers with, and the
 * same rounding rule the server applies, so the page shows totals while a draft is typed. The
 * server recomputes everything on save; what this file works out is for display only.
 *
 * The rule: each line is quantity × unit price ÷ 1000 rounded half up to a whole cent; the
 * rounded lines are added up per rate, and each rate's tax is that sum × rate ÷ 10,000, rounded
 * half up once; gross is net plus tax. Two tax codes at the same rate share one subtotal.
 */
import type { MaterialUnit } from '../api/models';
import { MATERIAL_UNITS } from '../pages/materials';

export type LineKind = 'labour' | 'material' | 'machine' | 'other';
export const LINE_KINDS: readonly LineKind[] = ['labour', 'material', 'machine', 'other'];

export type QuotationUnit = MaterialUnit | 'hour' | 'day' | 'lump-sum';
/** The materials ledger's units, and hours, days and a lump sum for work. */
export const QUOTATION_UNITS: readonly QuotationUnit[] = [
  'hour',
  'day',
  'lump-sum',
  ...MATERIAL_UNITS,
];

export type RevisionState = 'draft' | 'in-review' | 'accepted' | 'rejected';

export interface TaxCode {
  readonly id: string;
  readonly label: string;
  /** Hundredths of a percent: 2100 is 21%. */
  readonly rateBasisPoints: number;
  readonly archived: boolean;
  readonly version: number;
}

export interface QuotationLine {
  readonly id: string;
  readonly revisionId: string;
  readonly position: number;
  readonly sourceLineId: string | null;
  readonly kind: LineKind;
  readonly description: string;
  readonly quantityThousandths: number;
  readonly unit: QuotationUnit;
  readonly unitPriceCents: number;
  readonly unitCostCents: number | null;
  readonly taxCodeId: string;
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly netCents: number;
}

export interface StoredTotals {
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
  readonly costCents: number | null;
}

export interface QuotationRevision {
  readonly id: string;
  readonly quotationId: string;
  readonly number: number;
  readonly basedOnId: string | null;
  readonly title: string;
  readonly state: RevisionState;
  readonly version: number;
  readonly createdAt: string;
  readonly sentAt: string | null;
  readonly decidedAt: string | null;
  readonly totals: StoredTotals | null;
}

/** The tax of one rate (ADR 0067, amendment of 15 December 2026). */
export interface TaxSubtotal {
  /** The labels of the tax codes at this rate, in the order first met, joined by " / ". */
  readonly label: string;
  readonly rateBasisPoints: number;
  readonly baseCents: number;
  readonly taxCents: number;
}

export interface QuotationTotals {
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
  readonly costCents: number | null;
  readonly marginCents: number | null;
  readonly byRate: readonly TaxSubtotal[];
}

export interface RevisionView extends QuotationRevision {
  readonly lines: readonly QuotationLine[];
  readonly computed: QuotationTotals;
}

export interface QuotationSummary {
  readonly id: string;
  readonly projectId: string;
  readonly createdAt: string;
  readonly revisions: readonly QuotationRevision[];
  readonly budgetRevisionId: string | null;
}

export interface QuotationDetail {
  readonly quotation: { readonly id: string; readonly projectId: string };
  readonly budgetRevisionId: string | null;
  readonly revisions: readonly RevisionView[];
}

/** a × b ÷ d rounded half up, for a, b ≥ 0 and d > 0, exactly. */
function mulDivHalfUp(a: number, b: number, d: number): number {
  const divisor = BigInt(d);
  return Number((BigInt(a) * BigInt(b) * 2n + divisor) / (divisor * 2n));
}

export function lineNetCents(quantityThousandths: number, unitPriceCents: number): number {
  return mulDivHalfUp(quantityThousandths, unitPriceCents, 1000);
}

export function taxCents(baseCents: number, rateBasisPoints: number): number {
  return mulDivHalfUp(baseCents, rateBasisPoints, 10_000);
}

export type TotalsLine = Pick<
  QuotationLine,
  | 'quantityThousandths'
  | 'unitPriceCents'
  | 'unitCostCents'
  | 'taxCodeId'
  | 'taxLabel'
  | 'taxRateBasisPoints'
>;

/** Totals by the rule above, in the order rates first appear. */
export function quotationTotals(lines: readonly TotalsLine[]): QuotationTotals {
  let net = 0;
  let cost: number | null = 0;
  const groups = new Map<number, { labels: string[]; rate: number; base: number }>();
  for (const line of lines) {
    const amount = lineNetCents(line.quantityThousandths, line.unitPriceCents);
    net += amount;
    cost =
      cost === null || line.unitCostCents === null
        ? null
        : cost + lineNetCents(line.quantityThousandths, line.unitCostCents);
    const group = groups.get(line.taxRateBasisPoints);
    if (group === undefined)
      groups.set(line.taxRateBasisPoints, {
        labels: [line.taxLabel],
        rate: line.taxRateBasisPoints,
        base: amount,
      });
    else {
      group.base += amount;
      if (!group.labels.includes(line.taxLabel)) group.labels.push(line.taxLabel);
    }
  }
  const byRate = [...groups.values()].map((group) => ({
    label: group.labels.join(' / '),
    rateBasisPoints: group.rate,
    baseCents: group.base,
    taxCents: taxCents(group.base, group.rate),
  }));
  const tax = byRate.reduce((sum, each) => sum + each.taxCents, 0);
  return {
    netCents: net,
    taxCents: tax,
    grossCents: net + tax,
    costCents: cost,
    marginCents: cost === null ? null : net - cost,
    byRate,
  };
}

/** The accepted version with the highest number, or null. */
export function budgetOf<T extends Pick<QuotationRevision, 'state' | 'number'>>(
  revisions: readonly T[],
): T | null {
  let best: T | null = null;
  for (const each of revisions)
    if (each.state === 'accepted' && (best === null || each.number > best.number)) best = each;
  return best;
}

/** The version with the highest number. */
export function latestOf<T extends Pick<QuotationRevision, 'number'>>(
  revisions: readonly T[],
): T | null {
  let best: T | null = null;
  for (const each of revisions) if (best === null || each.number > best.number) best = each;
  return best;
}

/**
 * Euro typed with a comma or a point and at most two decimals, as whole cents, zero allowed,
 * at most €10,000,000. Spaces and a euro sign are ignored. Null otherwise.
 */
export function parseAmountCents(text: string): number | null {
  const match = /^(\d{1,8})(?:[.,](\d{1,2}))?$/.exec(text.replace(/[\s€]/g, ''));
  if (match === null) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents <= 1_000_000_000 ? cents : null;
}

/** A percentage typed with at most two decimals, as hundredths of a percent, 0 to 100. */
export function parseRateBasisPoints(text: string): number | null {
  const match = /^(\d{1,3})(?:[.,](\d{1,2}))?$/.exec(text.replace(/[\s%]/g, ''));
  if (match === null) return null;
  const points = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return points <= 10_000 ? points : null;
}

/** Cents as a plain decimal for an input field: 1250 → "12.50". */
export function amountText(cents: number): string {
  return `${String(Math.trunc(cents / 100))}.${String(cents % 100).padStart(2, '0')}`;
}

/** Thousandths as a plain decimal for an input field: 2500 → "2.5". */
export function quantityText(thousandths: number): string {
  const whole = Math.trunc(thousandths / 1000);
  const fraction = String(thousandths % 1000)
    .padStart(3, '0')
    .replace(/0+$/, '');
  return fraction === '' ? String(whole) : `${String(whole)}.${fraction}`;
}

export function formatRate(basisPoints: number, locale: string): string {
  return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 }).format(
    basisPoints / 10_000,
  );
}
