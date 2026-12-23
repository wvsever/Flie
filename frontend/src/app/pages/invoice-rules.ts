/**
 * Invoices to customers (B3, ADR 0068), worked out in the browser for the person: line nets and
 * totals for a draft, typed amounts and quantities, the CSV for the accounting tool and the notes
 * to check with an accountant. The server recomputes every net and total with the same rule when
 * a line is added and when the invoice is issued, and its figures are the ones kept.
 *
 * One rounding rule: a product or share is rounded once to the nearest cent, halves away from
 * zero; tax is rounded once per rate on the sum of the nets at that rate (ADR 0068, amendment of
 * 15 December 2026). Two tax codes at the same rate share one group.
 */
import type { BillableSources, InvoiceDetail, InvoiceLine } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { csvField } from '../shared/trip-csv';
import { MATERIAL_UNITS } from './materials';

export function divideRounded(numerator: bigint, denominator: bigint): bigint {
  const negative = numerator < 0n;
  const magnitude = negative ? -numerator : numerator;
  const quotient = (magnitude * 2n + denominator) / (denominator * 2n);
  return negative ? -quotient : quotient;
}

export function lineNet(quantityThousandths: number, unitPriceCents: number): number {
  return Number(divideRounded(BigInt(quantityThousandths) * BigInt(unitPriceCents), 1000n));
}

export function taxOn(netCents: number, rateBasisPoints: number): number {
  return Number(divideRounded(BigInt(netCents) * BigInt(rateBasisPoints), 10_000n));
}

export function shareOf(totalCents: number, basisPoints: number): number {
  return Number(divideRounded(BigInt(totalCents) * BigInt(basisPoints), 10_000n));
}

export function hoursFromMinutes(minutes: number): number {
  return Number(divideRounded(BigInt(minutes) * 1000n, 60n));
}

/** Joins the labels of the tax codes that share one rate in a tax group, as the server does. */
export const TAX_LABEL_SEPARATOR = ' / ';

export interface TaxGroup {
  /** The labels of the tax codes at this rate, in the order first met, joined by " / ". */
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly netCents: number;
  readonly taxCents: number;
}

export interface Totals {
  readonly groups: readonly TaxGroup[];
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
}

export function totalsOf(
  lines: readonly Pick<InvoiceLine, 'netCents' | 'taxLabel' | 'taxRateBasisPoints'>[],
): Totals {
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

/**
 * A typed decimal as a whole number of its smallest unit (`places` decimals), or null. Accepts
 * "1234", "1234.5", "1 234,56", "1.234,56" and "1,234.56", a leading minus where allowed and a
 * euro sign. With both separators the last is the decimal one; a single separator is decimal
 * when at most `places` digits follow it once, and groups thousands otherwise.
 */
export function parseDecimal(text: string, places: number, negative = false): number | null {
  let value = text.replace(/[\s\u00a0\u202f€]/g, '');
  let sign = 1;
  if (value.startsWith('-')) {
    if (!negative) return null;
    sign = -1;
    value = value.slice(1);
  }
  if (!/^[0-9.,]+$/.test(value) || !/[0-9]/.test(value)) return null;
  const lastDot = value.lastIndexOf('.');
  const lastComma = value.lastIndexOf(',');
  let whole = value;
  let fraction = '';
  if (lastDot >= 0 && lastComma >= 0) {
    const decimal = Math.max(lastDot, lastComma);
    whole = value.slice(0, decimal).replace(/[.,]/g, '');
    fraction = value.slice(decimal + 1);
    if (/[.,]/.test(fraction)) return null;
  } else {
    const separator = lastDot >= 0 ? '.' : lastComma >= 0 ? ',' : null;
    if (separator !== null) {
      const parts = value.split(separator);
      const last = parts[parts.length - 1] ?? '';
      if (parts.length === 2 && last.length <= places && last.length > 0) {
        whole = parts[0] ?? '';
        fraction = last;
      } else if (parts.slice(1).every((part) => part.length === 3) && (parts[0] ?? '') !== '') {
        whole = parts.join('');
      } else {
        return null;
      }
    }
  }
  if (fraction.length > places || !/^\d*$/.test(whole) || !/^\d*$/.test(fraction)) return null;
  const units =
    Number(whole === '' ? '0' : whole) * 10 ** places + Number(fraction.padEnd(places, '0') || '0');
  return Number.isSafeInteger(units) ? sign * units : null;
}

/** Euro as typed, in cents; null when it does not read as an amount. */
export const parseCents = (text: string, negative = false): number | null =>
  parseDecimal(text, 2, negative);

/** A quantity as typed, in thousandths; positive. */
export function parseThousandths(text: string): number | null {
  const value = parseDecimal(text, 3);
  return value !== null && value > 0 ? value : null;
}

/** A percentage as typed, in hundredths of a percent, more than 0 and at most 100. */
export function parseBasisPoints(text: string): number | null {
  const value = parseDecimal(text.replace(/%$/, ''), 2);
  return value !== null && value > 0 && value <= 10_000 ? value : null;
}

/** Hours as typed ("7.5", "7:30"), in whole minutes. */
export function parseMinutes(text: string): number | null {
  const clock = /^\s*(\d{1,4}):([0-5]\d)\s*$/.exec(text);
  if (clock !== null) return Number(clock[1]) * 60 + Number(clock[2]);
  const thousandths = parseDecimal(text, 2);
  if (thousandths === null || thousandths <= 0) return null;
  return Math.round((thousandths * 60) / 100);
}

export const formatMoney = (cents: number, locale: string): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(cents / 100);

export const formatQuantity = (thousandths: number, locale: string): string =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(thousandths / 1000);

export const formatRate = (basisPoints: number, locale: string): string =>
  new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 }).format(
    basisPoints / 10_000,
  );

/** Cents as a plain decimal with a point, the form accounting tools import: "-1260.50". */
export function plainAmount(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const magnitude = Math.abs(cents);
  return `${sign}${String(Math.trunc(magnitude / 100))}.${String(magnitude % 100).padStart(2, '0')}`;
}

/** Thousandths as a plain decimal with a point and no trailing zeros: "12.5". */
export function plainQuantity(thousandths: number): string {
  const sign = thousandths < 0 ? '-' : '';
  const magnitude = Math.abs(thousandths);
  const fraction = String(magnitude % 1000)
    .padStart(3, '0')
    .replace(/0+$/, '');
  return `${sign}${String(Math.trunc(magnitude / 1000))}${fraction === '' ? '' : `.${fraction}`}`;
}

export const INVOICE_CSV_COLUMNS = [
  'number',
  'kind',
  'state',
  'issued_on',
  'due_on',
  'credits_number',
  'customer',
  'customer_vat_number',
  'customer_reference',
  'project',
  'line',
  'description',
  'quantity',
  'unit',
  'unit_price',
  'net',
  'tax_label',
  'tax_rate_percent',
  'invoice_net',
  'invoice_tax',
  'invoice_gross',
] as const;

/**
 * One invoice as CSV for the company's accounting tool: a row per line, the invoice's figures on
 * each row, amounts with a point and two decimals, quantities with a point. Spreadsheet formulas
 * are neutralised. A draft has no number and says so in `state`.
 */
export function invoiceCsv(detail: InvoiceDetail): string {
  const { invoice, lines } = detail;
  const totals = invoice.grossCents === null ? totalsOf(lines) : null;
  const net = invoice.netCents ?? totals?.netCents ?? 0;
  const tax = invoice.taxCents ?? totals?.taxCents ?? 0;
  const gross = invoice.grossCents ?? totals?.grossCents ?? 0;
  const rows = [INVOICE_CSV_COLUMNS.map(csvField).join(',')];
  for (const line of lines) {
    rows.push(
      [
        invoice.number ?? '',
        invoice.kind,
        invoice.state,
        invoice.issuedOn ?? '',
        invoice.dueOn ?? '',
        detail.credited?.invoice.number ?? '',
        invoice.billToName,
        invoice.billToVatNumber ?? '',
        invoice.customerReference ?? '',
        detail.project.label,
        line.position,
        line.description,
        plainQuantity(line.quantityThousandths),
        line.unit,
        plainAmount(line.unitPriceCents),
        plainAmount(line.netCents),
        line.taxLabel,
        plainAmount(line.taxRateBasisPoints),
        plainAmount(net),
        plainAmount(tax),
        plainAmount(gross),
      ]
        .map((value) => csvField(value))
        .join(','),
    );
  }
  return `${rows.join('\r\n')}\r\n`;
}

/** Things the office should check with its accountant: advice only, never a block. */
export type InvoiceAdvice =
  | 'seller-vat-number'
  | 'seller-address'
  | 'customer-address'
  | 'no-due-date'
  | 'zero-rate-without-statement';

export function invoiceAdvice(
  detail: InvoiceDetail,
  seller: { readonly sellerVatNumber: string | null; readonly sellerAddress: string } | null,
): InvoiceAdvice[] {
  const { invoice, lines } = detail;
  const advice: InvoiceAdvice[] = [];
  const vat = invoice.state === 'issued' ? invoice.sellerVatNumber : seller?.sellerVatNumber;
  const address = invoice.state === 'issued' ? invoice.sellerAddress : seller?.sellerAddress;
  if (vat === null || vat === undefined) advice.push('seller-vat-number');
  if (address === null || address === undefined || address === '') advice.push('seller-address');
  if (invoice.billToAddress === '') advice.push('customer-address');
  if (invoice.kind === 'invoice' && invoice.paymentTermDays === null) advice.push('no-due-date');
  if (lines.some((line) => line.taxRateBasisPoints === 0 && line.taxNote === null))
    advice.push('zero-rate-without-statement');
  return advice;
}

/** An approved week's minutes not billed yet. */
export const unbilledMinutes = (week: BillableSources['weeks'][number]): number =>
  Math.max(0, week.approvedMinutes - week.billedMinutes);

export type QuotedLine = BillableSources['quotationLines'][number];

/** A quoted quantity not billed yet; zero once it is reached or passed. */
export const unbilledThousandths = (line: QuotedLine): number =>
  Math.max(0, line.quantityThousandths - line.billedThousandths);

/**
 * How far billing `adding` more passes the quoted quantity; zero while it does not. Advice only:
 * the server records any quantity (ADR 0068, amendment of 23 December 2026).
 */
export const overQuoted = (line: QuotedLine, adding = 0): number =>
  Math.max(0, line.billedThousandths + adding - line.quantityThousandths);

/** The message naming a unit Flie knows, or null for one the office typed. */
export function unitKey(unit: string): MessageKey | null {
  if ((MATERIAL_UNITS as readonly string[]).includes(unit))
    return `materials.unit.${unit}` as MessageKey;
  return unit === 'hour' || unit === 'day' || unit === 'lump-sum' ? `invoices.unit.${unit}` : null;
}

/** The contract value not claimed yet; null without a contract value. */
export function unclaimedCents(sources: BillableSources): number | null {
  const total = sources.project.contractValueCents;
  return total === null ? null : Math.max(0, total - sources.progressClaimedCents);
}
