/**
 * A project's public works contract and its claims (BC25, ADR 0082): the authority, the contract's
 * own terms and the days that start or stop a period. The server keeps the facts; the browser works
 * out every deadline. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { isRecognitionCategory } from './recognitions';

export const CLAIMS_PER_CONTRACT = 200;
const MAX_CENTS = 100_000_000_000;

export interface PublicContractFields {
  readonly authority: string;
  readonly reference: string | null;
  readonly guaranteeBasisPoints: number;
  /** 0 for a contract with a single acceptance. */
  readonly warrantyMonths: number;
  /** 30, or 60 for an authority recognised for health care. */
  readonly processingDays: number;
  readonly estimatedValueCents: number | null;
  /** The day the contract was tendered or ordered. */
  readonly orderedOn: LocalDate | null;
  /** The day the works were completed, or the authority received the request for acceptance. */
  readonly completedOn: LocalDate | null;
  readonly provisionalOn: LocalDate | null;
  readonly finalOn: LocalDate | null;
  /** The recognition category or subcategory the contract documents name (BC31). */
  readonly category: string | null;
}
export interface PublicContract extends PublicContractFields {
  readonly projectId: string;
  readonly version: number;
}

export interface PublicClaimFields {
  /** The office's own name for the claim, such as its number. */
  readonly label: string;
  /** Without VAT. */
  readonly amountCents: number;
  /** The day the authority received the claim with its detailed statement. */
  readonly receivedOn: LocalDate;
  /** The day the authority's record, asking for the invoice, arrived. */
  readonly recordOn: LocalDate | null;
  readonly invoiceOn: LocalDate | null;
  /** Days suspended for another reason than a late invoice (art. 95, § 4, 2°). */
  readonly suspendedDays: number;
  readonly paidOn: LocalDate | null;
}
export interface PublicClaim extends PublicClaimFields {
  readonly id: string;
  readonly projectId: string;
  readonly version: number;
}

type Body = Readonly<Record<string, unknown>>;
type Read<T> =
  | { readonly ok: true; readonly fields: T }
  | { readonly ok: false; readonly field: string; readonly reason: string };
const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;

/** One line of text: trimmed, inner whitespace collapsed; undefined when not text or too long. */
const line = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};
const whole = (raw: unknown, min: number, max: number): raw is number =>
  typeof raw === 'number' && Number.isSafeInteger(raw) && raw >= min && raw <= max;

/** The named days, or the first one that is not a day. */
function days<K extends string>(
  body: Body,
  names: readonly K[],
): { readonly days: Readonly<Record<K, LocalDate | null>> } | { readonly wrong: K } {
  const read: Partial<Record<K, LocalDate | null>> = {};
  for (const name of names) {
    const raw = body[name] ?? null;
    if (raw !== null && !isLocalDate(raw)) return { wrong: name };
    read[name] = raw;
  }
  return { days: read as Record<K, LocalDate | null> };
}

export function readPublicContract(body: Body): Read<PublicContractFields> {
  const authority = line(body['authority'], 120);
  if (authority === undefined) return bad('authority', 'length');
  if (authority === null) return bad('authority', 'required');
  const reference = line(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');
  const guaranteeBasisPoints = body['guaranteeBasisPoints'];
  if (!whole(guaranteeBasisPoints, 0, 10_000)) return bad('guaranteeBasisPoints', 'range');
  const warrantyMonths = body['warrantyMonths'];
  if (!whole(warrantyMonths, 0, 240)) return bad('warrantyMonths', 'range');
  const processingDays = body['processingDays'];
  if (processingDays !== 30 && processingDays !== 60) return bad('processingDays', 'unknown');
  const estimatedValueCents = body['estimatedValueCents'] ?? null;
  if (estimatedValueCents !== null && !whole(estimatedValueCents, 0, MAX_CENTS))
    return bad('estimatedValueCents', 'range');
  const category = body['category'] ?? null;
  if (category !== null && !isRecognitionCategory(category)) return bad('category', 'unknown');
  const read = days(body, ['orderedOn', 'completedOn', 'provisionalOn', 'finalOn']);
  if ('wrong' in read) return bad(read.wrong, 'date');
  const { provisionalOn, finalOn } = read.days;
  if (finalOn !== null && provisionalOn !== null && finalOn < provisionalOn)
    return bad('finalOn', 'order');
  return {
    ok: true,
    fields: {
      authority,
      reference,
      guaranteeBasisPoints,
      warrantyMonths,
      processingDays,
      estimatedValueCents,
      category,
      ...read.days,
    },
  };
}

export function readPublicClaim(body: Body): Read<PublicClaimFields> {
  const label = line(body['label'], 40);
  if (label === undefined) return bad('label', 'length');
  if (label === null) return bad('label', 'required');
  const amountCents = body['amountCents'];
  if (!whole(amountCents, 1, MAX_CENTS)) return bad('amountCents', 'range');
  const suspendedDays = body['suspendedDays'] ?? 0;
  if (!whole(suspendedDays, 0, 3650)) return bad('suspendedDays', 'range');
  const read = days(body, ['receivedOn', 'recordOn', 'invoiceOn', 'paidOn']);
  if ('wrong' in read) return bad(read.wrong, 'date');
  const { receivedOn, ...later } = read.days;
  if (receivedOn === null) return bad('receivedOn', 'required');
  for (const [name, day] of Object.entries(later))
    if (day !== null && day < receivedOn) return bad(name, 'order');
  return { ok: true, fields: { label, amountCents, receivedOn, suspendedDays, ...later } };
}

export function sameClaim(a: PublicClaim, b: PublicClaim): boolean {
  return (
    [
      'projectId',
      'label',
      'amountCents',
      'receivedOn',
      'recordOn',
      'invoiceOn',
      'suspendedDays',
      'paidOn',
    ] as const
  ).every((key) => a[key] === b[key]);
}
