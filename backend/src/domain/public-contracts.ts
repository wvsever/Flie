/**
 * A project's public works contract and its claims (BC25, ADR 0082): the authority, the contract's
 * own terms and the days that start or stop a period. The server keeps the facts; the browser works
 * out every deadline. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { isQuotationUnit, type QuotationUnit } from './quotations';
import { isRecognitionCategory } from './recognitions';

export const CLAIMS_PER_CONTRACT = 200;
export const EVENTS_PER_CONTRACT = 200;
const MAX_CENTS = 100_000_000_000;
/** Art. 5 of the royal decree of 14 January 2013. */
const DECREE_FROM_CENTS = 3_000_000;

/**
 * Who buys the works, as the contract documents say (art. 6, §§ 1, 7° and 4): a contracting
 * authority, a public undertaking in the special sectors, or a buyer nearly outside the decree.
 */
export const BUYERS = ['unknown', 'authority', 'undertaking', 'exempt'] as const;
export type Buyer = (typeof BUYERS)[number];
const isBuyer = (raw: unknown): raw is Buyer => BUYERS.some((one) => one === raw);

/**
 * Whether that decree applies by itself. The browser works this out for the office; a supervisor
 * may not receive the estimate, so the server answers for the site page.
 */
export function decreeByItself({
  estimatedValueCents,
  buyer,
}: Pick<PublicContractFields, 'estimatedValueCents' | 'buyer'>): 'yes' | 'no' | 'unknown' {
  if (buyer === 'exempt') return 'no';
  if (estimatedValueCents === null) return 'unknown';
  return estimatedValueCents < DECREE_FROM_CENTS ? 'no' : 'yes';
}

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
  /** The day the contract was concluded; the guarantee is due thirty days later (art. 27). */
  readonly concludedOn: LocalDate | null;
  readonly guaranteePostedOn: LocalDate | null;
  /** A separate checking period before 60 days of payment, for health care (art. 9, § 3/1). */
  readonly verificationDays: number | null;
  /** The recognition category or subcategory the contract documents name (BC31). */
  readonly category: string | null;
  readonly buyer: Buyer;
  /** The company's share of the contract value in a temporary partnership; null without one (BC31). */
  readonly ownShareBasisPoints: number | null;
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
  /** The day the notice of slower or stopped works was sent (art. 70; BC117); null for none. */
  readonly slowNoticeOn: LocalDate | null;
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
  const buyer = body['buyer'] ?? 'unknown';
  if (!isBuyer(buyer)) return bad('buyer', 'unknown');
  const ownShareBasisPoints = body['ownShareBasisPoints'] ?? null;
  if (ownShareBasisPoints !== null && !whole(ownShareBasisPoints, 1, 10_000))
    return bad('ownShareBasisPoints', 'range');
  const verificationDays = body['verificationDays'] ?? null;
  if (verificationDays !== null && !whole(verificationDays, 1, 30))
    return bad('verificationDays', 'range');
  if (verificationDays !== null && processingDays !== 60)
    return bad('verificationDays', 'needs-60');
  const read = days(body, [
    'orderedOn',
    'completedOn',
    'provisionalOn',
    'finalOn',
    'concludedOn',
    'guaranteePostedOn',
  ]);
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
      buyer,
      ownShareBasisPoints,
      verificationDays,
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
  const read = days(body, ['receivedOn', 'recordOn', 'invoiceOn', 'paidOn', 'slowNoticeOn']);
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
      'slowNoticeOn',
    ] as const
  ).every((key) => a[key] === b[key]);
}

/**
 * What a line of the detailed statement is (art. 95, § 1): points 1 and 2, 3, and 4; and the price
 * revision by the contract's own clause (art. 38/7).
 */
export const CLAIM_LINE_KINDS = ['item', 'order', 'proposed', 'revision'] as const;
export type ClaimLineKind = (typeof CLAIM_LINE_KINDS)[number];
export const LINES_PER_STATEMENT = 300;
const MAX_THOUSANDTHS = 1_000_000_000;
/** A coefficient of ten, in hundred-thousandths: far above any revision, and catches a slip. */
const MAX_FACTOR = 1_000_000;

export interface ClaimLine {
  readonly kind: ClaimLineKind;
  /** For an item of the priced list, the line it follows through every claim; null otherwise. */
  readonly itemKey: string | null;
  readonly description: string;
  readonly unit: QuotationUnit;
  readonly unitPriceCents: number;
  /** The priced list's own quantity; null for work outside it. */
  readonly listedThousandths: number | null;
  /** Carried out in this claim; negative to correct an earlier one. */
  readonly quantityThousandths: number;
  /** For a revision only: the coefficient times 100 000, and the amount it applies to. */
  readonly revisionFactor: number | null;
  readonly revisionBaseCents: number | null;
  /** What the authority's record accepts for this line; null when no correction is noted. */
  readonly acceptedCents: number | null;
}
export interface ClaimStatement {
  /** The claim's amount without VAT, which the statement supports. */
  readonly amountCents: number;
  readonly lines: readonly ClaimLine[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function readClaimLine(raw: unknown): Read<ClaimLine> {
  const body: Body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
  const kind = CLAIM_LINE_KINDS.find((each) => each === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const itemKey = body['itemKey'] ?? null;
  const listedThousandths = body['listedThousandths'] ?? null;
  if (kind === 'item') {
    if (typeof itemKey !== 'string' || !UUID.test(itemKey)) return bad('itemKey', 'uuid');
    if (!whole(listedThousandths, 1, MAX_THOUSANDTHS)) return bad('listedThousandths', 'range');
  } else if (itemKey !== null || listedThousandths !== null) return bad('itemKey', 'not-an-item');
  const revisionFactor = body['revisionFactor'] ?? null;
  const revisionBaseCents = body['revisionBaseCents'] ?? null;
  if (kind === 'revision') {
    if (!whole(revisionFactor, 1, MAX_FACTOR)) return bad('revisionFactor', 'range');
    if (!whole(revisionBaseCents, 1, MAX_CENTS)) return bad('revisionBaseCents', 'range');
  } else if (revisionFactor !== null || revisionBaseCents !== null)
    return bad('revisionFactor', 'not-a-revision');
  const description = line(body['description'], 200);
  if (description === undefined) return bad('description', 'length');
  if (description === null) return bad('description', 'required');
  const unit = body['unit'];
  if (!isQuotationUnit(unit)) return bad('unit', 'unknown');
  const unitPriceCents = body['unitPriceCents'];
  if (!whole(unitPriceCents, 0, 1_000_000_000)) return bad('unitPriceCents', 'range');
  const quantityThousandths = body['quantityThousandths'];
  if (!whole(quantityThousandths, -MAX_THOUSANDTHS, MAX_THOUSANDTHS) || quantityThousandths === 0)
    return bad('quantityThousandths', 'range');
  const acceptedCents = body['acceptedCents'] ?? null;
  if (acceptedCents !== null && !whole(acceptedCents, -MAX_CENTS, MAX_CENTS))
    return bad('acceptedCents', 'range');
  return {
    ok: true,
    fields: {
      kind,
      itemKey: itemKey,
      description,
      unit,
      unitPriceCents,
      listedThousandths: listedThousandths,
      quantityThousandths,
      revisionFactor,
      revisionBaseCents,
      acceptedCents,
    },
  };
}

/** Reads a claim's detailed statement; without lines it removes the one stored. */
export function readClaimStatement(body: Body): Read<ClaimStatement> {
  const amountCents = body['amountCents'];
  if (!whole(amountCents, 1, MAX_CENTS)) return bad('amountCents', 'range');
  const raw = body['lines'];
  if (!Array.isArray(raw)) return bad('lines', 'required');
  if (raw.length > LINES_PER_STATEMENT) return bad('lines', 'too-many');
  const lines: ClaimLine[] = [];
  const keys = new Set<string>();
  for (const each of raw) {
    const read = readClaimLine(each);
    if (!read.ok) return read;
    const { itemKey, kind } = read.fields;
    if (kind === 'revision' && lines.some((other) => other.kind === kind))
      return bad('kind', 'twice');
    if (itemKey !== null) {
      if (keys.has(itemKey)) return bad('itemKey', 'twice');
      keys.add(itemKey);
    }
    lines.push(read.fields);
  }
  return { ok: true, fields: { amountCents, lines } };
}

export const sameLines = (a: readonly ClaimLine[], b: readonly ClaimLine[]): boolean =>
  a.length === b.length &&
  a.every((one, index) => {
    const other = b[index];
    return (
      other !== undefined &&
      (Object.keys(one) as (keyof ClaimLine)[]).every((key) => one[key] === other[key])
    );
  });

/** What happened on a public contract and starts a period (BC43, ADR 0097). */
export const PUBLIC_EVENT_KINDS = [
  'circumstance',
  'authority',
  'oral-order',
  'failure-record',
  'diary-entry',
] as const;
export type PublicEventKind = (typeof PUBLIC_EVENT_KINDS)[number];

export interface PublicEventFields {
  readonly kind: PublicEventKind;
  /** When it happened or could have been known; the day the authority sent a record of failure. */
  readonly occurredOn: LocalDate;
  /** Local clock time, only for an oral order: its period runs in hours. */
  readonly occurredAt: string | null;
  readonly description: string;
  /** Its effect on time and cost, in brief. */
  readonly effect: string | null;
  /** A shorter period the authority set for the answer to its record of failure. */
  readonly answerBy: LocalDate | null;
  /** The day the office sent its notice, confirmation, answer or remarks. */
  readonly sentOn: LocalDate | null;
  /** The day the office sent the request with its figures. */
  readonly figuresSentOn: LocalDate | null;
}
export interface PublicEvent extends PublicEventFields {
  readonly id: string;
  readonly projectId: string;
  /** The site a supervisor recorded it from; null when the office did. */
  readonly worksiteId: string | null;
  readonly siteLabel: string | null;
  readonly version: number;
}
/** What a site's supervisor reads of an event recorded there. */
export type SiteEvent = Omit<
  PublicEvent,
  'projectId' | 'worksiteId' | 'siteLabel' | 'figuresSentOn' | 'version'
>;

/** Reads an event. Nothing in it lies in the future but the authority's own last day to answer. */
export function readPublicEvent(body: Body, today: LocalDate): Read<PublicEventFields> {
  const kind = PUBLIC_EVENT_KINDS.find((one) => one === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const description = line(body['description'], 500);
  if (description === undefined) return bad('description', 'length');
  if (description === null) return bad('description', 'required');
  const effect = line(body['effect'], 500);
  if (effect === undefined) return bad('effect', 'length');
  const read = days(body, ['occurredOn', 'answerBy', 'sentOn', 'figuresSentOn']);
  if ('wrong' in read) return bad(read.wrong, 'date');
  const { occurredOn } = read.days;
  if (occurredOn === null) return bad('occurredOn', 'required');
  // What does not belong to the kind is left out, so changing the kind keeps nothing hidden.
  const answerBy = kind === 'failure-record' ? read.days.answerBy : null;
  const claims = kind === 'circumstance' || kind === 'authority';
  const figuresSentOn = claims ? read.days.figuresSentOn : null;
  const { sentOn } = read.days;
  for (const [name, day] of Object.entries({ occurredOn, sentOn, figuresSentOn }))
    if (day !== null && day > today) return bad(name, 'future');
  for (const [name, day] of Object.entries({ answerBy, sentOn, figuresSentOn }))
    if (day !== null && day < occurredOn) return bad(name, 'order');
  const occurredAt = kind === 'oral-order' ? (body['occurredAt'] ?? null) : null;
  if (
    occurredAt !== null &&
    (typeof occurredAt !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(occurredAt))
  )
    return bad('occurredAt', 'time');
  return {
    ok: true,
    fields: {
      kind,
      occurredOn,
      occurredAt,
      description,
      effect,
      answerBy,
      sentOn,
      figuresSentOn,
    },
  };
}

export function sameEvent(a: PublicEvent, b: PublicEvent): boolean {
  return (
    [
      'projectId',
      'kind',
      'occurredOn',
      'occurredAt',
      'description',
      'effect',
      'answerBy',
      'sentOn',
      'figuresSentOn',
    ] as const
  ).every((key) => a[key] === b[key]);
}
