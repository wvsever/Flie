/**
 * Letters by which a creditor claims what the company owes to another company (BC82, ADR 0158).
 * No last day and no legal effect is worked out here: the browser does that, as advice. Pure
 * functions, no I/O.
 */
import { readCompanyNumber } from './chain';
import type { LocalDate } from './dates';
import {
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  whole,
  type Body,
  type Read,
} from './record-fields';

export const PAYMENT_HOLDS_MAX = 500;

export interface PaymentHoldFields {
  /** The company the money is owed to, and that the claim is against. */
  readonly partyName: string;
  readonly companyNumber: string;
  readonly claimantKind: 'bailiff' | 'tax' | 'other';
  readonly claimant: string;
  readonly reference: string | null;
  readonly receivedOn: LocalDate;
  /** Do not pay out, pay to the claimant, or a claim with rules of its own Flie knows nothing of. */
  readonly kind: 'hold' | 'pay-over' | 'other';
  readonly amountCents: number | null;
  readonly declaredOn: LocalDate | null;
  /** The day the office closed it; the only day kept outside the encrypted text. */
  readonly closedOn: LocalDate | null;
}

export function readPaymentHold(body: Body, today: LocalDate): Read<PaymentHoldFields> {
  return reading(() => {
    const partyName = required('partyName', text(body, 'partyName', 160));
    const typed = body['companyNumber'];
    const companyNumber = typeof typed === 'string' ? readCompanyNumber(typed) : null;
    if (companyNumber === null) return refuse('companyNumber', 'company-number');
    const receivedOn = required('receivedOn', pastDay(body, 'receivedOn', today));
    const declaredOn = pastDay(body, 'declaredOn', today);
    const closedOn = pastDay(body, 'closedOn', today);
    if (declaredOn !== null && declaredOn < receivedOn) return refuse('declaredOn', 'order');
    if (closedOn !== null && closedOn < receivedOn) return refuse('closedOn', 'order');
    return {
      partyName,
      companyNumber,
      claimantKind: required(
        'claimantKind',
        oneOf(body, 'claimantKind', ['bailiff', 'tax', 'other'] as const),
      ),
      claimant: required('claimant', text(body, 'claimant', 160)),
      reference: text(body, 'reference', 60),
      receivedOn,
      kind: required('kind', oneOf(body, 'kind', ['hold', 'pay-over', 'other'] as const)),
      amountCents: whole(body, 'amountCents', 1, 100_000_000_000),
      declaredOn,
      closedOn,
    };
  });
}
