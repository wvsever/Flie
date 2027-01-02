/**
 * What customers paid on issued invoices, and the reminders the office sent (BC66, ADR 0133). A
 * record of what a person typed: Flie receives no money, sends no reminder and adds no interest or
 * costs. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { MAX_CENTS } from './invoices';

export const ENTRY_KINDS = ['payment', 'withheld', 'refund', 'reminder'] as const;
export type EntryKind = (typeof ENTRY_KINDS)[number];
export const CHANNELS = ['post', 'electronic'] as const;
export type Channel = (typeof CHANNELS)[number];
export const CUSTOMER_KINDS = ['unknown', 'consumer', 'business', 'authority'] as const;
export type CustomerKind = (typeof CUSTOMER_KINDS)[number];
/** Entries of one invoice; it only bounds the listing. */
export const ENTRIES_PER_INVOICE = 100;

export interface EntryFields {
  readonly kind: EntryKind;
  readonly happenedOn: LocalDate;
  /** Euro cents, always positive; null for a reminder. */
  readonly amountCents: number | null;
  /** How a reminder was sent; null for money. */
  readonly channel: Channel | null;
}
export interface PaymentEntry extends EntryFields {
  readonly id: string;
  readonly invoiceId: string;
  readonly recordedAt: string;
}
/** Who an invoice is for, as it stands on the invoice. */
export interface BilledParty {
  readonly name: string;
  readonly address: string;
  readonly vatNumber: string | null;
}
const plain = (text: string): string => text.trim().replace(/\s+/g, ' ').toLowerCase();
/**
 * The company number names a customer; without one, only the same name and address do. The page of
 * payments groups invoices the same way (`customer-overview-rules.ts`).
 */
export const customerKey = ({ name, address, vatNumber }: BilledParty): string =>
  vatNumber === null
    ? JSON.stringify([plain(name), plain(address)])
    : plain(vatNumber).replace(/[^a-z0-9]/g, '');

export interface CollectionFields {
  readonly customerKind: CustomerKind;
  readonly disputedSince: LocalDate | null;
}
export interface Collection extends CollectionFields {
  readonly invoiceId: string;
  readonly version: number;
}

type Body = Readonly<Record<string, unknown>>;
type Read<T> =
  | { readonly ok: true; readonly fields: T }
  | { readonly ok: false; readonly field: string; readonly reason: string };
const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;

/** `issuedOn` bounds a reminder; money may come before the invoice, as an advance does. */
export function readEntry(body: Body, issuedOn: LocalDate, today: LocalDate): Read<EntryFields> {
  const kind = ENTRY_KINDS.find((known) => known === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const happenedOn = body['happenedOn'];
  if (!isLocalDate(happenedOn)) return bad('happenedOn', 'date');
  if (happenedOn > today) return bad('happenedOn', 'not-after-today');
  if (kind === 'reminder') {
    if (happenedOn < issuedOn) return bad('happenedOn', 'before-invoice');
    if ((body['amountCents'] ?? null) !== null) return bad('amountCents', 'not-allowed');
    const channel = CHANNELS.find((known) => known === body['channel']);
    if (channel === undefined) return bad('channel', 'unknown');
    return { ok: true, fields: { kind, happenedOn, amountCents: null, channel } };
  }
  const amountCents = body['amountCents'];
  if (
    typeof amountCents !== 'number' ||
    !Number.isSafeInteger(amountCents) ||
    amountCents < 1 ||
    amountCents > MAX_CENTS
  )
    return bad('amountCents', 'range');
  if ((body['channel'] ?? null) !== null) return bad('channel', 'not-allowed');
  return { ok: true, fields: { kind, happenedOn, amountCents, channel: null } };
}

export function readCollection(
  body: Body,
  issuedOn: LocalDate,
  today: LocalDate,
): Read<CollectionFields> {
  const customerKind = CUSTOMER_KINDS.find((known) => known === body['customerKind']);
  if (customerKind === undefined) return bad('customerKind', 'unknown');
  const disputedSince = body['disputedSince'] ?? null;
  if (disputedSince !== null) {
    if (!isLocalDate(disputedSince)) return bad('disputedSince', 'date');
    if (disputedSince > today) return bad('disputedSince', 'not-after-today');
    if (disputedSince < issuedOn) return bad('disputedSince', 'before-invoice');
  }
  return { ok: true, fields: { customerKind, disputedSince } };
}

/** Whether a repeated request with the same id describes the stored entry. */
export const sameEntry = (a: EntryFields, b: EntryFields): boolean =>
  a.kind === b.kind &&
  a.happenedOn === b.happenedOn &&
  a.amountCents === b.amountCents &&
  a.channel === b.channel;
