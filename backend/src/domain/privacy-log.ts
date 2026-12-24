/**
 * The company's log of privacy requests and data incidents (BC63, ADR 0119): what came in, when,
 * and what the office decided. The browser works out the last day to answer and the 72 hours; Flie
 * notifies nobody and judges no request.
 */
import { isLocalDate } from './dates';

/** GDPR arts. 15 to 18, 20 and 21, or anything else someone asks about their data. */
export const REQUEST_TYPES = [
  'access',
  'rectification',
  'erasure',
  'restriction',
  'portability',
  'objection',
  'other',
] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

/** Whether the authority was told of an incident (art. 33); `open` until the company decides. */
export const AUTHORITY_ANSWERS = ['open', 'notified', 'not-needed'] as const;
export type AuthorityAnswer = (typeof AUTHORITY_ANSWERS)[number];

export const PRIVACY_LOG_MAX = 2000;
export const WHO_MAX = 160;
export const NOTE_MAX = 2000;

interface Shared {
  readonly note: string | null;
  /** The day the request was answered, or the incident was settled; null while open. */
  readonly closedOn: string | null;
}

export interface RequestFields extends Shared {
  readonly kind: 'request';
  readonly receivedOn: string;
  readonly requestType: RequestType;
  /** The person, when Flie has a record of them; otherwise `who` as typed. Never both. */
  readonly workerId: string | null;
  readonly who: string | null;
  /** Whether the company told the person it needs two months more (art. 12(3)). */
  readonly extended: boolean;
}

export interface IncidentFields extends Shared {
  readonly kind: 'incident';
  /** The instant the company became aware of it. */
  readonly noticedAt: string;
  readonly authority: AuthorityAnswer;
  readonly authorityAt: string | null;
  readonly peopleToldOn: string | null;
}

export type PrivacyLogFields = RequestFields | IncidentFields;
export type PrivacyLogEntry = PrivacyLogFields & {
  readonly id: string;
  readonly version: number;
  readonly recordedAt: string;
};

type Read =
  | { readonly ok: true; readonly fields: PrivacyLogFields }
  | { readonly ok: false; readonly field: string; readonly reason: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const refuse = (field: string, reason: string): Read => ({ ok: false, field, reason });

/** Trimmed text, null when left out or empty; undefined when it is not text or too long. */
function text(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (trimmed.length > max) return undefined;
  return trimmed === '' ? null : trimmed;
}

/** An instant as the browser writes it (UTC, with milliseconds). */
function instant(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString() === value ? value : null;
}

/** Reads one line from an untrusted body; `today` and `now` keep out what has not happened yet. */
export function readPrivacyLogFields(
  body: Readonly<Record<string, unknown>>,
  today: string,
  now: string,
): Read {
  const day = (value: unknown): value is string => isLocalDate(value) && value <= today;
  const note = text(body['note'], NOTE_MAX);
  if (note === undefined) return refuse('note', 'length');
  const closedOn = body['closedOn'] ?? null;
  if (closedOn !== null && !day(closedOn)) return refuse('closedOn', 'date');
  if (body['kind'] === 'request') {
    const { receivedOn, extended = false } = body;
    const workerId = body['workerId'] ?? null;
    if (!day(receivedOn)) return refuse('receivedOn', 'date');
    const requestType = REQUEST_TYPES.find((one) => one === body['requestType']);
    if (requestType === undefined) return refuse('requestType', 'unknown');
    if (workerId !== null && (typeof workerId !== 'string' || !UUID.test(workerId)))
      return refuse('workerId', 'uuid');
    const who = text(body['who'], WHO_MAX);
    if (who === undefined || (who !== null && workerId !== null)) return refuse('who', 'length');
    if (typeof extended !== 'boolean') return refuse('extended', 'boolean');
    if (closedOn !== null && closedOn < receivedOn) return refuse('closedOn', 'before-start');
    return {
      ok: true,
      fields: { kind: 'request', receivedOn, requestType, workerId, who, extended, note, closedOn },
    };
  }
  if (body['kind'] !== 'incident') return refuse('kind', 'unknown');
  const noticedAt = instant(body['noticedAt']);
  if (noticedAt === null || noticedAt > now) return refuse('noticedAt', 'date');
  const authority = AUTHORITY_ANSWERS.find((one) => one === body['authority']);
  if (authority === undefined) return refuse('authority', 'unknown');
  const authorityAt = authority === 'notified' ? instant(body['authorityAt']) : null;
  if (authority === 'notified' && (authorityAt === null || authorityAt > now))
    return refuse('authorityAt', 'date');
  if (authorityAt !== null && authorityAt < noticedAt) return refuse('authorityAt', 'before-start');
  // Not notifying is a decision to explain: every incident is documented (art. 33(5)).
  if (authority === 'not-needed' && note === null) return refuse('note', 'required');
  const peopleToldOn = body['peopleToldOn'] ?? null;
  if (peopleToldOn !== null && !day(peopleToldOn)) return refuse('peopleToldOn', 'date');
  if (closedOn !== null && authority === 'open') return refuse('authority', 'required');
  return {
    ok: true,
    fields: { kind: 'incident', noticedAt, authority, authorityAt, peopleToldOn, note, closedOn },
  };
}

/** Whether a stored line says exactly what these fields say. */
export function samePrivacyLogFields(a: PrivacyLogFields, b: PrivacyLogFields): boolean {
  const flat = (one: PrivacyLogFields): string =>
    JSON.stringify(
      one.kind === 'request'
        ? [
            one.receivedOn,
            one.requestType,
            one.workerId,
            one.who,
            one.extended,
            one.note,
            one.closedOn,
          ]
        : [one.noticedAt, one.authority, one.authorityAt, one.peopleToldOn, one.note, one.closedOn],
    );
  return a.kind === b.kind && flat(a) === flat(b);
}
