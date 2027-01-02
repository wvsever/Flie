/**
 * One reminder letter for all late invoices of a customer (BC66, ADR 0133 amendment of 2 January
 * 2027). The rules stay those of a reminder per invoice; only the paper is shared. Pure functions.
 */
import {
  askableCents,
  groupOf,
  letterTerm,
  type Channel,
  type CollectedInvoice,
} from './customer-payment-rules';

export interface LateCustomer {
  readonly key: string;
  readonly name: string;
  /** At least two, the longest late first. */
  readonly invoices: readonly CollectedInvoice[];
  readonly openCents: number;
}

const plain = (text: string): string => text.trim().replace(/\s+/g, ' ').toLowerCase();

/** The company number names a customer; without one, only the same name and address do. */
const customerKey = ({ billToVatNumber, billToName, billToAddress }: CollectedInvoice): string =>
  billToVatNumber === null
    ? JSON.stringify([plain(billToName), plain(billToAddress)])
    : plain(billToVatNumber).replace(/[^a-z0-9]/g, '');

/**
 * Customers with two or more invoices past their due day. Left out are invoices that are disputed,
 * held back, without a due day or not due yet, as the list shows them in groups of their own.
 */
export function lateCustomers(
  invoices: readonly CollectedInvoice[],
  today: string,
): readonly LateCustomer[] {
  const byCustomer = new Map<string, CollectedInvoice[]>();
  for (const invoice of invoices) {
    if (!groupOf(invoice, today).startsWith('late-')) continue;
    const key = customerKey(invoice);
    byCustomer.set(key, [...(byCustomer.get(key) ?? []), invoice]);
  }
  return [...byCustomer]
    .flatMap(([key, own]) => {
      const sorted = own.sort(
        (a, b) => (a.dueOn ?? '').localeCompare(b.dueOn ?? '') || a.number.localeCompare(b.number),
      );
      const latest = sorted.at(-1);
      return latest === undefined || sorted.length < 2
        ? []
        : [
            {
              key,
              name: latest.billToName,
              invoices: sorted,
              openCents: sorted.reduce((sum, invoice) => sum + askableCents(invoice), 0),
            },
          ];
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * One last day for the whole letter: the latest that any of its invoices gives, so nobody gets less
 * time than a reminder of their own would give. Null when no invoice gives a term.
 */
export function sharedTerm(
  invoices: readonly CollectedInvoice[],
  today: string,
  channel: Channel,
): string | null {
  return invoices.reduce<string | null>((last, invoice) => {
    const until = letterTerm(invoice, today, channel);
    return until !== null && (last === null || until > last) ? until : last;
  }, null);
}
