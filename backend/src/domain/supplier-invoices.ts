/**
 * Invoices and credit notes received from suppliers (BC38, ADR 0080): the main facts an
 * administrator took from the document. Flie approves, books and pays nothing with them, and a
 * record here does not say that an invoice is valid. Pure functions, no I/O.
 */
import { readCompanyNumber } from './chain';
import { isLocalDate, type LocalDate } from './dates';

/** €100 million: a typing mistake above it is refused. */
export const SUPPLIER_INVOICE_CENTS_MAX = 10_000_000_000;
export const SUPPLIER_NAME_MAX = 160;
export const SUPPLIER_INVOICE_NUMBER_MAX = 60;

export type SupplierInvoiceKind = 'invoice' | 'credit-note';

export interface SupplierInvoiceFields {
  readonly kind: SupplierInvoiceKind;
  readonly companyNumber: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: LocalDate;
  readonly dueOn: LocalDate | null;
  /** Euro cents without VAT; positive on a credit note too. */
  readonly netCents: number;
  readonly vatCents: number;
}

export interface SupplierInvoice extends SupplierInvoiceFields {
  readonly id: string;
  /** Null until a person links it to a project. */
  readonly projectId: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
}

const isCents = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isSafeInteger(value) &&
  value >= 0 &&
  value <= SUPPLIER_INVOICE_CENTS_MAX;

const readText = (value: unknown, max: number): string | null => {
  if (typeof value !== 'string') return null;
  const text = value.trim().replace(/\s+/g, ' ');
  return text === '' || text.length > max ? null : text;
};

/** Reads the facts as the browser sent them. */
export function readSupplierInvoice(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly fields: SupplierInvoiceFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const kind = body['kind'];
  if (kind !== 'invoice' && kind !== 'credit-note') return bad('kind', 'unknown');
  const rawNumber = body['companyNumber'];
  const companyNumber = typeof rawNumber === 'string' ? readCompanyNumber(rawNumber) : null;
  if (companyNumber === null) return bad('companyNumber', 'company-number');
  const supplierName = readText(body['supplierName'], SUPPLIER_NAME_MAX);
  if (supplierName === null) return bad('supplierName', 'length');
  const number = readText(body['number'], SUPPLIER_INVOICE_NUMBER_MAX);
  if (number === null) return bad('number', 'length');
  const issuedOn = body['issuedOn'];
  if (!isLocalDate(issuedOn)) return bad('issuedOn', 'date');
  const dueOn = body['dueOn'] ?? null;
  if (dueOn !== null && !isLocalDate(dueOn)) return bad('dueOn', 'date');
  const { netCents, vatCents } = body;
  if (!isCents(netCents)) return bad('netCents', 'range');
  if (!isCents(vatCents)) return bad('vatCents', 'range');
  return {
    ok: true,
    fields: { kind, companyNumber, supplierName, number, issuedOn, dueOn, netCents, vatCents },
  };
}

/** Whether a repeated request with the same id describes the stored record. */
export const sameSupplierInvoice = (a: SupplierInvoiceFields, b: SupplierInvoiceFields): boolean =>
  a.kind === b.kind &&
  a.companyNumber === b.companyNumber &&
  a.supplierName === b.supplierName &&
  a.number === b.number &&
  a.issuedOn === b.issuedOn &&
  a.dueOn === b.dueOn &&
  a.netCents === b.netCents &&
  a.vatCents === b.vatCents;
