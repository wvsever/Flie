/**
 * Work inside a customer's business that stays in use, and work that can cause fire (BC61,
 * ADR 0121; Code of well-being at work, arts. III.3-27 and III.3-28; Well-being Act, art. 10).
 * One optional record per work order: two marks, what the company tells the customer, and the days
 * on which papers went back and forth. The customer decides whether its permission is needed and
 * signs on paper; Flie decides nothing and blocks nothing. Pure rules, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const FIRE_TEXT_MAX = 2000;
export const FIRE_PLACE_MAX = 200;

export const FIRE_KINDS = [
  'welding',
  'cutting',
  'grinding',
  'soldering',
  'open-flame',
  'other',
] as const;
export type FireKind = (typeof FIRE_KINDS)[number];

export const CUSTOMER_EMPLOYS = ['yes', 'no', 'unknown'] as const;
export type CustomerEmploys = (typeof CUSTOMER_EMPLOYS)[number];

export interface FirePermissionFields {
  /** In a customer's business that stays in use during the works. */
  readonly inBusiness: boolean;
  /** Whether the customer employs people there: only then do the articles above apply. */
  readonly customerEmploys: CustomerEmploys;
  readonly fireRisk: boolean;
  readonly kinds: readonly FireKind[];
  /** What the company's own works bring, in its words. */
  readonly risks: string | null;
  readonly measures: string | null;
  /** The day the company told the customer its own risks. */
  readonly risksSentOn: LocalDate | null;
  readonly informationReceivedOn: LocalDate | null;
  readonly crewToldOn: LocalDate | null;
  /** The day the signed copy was received. */
  readonly signedOn: LocalDate | null;
  /** As written on the paper: the Code sets no period, so nothing is filled in. */
  readonly validFrom: LocalDate | null;
  readonly validUntil: LocalDate | null;
  /** Where the office keeps the paper. */
  readonly paperPlace: string | null;
}

type Body = Readonly<Record<string, unknown>>;
type Read =
  | { readonly ok: true; readonly value: FirePermissionFields }
  | { readonly ok: false; readonly field: string; readonly reason: string };

/** The days that record something done, so never in the future. */
const DONE_DAYS = ['risksSentOn', 'informationReceivedOn', 'crewToldOn', 'signedOn'] as const;

function optionalText(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  if (text === '') return null;
  // eslint-disable-next-line no-control-regex
  if (text.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text))
    return undefined;
  return text;
}

const optionalDay = (value: unknown): LocalDate | null | undefined =>
  value === undefined || value === null || value === ''
    ? null
    : isLocalDate(value)
      ? value
      : undefined;

export function readFirePermission(body: Body, today: LocalDate): Read {
  const bad = (field: string, reason: string): Read => ({ ok: false, field, reason });
  const { inBusiness, fireRisk } = body;
  if (typeof inBusiness !== 'boolean') return bad('inBusiness', 'boolean');
  if (typeof fireRisk !== 'boolean') return bad('fireRisk', 'boolean');
  const customerEmploys = CUSTOMER_EMPLOYS.find((known) => known === body['customerEmploys']);
  if (customerEmploys === undefined) return bad('customerEmploys', 'unknown');
  const rawKinds = body['kinds'] ?? [];
  if (
    !Array.isArray(rawKinds) ||
    !rawKinds.every((kind) => (FIRE_KINDS as readonly unknown[]).includes(kind))
  )
    return bad('kinds', 'unknown');
  const risks = optionalText(body['risks'], FIRE_TEXT_MAX);
  if (risks === undefined) return bad('risks', 'length');
  const measures = optionalText(body['measures'], FIRE_TEXT_MAX);
  if (measures === undefined) return bad('measures', 'length');
  const paperPlace = optionalText(body['paperPlace'], FIRE_PLACE_MAX);
  if (paperPlace === undefined || paperPlace?.includes('\n') === true)
    return bad('paperPlace', 'length');

  const done: Record<(typeof DONE_DAYS)[number], LocalDate | null> = {
    risksSentOn: null,
    informationReceivedOn: null,
    crewToldOn: null,
    signedOn: null,
  };
  for (const field of DONE_DAYS) {
    const day = optionalDay(body[field]);
    if (day === undefined) return bad(field, 'date');
    if (day !== null && day > today) return bad(field, 'future');
    done[field] = day;
  }
  const validFrom = optionalDay(body['validFrom']);
  if (validFrom === undefined) return bad('validFrom', 'date');
  const validUntil = optionalDay(body['validUntil']);
  if (validUntil === undefined) return bad('validUntil', 'date');
  if (validFrom !== null && validUntil !== null && validUntil < validFrom)
    return bad('validUntil', 'before-start');

  return {
    ok: true,
    value: {
      inBusiness,
      customerEmploys,
      fireRisk,
      // In the list's order and each once, so the same choice always reads the same.
      kinds: FIRE_KINDS.filter((kind) => rawKinds.includes(kind)),
      risks,
      measures,
      ...done,
      validFrom,
      validUntil,
      paperPlace,
    },
  };
}

const PLAIN = [
  'inBusiness',
  'customerEmploys',
  'fireRisk',
  'risks',
  'measures',
  'risksSentOn',
  'informationReceivedOn',
  'crewToldOn',
  'signedOn',
  'validFrom',
  'validUntil',
  'paperPlace',
] as const;

/** True when the stored record already holds these values: a resend of the same save. */
export const sameFirePermission = (a: FirePermissionFields, b: FirePermissionFields): boolean =>
  PLAIN.every((key) => a[key] === b[key]) && a.kinds.join() === b.kinds.join();
