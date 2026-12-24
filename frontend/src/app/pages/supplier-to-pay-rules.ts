/**
 * Which supplier invoices are due, and what may settle one, worked out in the browser (BC70, ADR
 * 0135). Flie pays nothing. Pure functions.
 */
import { shiftDays } from '../shared/today';

export interface PayableDocument {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly companyNumber: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: string;
  readonly dueOn: string | null;
  readonly projectId: string | null;
  readonly netCents: number;
  readonly vatCents: number;
  readonly openCents: number;
  readonly approval: 'open' | 'approved' | null;
}
export interface ListedSettlement {
  readonly id: string;
  readonly invoiceId: string;
  readonly paymentId: string | null;
  readonly creditNoteId: string | null;
  readonly paidOn: string | null;
  readonly amountCents: number;
  readonly on: string;
  readonly cancelled: boolean;
}
export interface UnlinkedPayment {
  readonly paymentId: string;
  readonly companyNumber: string;
  readonly paidOn: string;
  readonly invoiceReference: string | null;
  readonly totalCents: number;
  readonly leftCents: number;
}
/** An invoice in a payment file made earlier (ADR 0179); whether the bank paid it is not known. */
export interface FiledInvoice {
  readonly fileId: string;
  readonly invoiceId: string;
  readonly amountCents: number;
  readonly payOn: string;
}
export interface ToPay {
  readonly documents: readonly PayableDocument[];
  readonly settlements: readonly ListedSettlement[];
  readonly payments: readonly UnlinkedPayment[];
  readonly filed: readonly FiledInvoice[];
  readonly truncated: boolean;
}

/** In the order the page shows them. */
export const GROUPS = ['overdue', 'week', 'later', 'no-day', 'credit', 'settled'] as const;
export type Group = (typeof GROUPS)[number];

/** Due today is not overdue; "this week" is today and the seven days after it. */
export function groupOf(document: PayableDocument, today: string): Group {
  if (document.openCents <= 0) return 'settled';
  if (document.kind === 'credit-note') return 'credit';
  if (document.dueOn === null) return 'no-day';
  if (document.dueOn < today) return 'overdue';
  return document.dueOn <= shiftDays(today, 7) ? 'week' : 'later';
}

/** What can settle an invoice: `day` is a payment that is not recorded in Flie. */
export interface Source {
  /** `payment:<id>`, `credit:<id>` or `day`, as the field's value. */
  readonly value: string;
  readonly payment: UnlinkedPayment | null;
  readonly creditNote: PayableDocument | null;
  /** The most it can settle of this invoice. */
  readonly cents: number;
}

const plain = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * The same company's payments and credit notes with something left, likeliest first: a payment
 * that names the invoice's number, then one of exactly the open amount. Never linked by itself.
 */
export function sourcesFor(invoice: PayableDocument, all: ToPay): Source[] {
  const names = (payment: UnlinkedPayment): boolean =>
    payment.invoiceReference !== null &&
    plain(payment.invoiceReference).includes(plain(invoice.number));
  const rank = (payment: UnlinkedPayment): number =>
    names(payment) ? 0 : payment.leftCents === invoice.openCents ? 1 : 2;
  const most = (cents: number): number => Math.min(cents, invoice.openCents);
  return [
    ...all.payments
      .filter(({ companyNumber }) => companyNumber === invoice.companyNumber)
      .sort((a, b) => rank(a) - rank(b) || b.paidOn.localeCompare(a.paidOn))
      .map((payment) => ({
        value: `payment:${payment.paymentId}`,
        payment,
        creditNote: null,
        cents: most(payment.leftCents),
      })),
    ...all.documents
      .filter(
        (note) =>
          note.kind === 'credit-note' &&
          note.companyNumber === invoice.companyNumber &&
          note.openCents > 0,
      )
      .map((creditNote) => ({
        value: `credit:${creditNote.id}`,
        payment: null,
        creditNote,
        cents: most(creditNote.openCents),
      })),
    { value: 'day', payment: null, creditNote: null, cents: invoice.openCents },
  ];
}
