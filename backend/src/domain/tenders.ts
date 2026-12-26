/**
 * The facts of a public tender, kept with the quotation that prices it (BC58, ADR 0126): who asks
 * for tenders, by which procedure, and the days of the authority's letters. The server keeps the
 * facts; the browser works out every last day. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

export const TENDER_PROCEDURES = [
  'open',
  'restricted',
  'competitive-negotiated',
  'simplified-negotiated',
  'negotiated-without-notice',
  'unknown',
] as const;
export type TenderProcedure = (typeof TENDER_PROCEDURES)[number];
const ANSWERS = ['yes', 'no', 'unknown'] as const;
export type TenderAnswer = (typeof ANSWERS)[number];
const MAX_CENTS = 100_000_000_000;

export interface TenderFields {
  readonly authority: string;
  readonly reference: string | null;
  readonly procedure: TenderProcedure;
  /** Water, energy, transport and postal services, where two legal amounts differ. */
  readonly specialSectors: TenderAnswer;
  /** The last day on which the authority receives tenders. */
  readonly closesOn: LocalDate | null;
  /** Without VAT, as is the award. */
  readonly estimateCents: number | null;
  readonly bindingDays: number;
  /** Whether the documents themselves apply the article on price questions. */
  readonly priceCheck: TenderAnswer;
  readonly priceQuestionOn: LocalDate | null;
  readonly priceAnswerDays: number;
  readonly priceAnsweredOn: LocalDate | null;
  /** The day the authority sent the news that the tender was not chosen. */
  readonly refusedOn: LocalDate | null;
  readonly awardCents: number | null;
  readonly reasonsAskedOn: LocalDate | null;
  readonly reasonsSentOn: LocalDate | null;
}
export interface Tender extends TenderFields {
  readonly quotationId: string;
  readonly version: number;
}

type Read =
  | { readonly ok: true; readonly fields: TenderFields }
  | { readonly ok: false; readonly field: string; readonly reason: string };
const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
const whole = (raw: unknown, min: number, max: number): raw is number =>
  typeof raw === 'number' && Number.isSafeInteger(raw) && raw >= min && raw <= max;

const DAYS = [
  'closesOn',
  'priceQuestionOn',
  'priceAnsweredOn',
  'refusedOn',
  'reasonsAskedOn',
  'reasonsSentOn',
] as const;

/** A day that answers another cannot come before it, nor stand without it. */
const FOLLOWS = [
  ['priceAnsweredOn', 'priceQuestionOn'],
  ['reasonsAskedOn', 'refusedOn'],
  ['reasonsSentOn', 'refusedOn'],
] as const;

export function readTender(body: Readonly<Record<string, unknown>>): Read {
  const authority = textLine(body['authority'], 120);
  if (authority === undefined) return bad('authority', 'length');
  if (authority === null) return bad('authority', 'required');
  const reference = textLine(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');
  const procedure = TENDER_PROCEDURES.find((known) => known === body['procedure']);
  if (procedure === undefined) return bad('procedure', 'unknown');
  const priceCheck = ANSWERS.find((known) => known === (body['priceCheck'] ?? 'unknown'));
  if (priceCheck === undefined) return bad('priceCheck', 'unknown');
  const specialSectors = ANSWERS.find((known) => known === (body['specialSectors'] ?? 'unknown'));
  if (specialSectors === undefined) return bad('specialSectors', 'unknown');
  const bindingDays = body['bindingDays'] ?? 90;
  if (!whole(bindingDays, 1, 3650)) return bad('bindingDays', 'range');
  const priceAnswerDays = body['priceAnswerDays'] ?? 12;
  if (!whole(priceAnswerDays, 1, 365)) return bad('priceAnswerDays', 'range');

  const amounts = { estimateCents: null, awardCents: null } as Record<
    'estimateCents' | 'awardCents',
    number | null
  >;
  for (const field of ['estimateCents', 'awardCents'] as const) {
    const raw = body[field] ?? null;
    if (raw !== null && !whole(raw, 0, MAX_CENTS)) return bad(field, 'range');
    amounts[field] = raw;
  }
  const days = {} as Record<(typeof DAYS)[number], LocalDate | null>;
  for (const field of DAYS) {
    const raw = body[field] ?? null;
    if (raw !== null && !isLocalDate(raw)) return bad(field, 'date');
    days[field] = raw;
  }
  for (const [field, first] of FOLLOWS) {
    const [later, earlier] = [days[field], days[first]];
    if (later !== null && (earlier === null || later < earlier)) return bad(field, 'order');
  }
  return {
    ok: true,
    fields: {
      authority,
      reference,
      procedure,
      specialSectors,
      bindingDays,
      priceCheck,
      priceAnswerDays,
      ...amounts,
      ...days,
    },
  };
}

/** Whether a stored tender holds exactly these fields. */
export const sameTender = (stored: Tender, fields: TenderFields): boolean =>
  (Object.keys(fields) as (keyof TenderFields)[]).every((key) => stored[key] === fields[key]);
