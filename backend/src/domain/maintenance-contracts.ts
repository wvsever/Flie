/**
 * Maintenance contracts and their renewal (BC76, ADR 0132), as the office types them from the
 * contract. The day to remind the customer is worked out in the browser. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  day,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  uuid,
  whole,
  type Body,
  type Read,
} from './record-fields';

export const CONTRACT_CUSTOMERS = ['consumer', 'business'] as const;
export const CONTRACTS_MAX = 1000;
const PRICE_MAX = 10_000_000_000;

export interface ContractFields {
  readonly worksiteId: string;
  readonly label: string;
  readonly reference: string | null;
  readonly customer: string | null;
  readonly customerKind: (typeof CONTRACT_CUSTOMERS)[number] | null;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  /** Months it renews for by itself; null when it does not. */
  readonly renewalMonths: number | null;
  readonly objectBy: LocalDate | null;
  readonly noticeMonths: number | null;
  readonly remindedOn: LocalDate | null;
  readonly endedOn: LocalDate | null;
  /** Months one invoice covers, counted from the start; null while none is made from here. */
  readonly billingMonths: number | null;
  /** The price of one such period, without VAT. */
  readonly priceCents: number | null;
  /** Months between two visits the contract promises; null when it names none. */
  readonly visitMonths: number | null;
}
export interface MaintenanceContract extends ContractFields {
  readonly id: string;
  readonly version: number;
}

export function readContract(body: Body, today: LocalDate): Read<ContractFields> {
  return reading(() => {
    const startsOn = required('startsOn', day(body, 'startsOn'));
    const endsOn = day(body, 'endsOn');
    if (endsOn !== null && endsOn < startsOn) return refuse('endsOn', 'order');
    const renewalMonths = whole(body, 'renewalMonths', 1, 120);
    if (renewalMonths !== null && endsOn === null) return refuse('endsOn', 'required');
    const objectBy = day(body, 'objectBy');
    const remindedOn = pastDay(body, 'remindedOn', today);
    if (renewalMonths === null && objectBy !== null) return refuse('objectBy', 'not-allowed');
    if (renewalMonths === null && remindedOn !== null) return refuse('remindedOn', 'not-allowed');
    if (objectBy !== null && endsOn !== null && objectBy > endsOn)
      return refuse('objectBy', 'order');
    const billingMonths = whole(body, 'billingMonths', 1, 60);
    const priceCents = whole(body, 'priceCents', 1, PRICE_MAX);
    if (billingMonths !== null && priceCents === null) return refuse('priceCents', 'required');
    if (priceCents !== null && billingMonths === null) return refuse('billingMonths', 'required');
    return {
      worksiteId: required('worksiteId', uuid(body, 'worksiteId')),
      label: required('label', text(body, 'label', 80)),
      reference: text(body, 'reference', 60),
      customer: text(body, 'customer', 120),
      customerKind: oneOf(body, 'customerKind', CONTRACT_CUSTOMERS),
      startsOn,
      endsOn,
      renewalMonths,
      objectBy,
      noticeMonths: whole(body, 'noticeMonths', 0, 24),
      remindedOn,
      endedOn: day(body, 'endedOn'),
      billingMonths,
      priceCents,
      visitMonths: whole(body, 'visitMonths', 1, 120),
    };
  });
}
