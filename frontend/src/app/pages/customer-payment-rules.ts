/**
 * What is open on an invoice and how late it is, worked out in the browser (BC66, ADR 0133), and
 * the term a first reminder gives a consumer: art. XIX.2 of the Economic Law Code, with working
 * days as art. I.1, 9° counts them. Interest and costs are in
 * `late-claim-rules.ts` and never part of what is open. Pure functions.
 */
import { ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import type { BankInvoice } from './bank-file-rules';
import { daysBetween } from './payment-advice-rules';

export const ENTRY_KINDS = ['payment', 'withheld', 'refund', 'reminder'] as const;
export type EntryKind = (typeof ENTRY_KINDS)[number];
export type Channel = 'post' | 'electronic';
export const CUSTOMER_KINDS = ['unknown', 'consumer', 'business', 'authority'] as const;
export type CustomerKind = (typeof CUSTOMER_KINDS)[number];

export interface PaymentEntry {
  readonly id: string;
  readonly kind: EntryKind;
  readonly happenedOn: string;
  readonly amountCents: number | null;
  readonly channel: Channel | null;
}
export interface CollectedInvoice {
  readonly id: string;
  readonly number: string;
  readonly projectLabel: string;
  readonly billToName: string;
  readonly billToAddress: string;
  readonly billToVatNumber: string | null;
  readonly customerReference: string | null;
  readonly issuedOn: string;
  readonly dueOn: string | null;
  readonly grossCents: number;
  readonly creditedCents: number;
  readonly heldCents: number;
  readonly sellerName: string;
  readonly sellerAddress: string;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
  readonly customerKind: CustomerKind;
  readonly disputedSince: string | null;
  readonly version: number;
  readonly entries: readonly PaymentEntry[];
}
export interface CustomerPayments {
  readonly enabled: boolean;
  readonly years: number;
  readonly invoices: readonly CollectedInvoice[];
  readonly truncated: boolean;
}

/** What is left to pay; below zero when the customer paid too much. */
export function openCents(invoice: CollectedInvoice): number {
  return invoice.entries.reduce(
    (open, { kind, amountCents }) =>
      kind === 'refund' ? open + (amountCents ?? 0) : open - (amountCents ?? 0),
    invoice.grossCents - invoice.creditedCents,
  );
}

/** What of the open amount the customer holds back until a release (BC68, ADR 0172). */
export const heldOpenCents = (invoice: CollectedInvoice): number =>
  Math.max(0, Math.min(invoice.heldCents, openCents(invoice)));

/** What can be asked now: the open amount without what is held back. */
export const askableCents = (invoice: CollectedInvoice): number =>
  openCents(invoice) - heldOpenCents(invoice);

/** An invoice as a bank's statement is compared with it (ADR 0178). */
export function customerBankInvoice(invoice: CollectedInvoice): BankInvoice {
  const { id, number, billToName, issuedOn, entries } = invoice;
  const open = openCents(invoice);
  const asked = askableCents(invoice) || open;
  return {
    id,
    number,
    ownNumber: true,
    name: billToName,
    issuedOn,
    openCents: open,
    askedCents: asked,
    amounts: [open, asked],
    files: [],
    entries,
  };
}

/**
 * The invoices on which a customer paid too much, or got money back, as money that went out is
 * compared with them. Null for any other. A supplier can use the same number, so the number alone
 * is not enough here.
 */
export function refundBankInvoice(invoice: CollectedInvoice): BankInvoice | null {
  const over = Math.max(0, -openCents(invoice));
  if (over === 0 && !invoice.entries.some(({ kind }) => kind === 'refund')) return null;
  return {
    ...customerBankInvoice(invoice),
    ownNumber: false,
    openCents: over,
    askedCents: over,
    amounts: [over],
    entries: invoice.entries.flatMap((entry) =>
      entry.kind === 'refund' ? [{ ...entry, kind: 'payment' }] : [],
    ),
  };
}

/** In the order the page shows them. */
export const GROUPS = [
  'late-more',
  'late-60',
  'late-30',
  'not-due',
  'no-day',
  'disputed',
  'held',
  'overpaid',
  'settled',
] as const;
export type Group = (typeof GROUPS)[number];

/** Late counts from the day after the due day. A settled invoice is never late or disputed. */
export function groupOf(invoice: CollectedInvoice, today: string): Group {
  const open = openCents(invoice);
  if (open < 0) return 'overpaid';
  if (open === 0) return 'settled';
  if (invoice.disputedSince !== null) return 'disputed';
  if (askableCents(invoice) === 0) return 'held';
  if (invoice.dueOn === null) return 'no-day';
  const late = daysBetween(invoice.dueOn, today);
  if (late <= 0) return 'not-due';
  return late <= 30 ? 'late-30' : late <= 60 ? 'late-60' : 'late-more';
}

/** Every day but Sundays and public holidays; a Saturday is one too. */
function isWorkingDay(day: string): boolean {
  return (
    new Date(`${day}T00:00:00Z`).getUTCDay() !== 0 &&
    !belgianPublicHolidays(Number(day.slice(0, 4))).some(({ date }) => date === day)
  );
}

/** The third working day after `sentOn`; when that is a Saturday, the working day after it. */
function thirdWorkingDay(sentOn: string): string {
  let day = sentOn;
  for (let found = 0; found < 3;) {
    day = shiftDays(day, 1);
    if (isWorkingDay(day)) found += 1;
  }
  while (new Date(`${day}T00:00:00Z`).getUTCDay() === 6 || !isWorkingDay(day))
    day = shiftDays(day, 1);
  return day;
}

/**
 * The fourteen calendar days a first reminder gives a consumer: from the third working day after
 * it was posted, or from the day after it was sent electronically. Both days are in the term.
 */
export function consumerTerm(
  sentOn: string,
  channel: Channel,
): { readonly from: string; readonly until: string } {
  const from = channel === 'post' ? thirdWorkingDay(sentOn) : shiftDays(sentOn, 1);
  return { from, until: shiftDays(from, 13) };
}

/**
 * The last day the reminder written today and sent through `channel` gives: that of the first reminder, also in a later one
 * sent while its term still runs. Null when no such term runs: after it ended, and for a customer
 * who is not a private person.
 */
export function letterTerm(
  invoice: CollectedInvoice,
  today: string,
  channel: Channel = 'post',
): string | null {
  if (invoice.customerKind !== 'consumer' && invoice.customerKind !== 'unknown') return null;
  const [first] = remindersOf(invoice);
  if (first === undefined) return consumerTerm(today, channel).until;
  const { until } = consumerTerm(first.happenedOn, first.channel ?? 'post');
  return until < today ? null : until;
}

/** The reminders of an invoice, oldest first. */
export const remindersOf = (invoice: CollectedInvoice): readonly PaymentEntry[] =>
  invoice.entries.filter(({ kind }) => kind === 'reminder');

/** What to say when the server did not store an entry on a customer's invoice. */
export function entryRefusal(error: unknown): MessageKey {
  const reason = error instanceof ApiError ? error.reason : null;
  switch (reason) {
    case 'switched-off':
    case 'too-many-records':
    case 'not-after-today':
    case 'before-invoice':
      return `customerPayments.error.${reason}`;
    // Somebody recorded this payment meanwhile, on another invoice or for another amount.
    case 'mutation-reused':
      return 'bankFile.reused';
    default:
      return 'customerPayments.failed';
  }
}
