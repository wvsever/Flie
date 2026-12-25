/**
 * The advance on a public works contract (BC81, ADR 0157): what the office reads in the contract
 * documents. Whether one is due and how much is worked out in the browser, as advice. Pure
 * functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  answer,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  whole,
  type Body,
  type Read,
} from './record-fields';

export interface PublicAdvanceFields {
  readonly authorityKind: 'public' | 'other' | null;
  readonly procedure: 'published' | 'unpublished' | 'unpublished-other' | null;
  /** Financing, leasing, rent, insurance or a subscription: outside the Act's duty. */
  readonly excludedKind: boolean;
  readonly durationTenths: number | null;
  readonly documentsBasisPoints: number | null;
  readonly vat: '21' | '12' | '6' | '0' | 'reverse';
  readonly ownSetOff: boolean;
  /** Given for very large investments beforehand (art. 12/4, § 2, 4°), with its percentage. */
  readonly higherAdvance: boolean;
  readonly higherBasisPoints: number | null;
  readonly askedOn: LocalDate | null;
  readonly receivedOn: LocalDate | null;
  readonly receivedCents: number | null;
}

export function readPublicAdvance(body: Body, today: LocalDate): Read<PublicAdvanceFields> {
  return reading(() => {
    const receivedOn = pastDay(body, 'receivedOn', today);
    const receivedCents = whole(body, 'receivedCents', 1, 100_000_000_000);
    const askedOn = pastDay(body, 'askedOn', today);
    if (receivedOn === null && receivedCents !== null) return refuse('receivedOn', 'required');
    if (receivedOn !== null && receivedCents === null) return refuse('receivedCents', 'required');
    if (askedOn !== null && receivedOn !== null && receivedOn < askedOn)
      return refuse('receivedOn', 'order');
    const higherAdvance = answer(body, 'higherAdvance') ?? false;
    const higherBasisPoints = whole(body, 'higherBasisPoints', 1, 5000);
    if (higherBasisPoints !== null && !higherAdvance)
      return refuse('higherBasisPoints', 'not-allowed');
    return {
      authorityKind: oneOf(body, 'authorityKind', ['public', 'other'] as const),
      procedure: oneOf(body, 'procedure', [
        'published',
        'unpublished',
        'unpublished-other',
      ] as const),
      excludedKind: required('excludedKind', answer(body, 'excludedKind')),
      durationTenths: whole(body, 'durationTenths', 1, 6000),
      documentsBasisPoints: whole(body, 'documentsBasisPoints', 1, 2000),
      vat: required('vat', oneOf(body, 'vat', ['21', '12', '6', '0', 'reverse'] as const)),
      ownSetOff: required('ownSetOff', answer(body, 'ownSetOff')),
      higherAdvance,
      higherBasisPoints,
      askedOn,
      receivedOn,
      receivedCents,
    };
  });
}
