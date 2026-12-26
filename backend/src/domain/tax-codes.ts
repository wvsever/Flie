/**
 * The company's own tax codes, one list for quotations and invoices (ADR 0067 and ADR 0068,
 * amendments of 23 December 2026). An administrator types a label, a rate and, when wanted, a
 * statement to print on invoices. Flie ships no rate, no code and no statement, and says nothing
 * about which one the law asks for. Pure functions, no I/O.
 */
export const TAX_LABEL_MAX = 40;
/** Room for a statement a VAT decree prescribes, in Dutch and in French (ADR 0165). */
export const TAX_NOTE_MAX = 2000;
/** What the older column holds; a longer statement goes in its own (migration 0220). */
export const SHORT_TAX_NOTE_MAX = 300;
/** 100%, in hundredths of a percent. */
export const RATE_MAX_BASIS_POINTS = 10_000;

export interface TaxCode {
  readonly id: string;
  /** Never changes once made, and neither does the rate: another rate is another code. */
  readonly label: string;
  /** Hundredths of a percent: 2100 is 21%. */
  readonly rateBasisPoints: number;
  /** A statement the company wants printed on an invoice with a line at this code, as typed. */
  readonly invoiceNote: string | null;
  /** A code that is not active stays on the lines that name it and is refused on new ones. */
  readonly active: boolean;
  readonly version: number;
}

type Problem = { readonly field: string; readonly reason: string };

const clean = (raw: string): string => raw.trim().replace(/\s+/g, ' ');

/** Reads the statement to print: one line of text, or null when there is none. */
export function readInvoiceNote(raw: unknown): string | null | Problem {
  if (raw === null || raw === undefined) return null;
  if (typeof raw !== 'string') return { field: 'invoiceNote', reason: 'text' };
  const value = clean(raw);
  if (value.length > TAX_NOTE_MAX) return { field: 'invoiceNote', reason: 'length' };
  return value === '' ? null : value;
}

/** Reads a new code's label, rate and statement. */
export function readTaxCode(
  body: Readonly<Record<string, unknown>>,
): Pick<TaxCode, 'label' | 'rateBasisPoints' | 'invoiceNote'> | Problem {
  const label = typeof body['label'] === 'string' ? clean(body['label']) : '';
  if (label === '' || label.length > TAX_LABEL_MAX) return { field: 'label', reason: 'required' };
  const rate = body['rateBasisPoints'];
  if (
    typeof rate !== 'number' ||
    !Number.isSafeInteger(rate) ||
    rate < 0 ||
    rate > RATE_MAX_BASIS_POINTS
  )
    return { field: 'rateBasisPoints', reason: 'range' };
  const invoiceNote = readInvoiceNote(body['invoiceNote']);
  if (invoiceNote !== null && typeof invoiceNote !== 'string') return invoiceNote;
  return { label, rateBasisPoints: rate, invoiceNote };
}
