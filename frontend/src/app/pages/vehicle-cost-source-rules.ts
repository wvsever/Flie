/**
 * Supplier invoices and approved receipts already in Flie, as a start for a vehicle's cost (BC45,
 * ADR 0215 amendment of 30 December 2026). Pure functions; the office chooses the vehicle and
 * checks the line before it is saved.
 */
import type { ExpenseReceipt } from '../api/models';
import type { CostKind, VehicleCost } from './vehicle-cost-rules';

/** The longest note the server keeps. */
const NOTE_MAX = 100;

/** What this page reads of a recorded supplier invoice. */
export interface ReceivedInvoice {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly supplierName: string;
  readonly issuedOn: string;
  readonly netCents: number;
}

export interface CostSource {
  readonly id: string;
  readonly from: 'invoice' | 'receipt';
  /** `credit` for a supplier's credit note. */
  readonly entry: 'cost' | 'credit';
  readonly costOn: string;
  /** Without VAT for an invoice; as paid for a receipt. */
  readonly amountCents: number;
  /** The supplier and the invoice number; never a worker's name or their own words. */
  readonly note: string | null;
  /** Known for a fuel receipt only. */
  readonly kind: CostKind | null;
}

const noteOf = (...parts: readonly (string | null)[]): string | null => {
  const text = parts
    .filter((part) => part !== null && part.trim() !== '')
    .join(' ')
    .slice(0, NOTE_MAX)
    .trim();
  return text === '' ? null : text;
};
const newestFirst = (a: CostSource, b: CostSource): number =>
  b.costOn.localeCompare(a.costOn) || (a.note ?? '').localeCompare(b.note ?? '');

/** Invoices, or credit notes, since a day. */
export const invoiceSources = (
  invoices: readonly ReceivedInvoice[],
  since: string,
  wanted: ReceivedInvoice['kind'] = 'invoice',
): CostSource[] =>
  invoices
    .filter(({ kind, issuedOn, netCents }) => kind === wanted && issuedOn >= since && netCents > 0)
    .map((invoice): CostSource => ({
      id: invoice.id,
      from: 'invoice',
      entry: wanted === 'invoice' ? 'cost' : 'credit',
      costOn: invoice.issuedOn,
      amountCents: invoice.netCents,
      note: noteOf(invoice.supplierName, invoice.number),
      kind: null,
    }))
    .sort(newestFirst);

/** Receipts somebody approved. */
export const receiptSources = (receipts: readonly ExpenseReceipt[]): CostSource[] =>
  receipts
    .filter(({ state }) => state === 'approved')
    .map((receipt): CostSource => ({
      id: receipt.id,
      from: 'receipt',
      entry: 'cost',
      costOn: receipt.spentOn,
      amountCents: receipt.amountCents,
      note: noteOf(receipt.supplierName, receipt.invoiceNumber),
      kind: receipt.category === 'fuel' ? 'fuel' : null,
    }))
    .sort(newestFirst);

const sameEntry = (source: CostSource, { entry }: VehicleCost): boolean =>
  source.entry === (entry ?? 'cost');

/**
 * Whether a line of that day looks like this one: the same note, or the same amount where the
 * receipt names no supplier. A hint only, because one invoice can cover several vehicles.
 */
export const looksRecorded = (source: CostSource, costs: readonly VehicleCost[]): boolean =>
  costs.some(
    (cost) =>
      sameEntry(source, cost) &&
      cost.costOn === source.costOn &&
      (source.note === null ? cost.amountCents === source.amountCents : cost.note === source.note),
  );

/** How much of an invoice stands with vehicles already, and what is left. */
export interface Division {
  readonly recordedCents: number;
  /** Never below zero. */
  readonly restCents: number;
  /** Of a line recorded already, as a start for the next vehicle. */
  readonly kind: CostKind | null;
}

/**
 * Adds up the lines of an invoice's day with its supplier and number. A receipt is not divided: its
 * amount has VAT and the lines may not. A line whose day or note was changed is not found.
 */
export function divisionOf(source: CostSource, costs: readonly VehicleCost[]): Division {
  const lines =
    source.from === 'invoice' && source.note !== null
      ? costs.filter(
          (cost) =>
            sameEntry(source, cost) && cost.costOn === source.costOn && cost.note === source.note,
        )
      : [];
  const recordedCents = lines.reduce((sum, { amountCents }) => sum + amountCents, 0);
  return {
    recordedCents,
    restCents: Math.max(0, source.amountCents - recordedCents),
    kind: lines.at(-1)?.kind ?? source.kind,
  };
}

/** The source as the next line starts: with what is left, or whole when nothing is. */
export function nextLine(source: CostSource, costs: readonly VehicleCost[]): CostSource {
  const { recordedCents, restCents, kind } = divisionOf(source, costs);
  return recordedCents === 0 || restCents === 0
    ? source
    : { ...source, amountCents: restCents, kind };
}
