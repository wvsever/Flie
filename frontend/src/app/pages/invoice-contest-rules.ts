/**
 * What an invoice asks beyond what was ordered and delivered, for the letter that contests it
 * (BC124, ADR 0226). The server compared the document with its orders (BC13); this puts an amount
 * on what differs. A start for the letter only: a person decides. Pure functions.
 */
import type { InvoiceMatch, PurchaseOrder } from '../api/models';
import { parseAmountCents } from '../shared/quotations';
import type { PayableDocument } from './supplier-to-pay-rules';

type ContestedDocument = InvoiceMatch['invoice'];
export interface ContestedInvoice extends ContestedDocument {
  readonly vatCents: number;
}
export interface InvoiceAnswer {
  readonly answer: 'agreed' | 'contested';
  readonly answeredOn: string | null;
  readonly disputedCents: number | null;
  readonly letter: string | null;
  readonly solvedOn: string | null;
  readonly version: number;
}
export interface InvoiceAnswerView {
  readonly invoice: ContestedInvoice;
  readonly answer: InvoiceAnswer | null;
}
/** A line on the list of answers. */
export interface AnsweredInvoice {
  readonly id: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: string;
  readonly recordedAt: string;
  readonly totalCents: number;
  readonly openCents: number;
  readonly disputedNowCents: number;
  readonly approval: 'open' | 'approved' | null;
  readonly waiting: boolean;
  readonly answer: Omit<InvoiceAnswer, 'letter'> | null;
}
export interface AnswerList {
  readonly days: number;
  readonly invoices: readonly AnsweredInvoice[];
}

export interface TooMany {
  readonly item: string;
  readonly unit: PurchaseOrder['lines'][number]['unit'];
  readonly invoicedThousandths: number;
  readonly receivedThousandths: number;
  /** What this invoice asks too many of. */
  readonly quantityThousandths: number;
  /** Without VAT; null where the order has no price. */
  readonly netCents: number | null;
}
export interface Differences {
  readonly tooMany: readonly TooMany[];
  /** What the invoice asks above the orders' prices for the same quantities, without VAT. */
  readonly priceCents: number;
}

export function differencesOf(view: InvoiceMatch): Differences {
  const tooMany = view.orders.flatMap(({ order, lines, excess }) =>
    excess.flatMap(({ orderLine, invoicedThousandths, receivedThousandths }) => {
      const line = order.lines[orderLine - 1];
      const own = lines.find((each) => each.orderLine === orderLine)?.quantityThousandths ?? 0;
      // Other invoices count in the total, but this letter is about this one.
      const quantityThousandths = Math.min(own, invoicedThousandths - receivedThousandths);
      return line === undefined || quantityThousandths <= 0
        ? []
        : [
            {
              item: line.item,
              unit: line.unit,
              invoicedThousandths,
              receivedThousandths,
              quantityThousandths,
              netCents:
                line.unitPriceCents === null
                  ? null
                  : Math.round((quantityThousandths * line.unitPriceCents) / 1000),
            },
          ];
    }),
  );
  const expected = view.amount?.differs === true ? view.amount.expectedCents : null;
  return {
    tooMany,
    priceCents: expected === null ? 0 : Math.max(0, view.invoice.netCents - expected),
  };
}

/** The amount in dispute with VAT, in the invoice's own proportion; null when nothing says one. */
export function disputedCents(
  { tooMany, priceCents }: Differences,
  { netCents, vatCents }: Pick<ContestedInvoice, 'netCents' | 'vatCents'>,
): number | null {
  const net = Math.min(
    netCents,
    tooMany.reduce((sum, line) => sum + (line.netCents ?? 0), priceCents),
  );
  return net <= 0 ? null : Math.round((net * (netCents + vatCents)) / netCents);
}

/** Another invoice of the same supplier in the same letter. */
export interface OtherInvoice {
  readonly invoice: ContestedInvoice;
  readonly match: InvoiceMatch;
  readonly version: number;
  /** As typed. */
  readonly amount: string;
  /** What the server holds since this page saved it. */
  readonly saved: { readonly cents: number; readonly letter: string } | null;
}

/** The typed amount in dispute: more than nothing, and at most the whole invoice. */
export function contestedCents(
  amount: string,
  { netCents, vatCents }: Pick<ContestedInvoice, 'netCents' | 'vatCents'>,
): number | null {
  const cents = parseAmountCents(amount);
  return cents !== null && cents > 0 && cents <= netCents + vatCents ? cents : null;
}
export const otherCents = ({ amount, invoice }: OtherInvoice): number | null =>
  contestedCents(amount, invoice);

/** The same supplier's invoices with something to pay, not approved and with nothing in dispute. */
export function alsoContestable(
  documents: readonly PayableDocument[],
  { id, companyNumber }: Pick<ContestedInvoice, 'id' | 'companyNumber'>,
): PayableDocument[] {
  return documents.filter(
    (one) =>
      one.kind === 'invoice' &&
      one.id !== id &&
      one.companyNumber === companyNumber &&
      one.openCents > 0 &&
      one.approval !== 'approved' &&
      (one.disputedCents ?? 0) === 0,
  );
}
