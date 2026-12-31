/**
 * Supplier invoices already in Flie, as the billed amount of a prevention service's year (BC107,
 * ADR 0234 amendment of 31 December 2026). Pure functions; the office picks the documents and
 * checks the amount, because an invoice can hold more than the fixed amount.
 */

/** What this page reads of a recorded supplier invoice. */
export interface ServiceInvoice {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly supplierName: string;
  readonly issuedOn: string;
  readonly netCents: number;
}

export interface InvoiceSupplier {
  /** The name in lower case with single spaces, so two spellings of it stand together. */
  readonly key: string;
  readonly name: string;
  /** Newest first. */
  readonly documents: readonly ServiceInvoice[];
}

/** The longest invoice number the server keeps. */
export const NUMBER_MAX = 60;

const plain = (name: string): string => name.trim().replace(/\s+/g, ' ').toLowerCase();

/** Everybody who sent a document since a day, by name. */
export function suppliersSince(
  documents: readonly ServiceInvoice[],
  since: string,
): InvoiceSupplier[] {
  const found = new Map<string, ServiceInvoice[]>();
  for (const one of documents) {
    if (one.issuedOn < since) continue;
    const key = plain(one.supplierName);
    found.set(key, [...(found.get(key) ?? []), one]);
  }
  return [...found]
    .map(([key, list]) => {
      const sorted = list.sort(
        (a, b) => b.issuedOn.localeCompare(a.issuedOn) || a.number.localeCompare(b.number),
      );
      return { key, name: sorted[0]?.supplierName.trim() ?? key, documents: sorted };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** The supplier with the name in the contract, or '' when none or several could be it. */
export function contractSupplier(
  suppliers: readonly InvoiceSupplier[],
  organisation: string | null,
): string {
  const name = plain(organisation ?? '');
  if (name === '') return '';
  if (suppliers.some(({ key }) => key === name)) return name;
  const like = suppliers.filter(
    ({ key }) => key.startsWith(`${name} `) || name.startsWith(`${key} `),
  );
  return like.length === 1 ? (like[0]?.key ?? '') : '';
}

/** Without VAT; a credit note takes off. */
export const billedTotal = (documents: readonly ServiceInvoice[]): number =>
  documents.reduce(
    (sum, { kind, netCents }) => sum + (kind === 'invoice' ? netCents : -netCents),
    0,
  );

/** The numbers one after the other, oldest first, as many as fit. */
export function numbersOf(documents: readonly ServiceInvoice[]): string {
  const numbers = [...documents]
    .sort((a, b) => a.issuedOn.localeCompare(b.issuedOn) || a.number.localeCompare(b.number))
    .map(({ number }) => number.trim());
  const all = numbers.join(' + ');
  if (all.length <= NUMBER_MAX) return all;
  let text = '';
  for (const number of numbers) {
    const next = text === '' ? number : `${text} + ${number}`;
    if (next.length > NUMBER_MAX - 4) break;
    text = next;
  }
  return text === '' ? all.slice(0, NUMBER_MAX) : `${text} + …`;
}
