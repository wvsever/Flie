/**
 * Money held back and guarantees (BC68, ADR 0131), and the requests to release them, as the office
 * types them. No interest and no due day is worked out here. Pure functions, no I/O.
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

export const HELD_SIDES = ['ours', 'theirs'] as const;
export const HELD_FORMS = ['money', 'bank-guarantee', 'insurance', 'deposit'] as const;
export const HELD_RULES = ['breyne', 'contract'] as const;
export const RELEASE_PARTS = ['provisional', 'final', 'other'] as const;

export const HELD_MAX = 1000;
export const RELEASES_PER_AMOUNT = 24;
const CENTS_MAX = 100_000_000_000;

export interface HeldFields {
  readonly projectId: string;
  /** 'ours': somebody holds the company's; 'theirs': the company holds a subcontractor's. */
  readonly side: (typeof HELD_SIDES)[number];
  readonly party: string;
  readonly form: (typeof HELD_FORMS)[number];
  readonly amountCents: number;
  readonly rule: (typeof HELD_RULES)[number];
  readonly condition: string | null;
  readonly reference: string | null;
  readonly heldOn: LocalDate | null;
  readonly endsOn: LocalDate | null;
  /** The company's own issued invoice the customer paid less of; only for money. */
  readonly invoiceId: string | null;
  /** The subcontractor's invoice the company paid less of; only for money. */
  readonly supplierInvoiceId: string | null;
}
export interface HeldAmount extends HeldFields {
  readonly id: string;
  readonly version: number;
}
export interface ReleaseFields {
  readonly part: (typeof RELEASE_PARTS)[number];
  readonly amountCents: number;
  readonly askedOn: LocalDate;
  readonly releasedOn: LocalDate | null;
}
export interface HeldRelease extends ReleaseFields {
  readonly id: string;
  readonly heldId: string;
}

export function readHeld(body: Body, today: LocalDate): Read<HeldFields> {
  return reading(() => {
    const heldOn = pastDay(body, 'heldOn', today);
    const endsOn = day(body, 'endsOn');
    if (heldOn !== null && endsOn !== null && endsOn < heldOn) return refuse('endsOn', 'order');
    const side = required('side', oneOf(body, 'side', HELD_SIDES));
    const rule = required('rule', oneOf(body, 'rule', HELD_RULES));
    // The Breyne Act's deposit is the contractor's own, held for the buyer.
    if (rule === 'breyne' && side !== 'ours') return refuse('rule', 'not-allowed');
    const form = required('form', oneOf(body, 'form', HELD_FORMS));
    const invoiceId = uuid(body, 'invoiceId');
    const supplierInvoiceId = uuid(body, 'supplierInvoiceId');
    // Only money is held back from an invoice, and each side has its own kind of invoice.
    if (invoiceId !== null && (form !== 'money' || side !== 'ours'))
      return refuse('invoiceId', 'not-allowed');
    if (supplierInvoiceId !== null && (form !== 'money' || side !== 'theirs'))
      return refuse('supplierInvoiceId', 'not-allowed');
    return {
      projectId: required('projectId', uuid(body, 'projectId')),
      side,
      party: required('party', text(body, 'party', 120)),
      form,
      amountCents: required('amountCents', whole(body, 'amountCents', 1, CENTS_MAX)),
      rule,
      condition: text(body, 'condition', 300),
      reference: text(body, 'reference', 60),
      heldOn,
      endsOn,
      invoiceId,
      supplierInvoiceId,
    };
  });
}

export function readRelease(body: Body, today: LocalDate): Read<ReleaseFields> {
  return reading(() => {
    const askedOn = required('askedOn', pastDay(body, 'askedOn', today));
    const releasedOn = pastDay(body, 'releasedOn', today);
    if (releasedOn !== null && releasedOn < askedOn) return refuse('releasedOn', 'order');
    return {
      part: required('part', oneOf(body, 'part', RELEASE_PARTS)),
      amountCents: required('amountCents', whole(body, 'amountCents', 1, CENTS_MAX)),
      askedOn,
      releasedOn,
    };
  });
}
