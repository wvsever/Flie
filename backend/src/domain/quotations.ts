/**
 * Itemised quotations (B1, ADR 0067). A quotation for a project is a series of numbered
 * versions; each version holds lines of labour, material, machine hours or anything else, with a
 * quantity, a unit, a price per unit, the company's own cost per unit and a tax code. Only a draft
 * changes; an accepted version is frozen and is the quotation's part of the project budget, and an
 * amendment is a new draft. Pure functions, no I/O.
 *
 * Money is whole euro cents and quantities whole thousandths of the unit, so no floating point
 * enters a total. The rounding rule, the same in the browser and on the server:
 *
 * 1. Each line: net = quantity × unit price ÷ 1000, rounded half up to a whole cent. The cost of a
 *    line is worked out the same way from the cost per unit.
 * 2. Tax: the rounded line amounts are added up per rate; each rate's tax is that sum × rate
 *    ÷ 10,000, rounded half up to a whole cent, once per rate. Two tax codes at the same rate share
 *    one subtotal, as on an invoice (ADR 0067 and ADR 0068, amendments of 15 December 2026).
 * 3. Totals: net is the sum of the rounded line amounts, tax the sum of the per-code taxes, and
 *    gross is net plus tax. Nothing is rounded twice.
 *
 * All amounts are zero or more, so half up and half away from zero are the same. Products are
 * worked out with BigInt, so no intermediate value loses precision.
 *
 * B3 (invoices) and BC10/BC24 read accepted versions through {@link QuotationLine} and
 * {@link QuotationTotals}; keep these shapes stable.
 */
import { MATERIAL_UNITS } from './materials';

export const LINE_KINDS = ['labour', 'material', 'machine', 'other'] as const;
export type LineKind = (typeof LINE_KINDS)[number];

/** The materials ledger's units (ADR 0026), and hours, days and a lump sum for work. */
export const QUOTATION_UNITS = [...MATERIAL_UNITS, 'hour', 'day', 'lump-sum'] as const;
export type QuotationUnit = (typeof QUOTATION_UNITS)[number];

export const REVISION_STATES = ['draft', 'in-review', 'accepted', 'rejected'] as const;
export type RevisionState = (typeof REVISION_STATES)[number];

export const TITLE_MAX = 120;
export const DESCRIPTION_MAX = 200;
export const TAX_LABEL_MAX = 40;
export const LINES_PER_REVISION = 200;
export const REVISIONS_PER_QUOTATION = 50;
export const QUOTATIONS_PER_PROJECT = 50;
/** 1,000,000 units, in thousandths (as the materials ledger). */
export const QUANTITY_MAX_THOUSANDTHS = 1_000_000_000;
/** €10,000,000 per unit. */
export const UNIT_AMOUNT_MAX_CENTS = 1_000_000_000;
/** €100,000,000 per line, so 200 lines stay far inside a safe integer. */
export const LINE_AMOUNT_MAX_CENTS = 10_000_000_000;
/** 100%, in hundredths of a percent. */
export const RATE_MAX_BASIS_POINTS = 10_000;

/** The company's own tax label and rate. Flie ships none; the rate never changes once made. */
export interface TaxCode {
  readonly id: string;
  readonly label: string;
  /** Hundredths of a percent: 2100 is 21%. */
  readonly rateBasisPoints: number;
  readonly archived: boolean;
  readonly version: number;
}

/** One line of one version. The shape B3 links invoice lines to, by id. */
export interface QuotationLine {
  readonly id: string;
  readonly revisionId: string;
  /** 1, 2, 3 … in the order shown. */
  readonly position: number;
  /** The line of the earlier version this one was copied from, or null. */
  readonly sourceLineId: string | null;
  readonly kind: LineKind;
  readonly description: string;
  readonly quantityThousandths: number;
  readonly unit: QuotationUnit;
  readonly unitPriceCents: number;
  /** The company's own cost per unit; administrators only. Null when not estimated. */
  readonly unitCostCents: number | null;
  readonly taxCodeId: string;
  /** Copied from the tax code when the line was saved. */
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  /** Rounded line amount before tax; {@link lineNetCents}. */
  readonly netCents: number;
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
  /** Null when a line has no cost. */
  readonly costCents: number | null;
  /** Net minus cost, before tax; null when the cost is unknown. */
  readonly marginCents: number | null;
  readonly byRate: readonly TaxSubtotal[];
}

export interface QuotationRevision {
  readonly id: string;
  readonly quotationId: string;
  readonly number: number;
  readonly basedOnId: string | null;
  readonly title: string;
  readonly state: RevisionState;
  readonly version: number;
  readonly createdBy: string;
  readonly createdAt: string;
  readonly sentAt: string | null;
  readonly decidedAt: string | null;
  readonly decidedBy: string | null;
}

export interface Quotation {
  readonly id: string;
  readonly projectId: string;
  readonly createdAt: string;
}

/** a × b ÷ d rounded half up, for a, b ≥ 0 and d > 0, without losing precision. */
export function mulDivHalfUp(a: number, b: number, d: number): number {
  const numerator = BigInt(a) * BigInt(b);
  const divisor = BigInt(d);
  return Number((numerator * 2n + divisor) / (divisor * 2n));
}

/** A line's amount: quantity in thousandths × price per unit in cents, rounded half up. */
export function lineNetCents(quantityThousandths: number, unitPriceCents: number): number {
  return mulDivHalfUp(quantityThousandths, unitPriceCents, 1000);
}

/** Tax on one rate's base, rounded half up. */
export function taxCents(baseCents: number, rateBasisPoints: number): number {
  return mulDivHalfUp(baseCents, rateBasisPoints, RATE_MAX_BASIS_POINTS);
}

type TotalsLine = Pick<
  QuotationLine,
  | 'quantityThousandths'
  | 'unitPriceCents'
  | 'unitCostCents'
  | 'taxCodeId'
  | 'taxLabel'
  | 'taxRateBasisPoints'
>;

/** Totals of a version's lines, by the rule at the top of this module. */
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

export const isLineKind = (raw: unknown): raw is LineKind =>
  typeof raw === 'string' && (LINE_KINDS as readonly string[]).includes(raw);
export const isQuotationUnit = (raw: unknown): raw is QuotationUnit =>
  typeof raw === 'string' && (QUOTATION_UNITS as readonly string[]).includes(raw);

/** The moves a version may make, from the state it is in. */
export function canMove(from: RevisionState, to: RevisionState): boolean {
  if (from === 'draft') return to === 'in-review';
  if (from === 'in-review') return to === 'accepted' || to === 'rejected';
  return false;
}

/** The accepted version with the highest number: the quotation's part of the project budget. */
export function budgetRevision<T extends Pick<QuotationRevision, 'state' | 'number'>>(
  revisions: readonly T[],
): T | null {
  let best: T | null = null;
  for (const each of revisions)
    if (each.state === 'accepted' && (best === null || each.number > best.number)) best = each;
  return best;
}

export type Problem = { readonly field: string; readonly reason: string };

const clean = (raw: unknown, max: number): string | null => {
  if (typeof raw !== 'string') return null;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' || value.length > max ? null : value;
};
const wholeIn = (raw: unknown, min: number, max: number): raw is number =>
  typeof raw === 'number' && Number.isSafeInteger(raw) && raw >= min && raw <= max;

/** Reads a tax code's label and rate. */
export function readTaxCode(
  body: Readonly<Record<string, unknown>>,
): { readonly label: string; readonly rateBasisPoints: number } | Problem {
  const label = clean(body['label'], TAX_LABEL_MAX);
  if (label === null) return { field: 'label', reason: 'required' };
  const rate = body['rateBasisPoints'];
  if (!wholeIn(rate, 0, RATE_MAX_BASIS_POINTS))
    return { field: 'rateBasisPoints', reason: 'range' };
  return { label, rateBasisPoints: rate };
}

/** Reads a version's title. */
export function readTitle(raw: unknown): string | Problem {
  return clean(raw, TITLE_MAX) ?? { field: 'title', reason: 'required' };
}

/** What a request asks for one line; the server fills in the tax snapshot and the amount. */
export interface LineInput {
  readonly id: string;
  readonly kind: LineKind;
  readonly description: string;
  readonly quantityThousandths: number;
  readonly unit: QuotationUnit;
  readonly unitPriceCents: number;
  readonly unitCostCents: number | null;
  readonly taxCodeId: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Reads the lines of a draft, in order. Ids are chosen by the browser and must be unique. */
export function readLines(raw: unknown): readonly LineInput[] | Problem {
  if (!Array.isArray(raw)) return { field: 'lines', reason: 'required' };
  if (raw.length > LINES_PER_REVISION) return { field: 'lines', reason: 'too-many-lines' };
  const seen = new Set<string>();
  const lines: LineInput[] = [];
  for (const [index, item] of (raw as unknown[]).entries()) {
    const at = (name: string, reason: string): Problem => ({
      field: `lines[${index}].${name}`,
      reason,
    });
    if (typeof item !== 'object' || item === null) return at('id', 'required');
    const body = item as Readonly<Record<string, unknown>>;
    const id = body['id'];
    if (typeof id !== 'string' || !UUID.test(id)) return at('id', 'uuid');
    if (seen.has(id)) return at('id', 'duplicate');
    seen.add(id);
    const kind = body['kind'];
    if (!isLineKind(kind)) return at('kind', 'unknown-kind');
    const description = clean(body['description'], DESCRIPTION_MAX);
    if (description === null) return at('description', 'required');
    const quantity = body['quantityThousandths'];
    if (!wholeIn(quantity, 1, QUANTITY_MAX_THOUSANDTHS)) return at('quantityThousandths', 'range');
    const unit = body['unit'];
    if (!isQuotationUnit(unit)) return at('unit', 'unknown-unit');
    const price = body['unitPriceCents'];
    if (!wholeIn(price, 0, UNIT_AMOUNT_MAX_CENTS)) return at('unitPriceCents', 'range');
    const rawCost = body['unitCostCents'] ?? null;
    if (rawCost !== null && !wholeIn(rawCost, 0, UNIT_AMOUNT_MAX_CENTS))
      return at('unitCostCents', 'range');
    if (
      lineNetCents(quantity, price) > LINE_AMOUNT_MAX_CENTS ||
      (rawCost !== null && lineNetCents(quantity, rawCost) > LINE_AMOUNT_MAX_CENTS)
    )
      return at('unitPriceCents', 'line-too-large');
    const taxCodeId = body['taxCodeId'];
    if (typeof taxCodeId !== 'string' || !UUID.test(taxCodeId)) return at('taxCodeId', 'required');
    lines.push({
      id,
      kind,
      description,
      quantityThousandths: quantity,
      unit,
      unitPriceCents: price,
      unitCostCents: rawCost,
      taxCodeId,
    });
  }
  return lines;
}

/** The stored line for an input, with the tax code copied and the amount worked out. */
export function toLine(
  input: LineInput,
  revisionId: string,
  position: number,
  sourceLineId: string | null,
  code: Pick<TaxCode, 'label' | 'rateBasisPoints'>,
): QuotationLine {
  return {
    ...input,
    revisionId,
    position,
    sourceLineId,
    taxLabel: code.label,
    taxRateBasisPoints: code.rateBasisPoints,
    netCents: lineNetCents(input.quantityThousandths, input.unitPriceCents),
  };
}
