/**
 * Invoices and credit notes to customers, first slice (B3, ADR 0068). Pure functions, no I/O.
 *
 * Money is a whole number of cents and a quantity a whole number of thousandths, so no floating
 * point enters an amount. One rounding rule everywhere: a product or share is computed exactly
 * with big integers and rounded once to the nearest cent, halves away from zero. A line's net is
 * rounded once; tax is rounded once per rate, on the sum of the nets at that rate. Royal decree
 * no. 8, art. 1 (legal-sources/vat-royal-decree-8-art-1.html) rounds per document and allows
 * rounding "per goed of dienst, per tarief of anderzins"; Peppol BIS Billing 3.0 (not law,
 * legal-sources/peppol-bis-billing-3.html) gives one VAT breakdown per category code and rate.
 * Flie has no category code yet (B4), so it groups per rate. The direction of halves for negative
 * amounts is not in a saved text (ADR 0068, amendment of 15 December 2026), so the browser still
 * says to check the rule with the company's accountant.
 */
import { addDays } from './timesheets';
import type { LocalDate } from './dates';

export const INVOICE_KINDS = ['invoice', 'credit-note'] as const;
export type InvoiceKind = (typeof INVOICE_KINDS)[number];
export type InvoiceState = 'draft' | 'issued';
export const LINE_KINDS = ['labour', 'material', 'fixed', 'progress', 'other', 'credit'] as const;
export type LineKind = (typeof LINE_KINDS)[number];

/**
 * What a line bills, so it is billed once. A whole source is billed on one line; a capped source
 * may be split over lines while their quantities stay within its cap. A later kind, such as an
 * accepted quotation line (B1), is added here and in the application without a table rebuild.
 */
export const SOURCE_KINDS = [
  'approved-week',
  'material-booking',
  'work-order',
  'progress',
] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];
export const WHOLE_SOURCES: readonly SourceKind[] = ['material-booking', 'work-order'];

/** The largest amount of one line or invoice: one thousand million euro, in cents. */
export const MAX_CENTS = 100_000_000_000;
/** The largest quantity: one million units, in thousandths. */
export const MAX_THOUSANDTHS = 1_000_000_000;
/** Lines on one invoice; keeps an invoice readable and its batch small. */
export const MAX_LINES = 200;

/** Divides and rounds to the nearest whole number, halves away from zero. Exact for any size. */
export function divideRounded(numerator: bigint, denominator: bigint): bigint {
  if (denominator <= 0n) throw new RangeError('denominator must be positive');
  const negative = numerator < 0n;
  const magnitude = negative ? -numerator : numerator;
  const quotient = (magnitude * 2n + denominator) / (denominator * 2n);
  return negative ? -quotient : quotient;
}

/** A line's net: quantity (thousandths) × unit price (cents), rounded once to a cent. */
export function lineNet(quantityThousandths: number, unitPriceCents: number): number {
  return Number(divideRounded(BigInt(quantityThousandths) * BigInt(unitPriceCents), 1000n));
}

/** Tax on a net amount at a rate in hundredths of a percent, rounded once to a cent. */
export function taxOn(netCents: number, rateBasisPoints: number): number {
  return Number(divideRounded(BigInt(netCents) * BigInt(rateBasisPoints), 10_000n));
}

/** A share of a contract total in hundredths of a percent (2500 is 25%), rounded to a cent. */
export function shareOf(totalCents: number, basisPoints: number): number {
  return Number(divideRounded(BigInt(totalCents) * BigInt(basisPoints), 10_000n));
}

/** Minutes as thousandths of an hour, rounded once: 20 minutes is 333, 45 minutes 750. */
export function hoursFromMinutes(minutes: number): number {
  return Number(divideRounded(BigInt(minutes) * 1000n, 60n));
}

export interface TaxedAmount {
  readonly netCents: number;
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
}

/** Joins the labels of the tax codes that share one rate in a tax group. */
export const TAX_LABEL_SEPARATOR = ' / ';

export interface TaxGroup {
  /** The labels of the tax codes at this rate, in the order first met, joined by " / ". */
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly netCents: number;
  readonly taxCents: number;
}

export interface InvoiceTotals {
  readonly groups: readonly TaxGroup[];
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
}

/**
 * An invoice's totals: lines grouped by rate in the order first met, tax rounded once per group,
 * and the gross the sum of nets and taxes. Two tax codes at the same rate share one group.
 */
export function invoiceTotals(lines: readonly TaxedAmount[]): InvoiceTotals {
  const groups = new Map<number, { labels: string[]; rate: number; net: number }>();
  for (const line of lines) {
    const group = groups.get(line.taxRateBasisPoints) ?? {
      labels: [],
      rate: line.taxRateBasisPoints,
      net: 0,
    };
    if (!group.labels.includes(line.taxLabel)) group.labels.push(line.taxLabel);
    group.net += line.netCents;
    groups.set(line.taxRateBasisPoints, group);
  }
  const list = [...groups.values()].map((group) => ({
    taxLabel: group.labels.join(TAX_LABEL_SEPARATOR),
    taxRateBasisPoints: group.rate,
    netCents: group.net,
    taxCents: taxOn(group.net, group.rate),
  }));
  const netCents = list.reduce((sum, group) => sum + group.netCents, 0);
  const taxCents = list.reduce((sum, group) => sum + group.taxCents, 0);
  return { groups: list, netCents, taxCents, grossCents: netCents + taxCents };
}

/** The printed number: "2026-0001" for an invoice, "C2026-0001" for a credit note. */
export function formatNumber(kind: InvoiceKind, year: number, sequence: number): string {
  return `${kind === 'credit-note' ? 'C' : ''}${String(year)}-${String(sequence).padStart(4, '0')}`;
}

/** The due day: the issue day plus the payment term, or none without a term. */
export function dueOn(issuedOn: LocalDate, paymentTermDays: number | null): LocalDate | null {
  return paymentTermDays === null ? null : addDays(issuedOn, paymentTermDays);
}

export type Problem = { readonly field: string; readonly reason: string };
export type Read<T> = { readonly ok: true; readonly value: T } | ({ readonly ok: false } & Problem);

const bad = (field: string, reason: string): { ok: false } & Problem => ({
  ok: false,
  field,
  reason,
});
const good = <T>(value: T): { ok: true; value: T } => ({ ok: true, value });

/**
 * One line of text, trimmed with runs of white space made one space; null when empty and
 * allowed, a problem when too long or not text.
 */
export function readText(
  raw: unknown,
  field: string,
  max: number,
  required: boolean,
): Read<string | null> {
  if (raw === null || raw === undefined || raw === '') {
    return required ? bad(field, 'required') : good(null);
  }
  if (typeof raw !== 'string') return bad(field, 'text');
  const value = raw.trim().replace(/\s+/g, ' ');
  if (value === '') return required ? bad(field, 'required') : good(null);
  return value.length <= max ? good(value) : bad(field, 'length');
}

/** Several lines of text (an address, a note): each line trimmed, at most `max` characters. */
export function readBlock(raw: unknown, field: string, max: number): Read<string | null> {
  if (raw === null || raw === undefined || raw === '') return good(null);
  if (typeof raw !== 'string') return bad(field, 'text');
  const value = raw
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/\s+/g, ' '))
    .filter((line) => line !== '')
    .join('\n');
  if (value === '') return good(null);
  return value.length <= max ? good(value) : bad(field, 'length');
}

function readInteger(raw: unknown, field: string, min: number, max: number): Read<number> {
  return typeof raw === 'number' && Number.isSafeInteger(raw) && raw >= min && raw <= max
    ? good(raw)
    : bad(field, 'range');
}

/** A unit price in cents; negative only where allowed (a discount on an "other" line). */
export function readUnitPrice(raw: unknown, negative: boolean): Read<number> {
  return readInteger(raw, 'unitPriceCents', negative ? -MAX_CENTS : 0, MAX_CENTS);
}

/** A positive quantity in thousandths. */
export function readQuantity(raw: unknown): Read<number> {
  return readInteger(raw, 'quantityThousandths', 1, MAX_THOUSANDTHS);
}

/** A unit: a short word or code, as the browser offers or the office types. */
export function readUnit(raw: unknown): Read<string> {
  const read = readText(raw, 'unit', 20, true);
  return read.ok ? good(read.value ?? '') : read;
}

export function readDescription(raw: unknown): Read<string> {
  const read = readText(raw, 'description', 200, true);
  return read.ok ? good(read.value ?? '') : read;
}

/** A rate in hundredths of a percent, 0 to 100%. */
export function readRate(raw: unknown): Read<number> {
  return readInteger(raw, 'rateBasisPoints', 0, 10_000);
}

/** A share of a contract total in hundredths of a percent, more than 0 and at most 100%. */
export function readShare(raw: unknown): Read<number> {
  return readInteger(raw, 'basisPoints', 1, 10_000);
}

export function readAmount(raw: unknown, field: string): Read<number> {
  return readInteger(raw, field, 1, MAX_CENTS);
}

export function readPaymentTerm(raw: unknown): Read<number | null> {
  if (raw === null || raw === undefined) return good(null);
  return readInteger(raw, 'paymentTermDays', 0, 365);
}

/** Whether an amount stays within what one line or invoice may hold. */
export function withinLimit(cents: number): boolean {
  return Number.isSafeInteger(cents) && Math.abs(cents) <= MAX_CENTS;
}

/** Whether adding `quantity` to what is already billed stays within the cap. */
export function withinCap(billed: number, quantity: number, cap: number): boolean {
  return billed + quantity <= cap;
}

/** The claim key of an approved week of one worker. */
export function weekKey(workerId: string, weekStart: LocalDate): string {
  return `${workerId}/${weekStart}`;
}
