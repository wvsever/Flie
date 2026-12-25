/**
 * The state of the street and the neighbours before and after the work, and access over a
 * neighbour's land (BC54, ADR 0127). Facts the crew and the office type; nothing here says who
 * caused damage, whether a refusal is justified or that a record is compulsory. No name of a
 * neighbour is asked: an address and what was seen are enough.
 */
import { isLocalDate, type LocalDate } from './dates';

export const ROUND_KINDS = ['before', 'after'] as const;
export type RoundKind = (typeof ROUND_KINDS)[number];
export const ACCESS_ANSWERS = ['agreed', 'refused'] as const;
export type AccessAnswer = (typeof ACCESS_ANSWERS)[number];

export const ROUNDS_PER_SITE = 20;
export const PLACES_PER_ROUND = 60;
export const PHOTOS_PER_PLACE = 5;
export const ACCESS_PER_SITE = 20;

export interface RoundFields {
  readonly kind: RoundKind;
  readonly takenOn: LocalDate;
  readonly remarks: string | null;
  /** The day the other party (road manager, neighbour) was invited. */
  readonly invitedOn: LocalDate | null;
  /** Whether that party was there; null while nobody recorded it. Never who. */
  readonly otherPresent: boolean | null;
  /** The day a copy signed by both came back. */
  readonly signedOn: LocalDate | null;
}

export interface PlaceFields {
  readonly place: string;
  readonly remark: string | null;
  /** Inside a neighbour's home: only where the company allows it. */
  readonly interior: boolean;
}

export interface AccessFields {
  readonly address: string;
  readonly purpose: string;
  readonly fromOn: LocalDate;
  readonly untilOn: LocalDate;
  readonly area: string | null;
  readonly protection: string | null;
  readonly sentOn: LocalDate | null;
  readonly answer: AccessAnswer | null;
  readonly answeredOn: LocalDate | null;
  readonly restoredOn: LocalDate | null;
}

export type ReadFields<T> =
  | { readonly ok: true; readonly fields: T }
  | { readonly ok: false; readonly field: string; readonly reason: string };

type Body = Readonly<Record<string, unknown>>;

class Refusal extends Error {
  constructor(
    readonly field: string,
    readonly reason: string,
  ) {
    super(reason);
  }
}

function text(body: Body, field: string, max: number): string {
  const value = body[field];
  if (typeof value !== 'string' || value.trim() === '') throw new Refusal(field, 'required');
  const trimmed = value.trim();
  if (trimmed.length > max) throw new Refusal(field, 'too-long');
  return trimmed;
}

function optionalText(body: Body, field: string, max: number): string | null {
  const value = body[field] ?? null;
  if (value === null || (typeof value === 'string' && value.trim() === '')) return null;
  return text(body, field, max);
}

function day(body: Body, field: string): LocalDate {
  const value = body[field];
  if (typeof value !== 'string' || !isLocalDate(value)) throw new Refusal(field, 'date');
  return value;
}

/** A day something happened: never later than today. */
function pastDay(body: Body, field: string, today: LocalDate): LocalDate | null {
  if ((body[field] ?? null) === null) return null;
  const value = day(body, field);
  if (value > today) throw new Refusal(field, 'future');
  return value;
}

function read<T>(build: () => T): ReadFields<T> {
  try {
    return { ok: true, fields: build() };
  } catch (error: unknown) {
    if (error instanceof Refusal) return { ok: false, field: error.field, reason: error.reason };
    throw error;
  }
}

export function readRound(body: Body, today: LocalDate): ReadFields<RoundFields> {
  return read(() => {
    const kind = ROUND_KINDS.find((known) => known === body['kind']);
    if (kind === undefined) throw new Refusal('kind', 'unknown');
    const takenOn = pastDay(body, 'takenOn', today);
    if (takenOn === null) throw new Refusal('takenOn', 'required');
    const otherPresent = body['otherPresent'] ?? null;
    if (otherPresent !== null && typeof otherPresent !== 'boolean')
      throw new Refusal('otherPresent', 'boolean');
    return {
      kind,
      takenOn,
      remarks: optionalText(body, 'remarks', 500),
      invitedOn: pastDay(body, 'invitedOn', today),
      otherPresent,
      signedOn: pastDay(body, 'signedOn', today),
    };
  });
}

export function readPlace(body: Body, interiors: boolean): ReadFields<PlaceFields> {
  return read(() => {
    const interior = body['interior'] ?? false;
    if (typeof interior !== 'boolean') throw new Refusal('interior', 'boolean');
    if (interior && !interiors) throw new Refusal('interior', 'switched-off');
    return {
      place: text(body, 'place', 120),
      remark: optionalText(body, 'remark', 300),
      interior,
    };
  });
}

export function readAccess(body: Body, today: LocalDate): ReadFields<AccessFields> {
  return read(() => {
    const fromOn = day(body, 'fromOn');
    const untilOn = day(body, 'untilOn');
    if (untilOn < fromOn) throw new Refusal('untilOn', 'before-start');
    const given = body['answer'] ?? null;
    const answer = ACCESS_ANSWERS.find((known) => known === given) ?? null;
    if (given !== null && answer === null) throw new Refusal('answer', 'unknown');
    const answeredOn = pastDay(body, 'answeredOn', today);
    if ((answer === null) !== (answeredOn === null))
      throw new Refusal(answer === null ? 'answer' : 'answeredOn', 'required');
    return {
      address: text(body, 'address', 200),
      purpose: text(body, 'purpose', 300),
      fromOn,
      untilOn,
      area: optionalText(body, 'area', 300),
      protection: optionalText(body, 'protection', 300),
      sentOn: pastDay(body, 'sentOn', today),
      answer,
      answeredOn,
      restoredOn: pastDay(body, 'restoredOn', today),
    };
  });
}

/** Whether a stored record already holds exactly these fields. */
export function sameFields<T extends object>(stored: T, fields: Partial<T>): boolean {
  return (Object.keys(fields) as (keyof T)[]).every((key) => stored[key] === fields[key]);
}

const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/;
/** A phone's clock may run a little ahead of the server's. */
const CLOCK_SLACK_MS = 5 * 60 * 1000;

/**
 * When the phone says the photo was taken, or null when it says nothing usable: a value that is
 * no instant, or later than the server's own clock, is not kept as evidence of a moment.
 */
export function readTakenAt(value: string | null, nowMs: number): string | null {
  if (value === null || !INSTANT.test(value)) return null;
  const at = Date.parse(value);
  return Number.isNaN(at) || at > nowMs + CLOCK_SLACK_MS ? null : new Date(at).toISOString();
}
