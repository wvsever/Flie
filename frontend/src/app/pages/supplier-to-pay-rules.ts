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
  /** Held back by the company until a release (BC68). Absent in an answer from before it. */
  readonly heldCents?: number;
  /** Contested and still in dispute (BC124). Absent in an answer from before it. */
  readonly disputedCents?: number;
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
/** A worker's receipt that looks like an open invoice; the server compares them (BC14). */
export interface ReceiptMatch {
  readonly invoiceId: string;
  readonly receiptId: string;
  readonly spentOn: string;
  readonly amountCents: number;
  readonly repaidOn: string | null;
}
/** Refusals of a settlement that have a text of their own. */
export const SETTLEMENT_REFUSALS: ReadonlySet<string> = new Set([
  'over-payment',
  'over-credit-note',
  'over-invoice',
  'already-settled',
  'other-company',
  'future',
]);
export interface ToPay {
  readonly documents: readonly PayableDocument[];
  readonly settlements: readonly ListedSettlement[];
  readonly payments: readonly UnlinkedPayment[];
  readonly filed: readonly FiledInvoice[];
  /** Absent in an answer from before it. */
  readonly receipts?: readonly ReceiptMatch[];
  readonly truncated: boolean;
}

/** In the order the page shows them. */
export const GROUPS = [
  'overdue',
  'week',
  'later',
  'no-day',
  'held',
  'disputed',
  'credit',
  'settled',
] as const;
export type Group = (typeof GROUPS)[number];

/** What of the open amount the company holds back; never more than what is open. */
export const heldBackOf = ({ kind, openCents, heldCents = 0 }: PayableDocument): number =>
  kind === 'invoice' ? Math.max(0, Math.min(openCents, heldCents)) : 0;

/** What of the rest is contested and in dispute. */
export const disputedOf = (document: PayableDocument): number =>
  document.kind === 'invoice'
    ? Math.max(0, Math.min(document.openCents - heldBackOf(document), document.disputedCents ?? 0))
    : 0;

/** What the supplier can ask now: what is open without what is held back or in dispute. */
export const askedCents = (document: PayableDocument): number =>
  document.openCents - heldBackOf(document) - disputedOf(document);

/** What to propose for a payment: once only held or disputed money is left, that. */
export const proposedCents = (document: PayableDocument): number =>
  askedCents(document) || document.openCents;

/** What to fill in for a payment to make now: never what is in dispute; null when only that is left. */
export const payNowCents = (document: PayableDocument): number | null =>
  document.openCents <= 0 ? 0 : askedCents(document) || heldBackOf(document) || null;

/** Due today is not overdue; "this week" is today and the seven days after it. */
export function groupOf(document: PayableDocument, today: string): Group {
  if (document.openCents <= 0) return 'settled';
  if (document.kind === 'credit-note') return 'credit';
  if (askedCents(document) === 0) return disputedOf(document) > 0 ? 'disputed' : 'held';
  if (document.dueOn === null) return 'no-day';
  if (document.dueOn < today) return 'overdue';
  return document.dueOn <= shiftDays(today, 7) ? 'week' : 'later';
}

/** The same company's credit notes with something left to set off, for an invoice still open. */
export const creditsFor = (invoice: PayableDocument, all: ToPay): PayableDocument[] =>
  invoice.kind !== 'invoice' || invoice.openCents <= 0
    ? []
    : all.documents.filter(
        (note) =>
          note.kind === 'credit-note' &&
          note.companyNumber === invoice.companyNumber &&
          note.openCents > 0,
      );

/** What can settle an invoice: `day` is a payment that is not recorded in Flie. */
export interface Source {
  /** `payment:<id>`, `credit:<id>` or `day`, as the field's value. */
  readonly value: string;
  readonly payment: UnlinkedPayment | null;
  readonly creditNote: PayableDocument | null;
  /** What the form proposes to settle of this invoice; the office can type another amount. */
  readonly cents: number;
}

const plain = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Whether a payment's own reference names this invoice; a number without letters or digits never. */
export const names = (payment: UnlinkedPayment, number: string): boolean =>
  payment.invoiceReference !== null &&
  plain(number) !== '' &&
  plain(payment.invoiceReference).includes(plain(number));

/**
 * The same company's payments and credit notes with something left, likeliest first: a payment
 * that names the invoice's number, then one of exactly the amount asked now. Never linked by itself.
 */
export function sourcesFor(invoice: PayableDocument, all: ToPay): Source[] {
  // A credit note that is not set off can only be paid back.
  if (invoice.kind === 'credit-note')
    return [{ value: 'day', payment: null, creditNote: null, cents: invoice.openCents }];
  const rank = (payment: UnlinkedPayment): number =>
    names(payment, invoice.number) ? 0 : payment.leftCents === proposedCents(invoice) ? 1 : 2;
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
    ...creditsFor(invoice, all).map((creditNote) => ({
      value: `credit:${creditNote.id}`,
      payment: null,
      creditNote,
      cents: most(creditNote.openCents),
    })),
    { value: 'day', payment: null, creditNote: null, cents: proposedCents(invoice) },
  ];
}

/** An invoice that a payment may settle, with the most it can settle of it. */
export interface Target {
  readonly invoice: PayableDocument;
  readonly cents: number;
}

/**
 * The same company's open invoices for a payment with something left, likeliest first: one the
 * payment names, then one of exactly what is left, then by due day. Never linked by itself.
 */
export function targetsFor(payment: UnlinkedPayment, all: ToPay): Target[] {
  const rank = (invoice: PayableDocument): number =>
    names(payment, invoice.number) ? 0 : proposedCents(invoice) === payment.leftCents ? 1 : 2;
  const day = (invoice: PayableDocument): string => invoice.dueOn ?? '9999-12-31';
  return all.documents
    .filter(
      (document) =>
        document.kind === 'invoice' &&
        document.companyNumber === payment.companyNumber &&
        document.openCents > 0,
    )
    .sort((a, b) => rank(a) - rank(b) || day(a).localeCompare(day(b)))
    .map((invoice) => ({ invoice, cents: Math.min(payment.leftCents, invoice.openCents) }));
}
