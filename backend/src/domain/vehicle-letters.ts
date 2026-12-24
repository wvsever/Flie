/**
 * Letters about a traffic fine or parking on a company vehicle (BC60, ADR 0128): which vehicle,
 * when, who wrote, and how the office answered. A letter tied to a worker concerns an alleged
 * offence (GDPR, art. 10), so the offence, speed, place, amount, payment and free text have no
 * field here, and the link to the worker ends some days after the answer. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';
import { addDays } from './timesheets';

export const SENDERS = [
  'federal',
  'wallonia',
  'flemish-zone',
  'brussels-zone',
  'flemish-municipal',
  'municipal-parking',
  'parking-charge',
  'other',
] as const;
export type Sender = (typeof SENDERS)[number];
/** In whose name the plate is registered: the company, a leasing company, or the owner in person. */
export const HOLDERS = ['company', 'lessor', 'own-name'] as const;
export type Holder = (typeof HOLDERS)[number];
export const OUTCOMES = [
  'open',
  'driver-named',
  'responsible-named',
  'passed-on',
  'contested',
] as const;
export type Outcome = (typeof OUTCOMES)[number];
/** It only bounds the listing. */
export const LETTERS_MAX = 1000;

export interface LetterFields {
  readonly vehicleId: string;
  readonly factsOn: LocalDate;
  readonly factsAt: string | null;
  readonly sender: Sender;
  readonly holder: Holder;
  readonly sentOn: LocalDate | null;
  readonly receivedOn: LocalDate | null;
  readonly notifiedOn: LocalDate | null;
  readonly reference: string | null;
  /** The person the office confirmed; Flie never fills it in from the assignment. */
  readonly workerId: string | null;
  readonly outcome: Outcome;
  readonly answeredOn: LocalDate | null;
  /** Only on a contested letter: the day the office closed it. */
  readonly closedOn: LocalDate | null;
}
export interface VehicleLetter extends LetterFields {
  readonly id: string;
  /** The day Flie removed the link to a worker; nobody is shown for the letter from then on. */
  readonly linkEndedOn: LocalDate | null;
  readonly version: number;
  /** When Flie received the first version. */
  readonly recordedAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const CLOCK = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;

export function readLetter(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: LetterFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const { vehicleId, factsOn } = body;
  if (typeof vehicleId !== 'string' || !UUID.test(vehicleId)) return bad('vehicleId', 'uuid');
  if (!isLocalDate(factsOn)) return bad('factsOn', 'date');
  if (factsOn > today) return bad('factsOn', 'not-after-today');
  const factsAt = body['factsAt'] ?? null;
  if (factsAt !== null && (typeof factsAt !== 'string' || !CLOCK.test(factsAt)))
    return bad('factsAt', 'time');
  const sender = SENDERS.find((known) => known === body['sender']);
  if (sender === undefined) return bad('sender', 'unknown');
  const holder = HOLDERS.find((known) => known === body['holder']);
  if (holder === undefined) return bad('holder', 'unknown');
  const outcome = OUTCOMES.find((known) => known === body['outcome']);
  if (outcome === undefined) return bad('outcome', 'unknown');

  const days: Record<
    'sentOn' | 'receivedOn' | 'notifiedOn' | 'answeredOn' | 'closedOn',
    LocalDate | null
  > = { sentOn: null, receivedOn: null, notifiedOn: null, answeredOn: null, closedOn: null };
  for (const field of Object.keys(days) as (keyof typeof days)[]) {
    const value = body[field] ?? null;
    if (value === null) continue;
    if (!isLocalDate(value)) return bad(field, 'date');
    if (value > today) return bad(field, 'not-after-today');
    if (value < factsOn) return bad(field, 'before-facts');
    days[field] = value;
  }
  if (days.sentOn !== null && days.receivedOn !== null && days.receivedOn < days.sentOn)
    return bad('receivedOn', 'before-sent');
  if ((outcome === 'open') !== (days.answeredOn === null))
    return bad('answeredOn', outcome === 'open' ? 'not-allowed' : 'required');
  if (days.closedOn !== null) {
    if (outcome !== 'contested') return bad('closedOn', 'not-allowed');
    if (days.answeredOn !== null && days.closedOn < days.answeredOn)
      return bad('closedOn', 'before-answer');
  }

  const reference = textLine(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');
  const workerId = body['workerId'] ?? null;
  if (workerId !== null && (typeof workerId !== 'string' || !UUID.test(workerId)))
    return bad('workerId', 'uuid');
  return {
    ok: true,
    fields: { vehicleId, factsOn, factsAt, sender, holder, reference, workerId, outcome, ...days },
  };
}

/** Whether a stored letter holds exactly these fields; `b` carries nothing else. */
export const sameLetter = (a: LetterFields, b: LetterFields): boolean =>
  (Object.keys(b) as (keyof LetterFields)[]).every((key) => a[key] === b[key]);

/** The last day the worker's name stays: `days` after the answer, or after a contest was closed. */
export function linkEndsOn(
  letter: Pick<LetterFields, 'outcome' | 'answeredOn' | 'closedOn'>,
  days: number,
): LocalDate | null {
  const from = letter.outcome === 'contested' ? letter.closedOn : letter.answeredOn;
  return from === null ? null : addDays(from, days);
}

/** Letters with facts before this day go: the same day of the month, `years` earlier. */
export function lettersCutoffDay(today: LocalDate, years: number): LocalDate {
  const year = String(Number(today.slice(0, 4)) - years).padStart(4, '0');
  const day = `${year}${today.slice(4)}`;
  // 29 February in a year without one: 1 March, so nothing outlives the period.
  return isLocalDate(day) ? day : `${year}-03-01`;
}
