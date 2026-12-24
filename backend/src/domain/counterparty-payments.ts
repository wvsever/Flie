/**
 * Payments to counterparties, recorded by hand (BC3, ADR 0053 amendment): which company was paid,
 * on which day, how much and for which invoice. A record of what a person typed: Flie pays
 * nothing, blocks nothing and computes no amount to withhold; the amounts withheld are recorded as
 * the office confirmed them (BC34). Pure functions, no I/O.
 */
import { readCompanyNumber } from './chain';
import { isLocalDate, type LocalDate } from './dates';
import type { CheckOutcome } from './withholding-checks';

/** €100 million: a typing mistake above it is refused. */
export const PAYMENT_CENTS_MAX = 10_000_000_000;
export const EARLIEST_PAYMENT = '2000-01-01';
export const INVOICE_REFERENCE_MAX = 100;

/** The withholding check that counted on the payment day when the entry was recorded. */
export interface PaymentCheck {
  readonly id: string;
  readonly checkedAt: string;
  readonly outcome: CheckOutcome;
  readonly evidenceReference: string | null;
}

/** What the office withheld from a payment, per debt, in euro cents (BC34, ADR 0073 amendment). */
export interface WithheldAmounts {
  readonly rszCents: number;
  readonly taxCents: number;
  readonly rsvzCents: number;
}

/** One entry of a payment: as first recorded (revision 1) or a correction (the next ones). */
export interface PaymentEntry {
  readonly id: string;
  /** The first entry's id; the highest revision of a payment is the one that counts. */
  readonly paymentId: string;
  readonly revision: number;
  readonly companyNumber: string;
  readonly paidOn: LocalDate;
  /** Euro cents; 0 only in a correction, when the payment was not made. */
  readonly amountCents: number;
  readonly invoiceReference: string | null;
  /** Null when nothing was recorded about withholding; all 0 when nothing was withheld. */
  readonly withheld: WithheldAmounts | null;
  readonly check: PaymentCheck | null;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
}

export interface PaymentFields {
  readonly companyNumber: string;
  readonly paidOn: LocalDate;
  readonly amountCents: number;
  readonly invoiceReference: string | null;
  readonly withheld: WithheldAmounts | null;
  /** The payment and the revision this corrects; null for a new payment. */
  readonly corrects: { readonly paymentId: string; readonly revision: number } | null;
}

const isWithheld = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isSafeInteger(value) &&
  value >= 0 &&
  value <= PAYMENT_CENTS_MAX;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Reads a payment as the browser sent it. `today` is the company's day: no later payment is one made. */
export function readPayment(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: PaymentFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;

  const rawNumber = body['companyNumber'];
  if (typeof rawNumber !== 'string' || rawNumber.trim() === '')
    return bad('companyNumber', 'required');
  const companyNumber = readCompanyNumber(rawNumber);
  if (companyNumber === null) return bad('companyNumber', 'company-number');

  const rawCorrects = body['corrects'];
  let corrects: PaymentFields['corrects'] = null;
  if (rawCorrects !== undefined && rawCorrects !== null) {
    const { paymentId, revision } = rawCorrects as Readonly<Record<string, unknown>>;
    if (typeof paymentId !== 'string' || !UUID.test(paymentId))
      return bad('corrects', 'payment-id');
    if (typeof revision !== 'number' || !Number.isSafeInteger(revision) || revision < 1)
      return bad('corrects', 'revision');
    corrects = { paymentId, revision };
  }

  const paidOn = body['paidOn'];
  if (typeof paidOn !== 'string' || !isLocalDate(paidOn)) return bad('paidOn', 'date');
  if (paidOn > today) return bad('paidOn', 'future');
  if (paidOn < EARLIEST_PAYMENT) return bad('paidOn', 'range');

  const amountCents = body['amountCents'];
  if (
    typeof amountCents !== 'number' ||
    !Number.isSafeInteger(amountCents) ||
    amountCents < (corrects === null ? 1 : 0) ||
    amountCents > PAYMENT_CENTS_MAX
  )
    return bad('amountCents', 'range');

  const rawReference = body['invoiceReference'] ?? '';
  if (typeof rawReference !== 'string') return bad('invoiceReference', 'length');
  const reference = rawReference.trim().replace(/\s+/g, ' ');
  if (reference.length > INVOICE_REFERENCE_MAX) return bad('invoiceReference', 'length');

  const rawWithheld = body['withheld'] ?? null;
  let withheld: WithheldAmounts | null = null;
  if (rawWithheld !== null) {
    // A payment that was not made had nothing withheld from it.
    if (amountCents === 0) return bad('withheld', 'not-allowed');
    const { rszCents, taxCents, rsvzCents } = rawWithheld as Readonly<Record<string, unknown>>;
    if (!isWithheld(rszCents) || !isWithheld(taxCents) || !isWithheld(rsvzCents))
      return bad('withheld', 'range');
    withheld = { rszCents, taxCents, rsvzCents };
  }

  return {
    ok: true,
    fields: {
      companyNumber,
      paidOn,
      amountCents,
      invoiceReference: reference === '' ? null : reference,
      withheld,
      corrects,
    },
  };
}

/** Whether a repeated request with the same id describes the stored entry. */
export function samePayment(stored: PaymentEntry, fields: PaymentFields): boolean {
  return (
    stored.companyNumber === fields.companyNumber &&
    stored.paidOn === fields.paidOn &&
    stored.amountCents === fields.amountCents &&
    stored.invoiceReference === fields.invoiceReference &&
    stored.withheld?.rszCents === fields.withheld?.rszCents &&
    stored.withheld?.taxCents === fields.withheld?.taxCents &&
    stored.withheld?.rsvzCents === fields.withheld?.rsvzCents &&
    (fields.corrects === null
      ? stored.revision === 1
      : stored.paymentId === fields.corrects.paymentId &&
        stored.revision === fields.corrects.revision + 1)
  );
}
