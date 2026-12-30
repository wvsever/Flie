/**
 * What settled a supplier's invoice (BC70, ADR 0135): a payment recorded in Flie, a credit note, or
 * a payment on a typed day. A credit note that the supplier paid back is settled by a typed day of
 * its own. A record of what a person linked: Flie pays nothing, prepares no
 * transfer and gives no payment instruction. Pure functions, no I/O.
 */
import { EARLIEST_PAYMENT } from './counterparty-payments';
import { isLocalDate, type LocalDate } from './dates';

/** The largest invoice with VAT: twice the largest amount of one field. */
export const SETTLEMENT_CENTS_MAX = 20_000_000_000;

export interface SettlementFields {
  /** Exactly one of the three is set. */
  readonly paymentId: string | null;
  readonly creditNoteId: string | null;
  readonly paidOn: LocalDate | null;
  /** Euro cents with VAT, what was withheld for RSZ, tax or RSVZ included. */
  readonly amountCents: number;
}
export interface Settlement extends SettlementFields {
  readonly id: string;
  readonly invoiceId: string;
  readonly recordedAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function readSettlement(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: SettlementFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const paymentId = body['paymentId'] ?? null;
  const creditNoteId = body['creditNoteId'] ?? null;
  const paidOn = body['paidOn'] ?? null;
  if ([paymentId, creditNoteId, paidOn].filter((source) => source !== null).length !== 1)
    return bad('paymentId', 'one-source');
  if (paymentId !== null && (typeof paymentId !== 'string' || !UUID.test(paymentId)))
    return bad('paymentId', 'uuid');
  if (creditNoteId !== null && (typeof creditNoteId !== 'string' || !UUID.test(creditNoteId)))
    return bad('creditNoteId', 'uuid');
  if (paidOn !== null) {
    if (!isLocalDate(paidOn)) return bad('paidOn', 'date');
    if (paidOn > today) return bad('paidOn', 'future');
    if (paidOn < EARLIEST_PAYMENT) return bad('paidOn', 'range');
  }
  const amountCents = body['amountCents'];
  if (
    typeof amountCents !== 'number' ||
    !Number.isSafeInteger(amountCents) ||
    amountCents < 1 ||
    amountCents > SETTLEMENT_CENTS_MAX
  )
    return bad('amountCents', 'range');
  return { ok: true, fields: { paymentId, creditNoteId, paidOn, amountCents } };
}

/** Whether a repeated request with the same id describes the stored settlement. */
export const sameSettlement = (a: SettlementFields, b: SettlementFields): boolean =>
  a.paymentId === b.paymentId &&
  a.creditNoteId === b.creditNoteId &&
  a.paidOn === b.paidOn &&
  a.amountCents === b.amountCents;
