/**
 * The periods that something on a public works contract starts, worked out in the browser (BC43,
 * ADR 0097) from the royal decree of 14 January 2013: arts. 38/14 to 38/16, 44, 80 and 83.
 * Calendar days (art. 4), counted from the day after. The day shown is the unmoved, safe one; whether
 * it has passed looks at the next working day when it falls on a Saturday, Sunday or public holiday
 * (Regulation 1182/71, art. 3, through art. 167 of the Act of 17 June 2016), but never for the 48
 * hours. Advice only: nothing is refused because a period ended.
 */
import { workingDay } from '../shared/last-day';
import { shiftDays } from '../shared/today';
import { clockOf, instantOn } from '../shared/weather-stops';
import { localMoment } from '../shared/working-time';
import { acceptancePeriods, type PublicContract } from './public-contract-rules';

export const PUBLIC_EVENT_KINDS = [
  'circumstance',
  'authority',
  'oral-order',
  'failure-record',
  'diary-entry',
] as const;
export type PublicEventKind = (typeof PUBLIC_EVENT_KINDS)[number];

export interface PublicEvent {
  readonly id: string;
  readonly projectId: string;
  readonly kind: PublicEventKind;
  readonly occurredOn: string;
  readonly occurredAt: string | null;
  readonly description: string;
  readonly effect: string | null;
  readonly answerBy: string | null;
  readonly sentOn: string | null;
  readonly figuresSentOn: string | null;
  /** The site a supervisor recorded it from; null when the office did. */
  readonly siteLabel: string | null;
  readonly version: number;
  /** The ids of its stored photos (ADR 0189); missing in a page kept before there were any. */
  readonly photos?: readonly string[];
}

/** As many photos as the server takes with one event. */
export const EVENT_PHOTOS = 10;
export const eventPhotoOwner = (id: string): string => `/public-events/${id}`;

/** Arts. 38/14 and 38/15: days to report facts and, in brief, what they do to time and cost. */
export const REPORT_DAYS = 30;
/** Art. 44, § 2: days to answer a record of failure, from the day it was sent. */
export const ANSWER_DAYS = 15;
/** Art. 83, § 4: days to send remarks on an entry in the works diary. */
export const REMARK_DAYS = 15;
/** Art. 38/16: days for the figures after the provisional acceptance or the warranty. */
export const FIGURES_DAYS = 90;
/** Art. 80, § 3: days after an order to ask for other unit prices. */
export const PRICE_DAYS = 30;
/** Art. 80, § 1: hours to confirm an oral order. */
const CONFIRM_MS = 48 * 3_600_000;
/** Art. 80, § 1: working days the authority has, from its receipt, to refute a confirmed order. */
export const REFUTE_WORKING_DAYS = 3;

export interface SendBy {
  readonly day: string;
  /** Local clock time, only when the hour of an oral order is known. */
  readonly time: string | null;
}

/** The last day, and for an oral order the last moment, to send the first letter. */
export function sendBy(
  event: Pick<PublicEvent, 'kind' | 'occurredOn' | 'occurredAt' | 'answerBy'>,
  timeZone: string,
): SendBy {
  const after = (days: number): SendBy => ({ day: shiftDays(event.occurredOn, days), time: null });
  switch (event.kind) {
    case 'circumstance':
    case 'authority':
      return after(REPORT_DAYS);
    case 'failure-record':
      return event.answerBy === null ? after(ANSWER_DAYS) : { day: event.answerBy, time: null };
    case 'diary-entry':
      return after(REMARK_DAYS);
    case 'oral-order': {
      const given =
        event.occurredAt === null ? null : instantOn(event.occurredOn, event.occurredAt, timeZone);
      // Without the hour, the order may have come first thing: then 48 hours end with the next day.
      if (given === null) return after(1);
      const end = Date.parse(given) + CONFIRM_MS;
      return {
        day: localMoment(end, timeZone).date,
        time: clockOf(new Date(end).toISOString(), timeZone),
      };
    }
  }
}

/** The day a period really ends on; not for hours, nor for a day the authority set itself. */
export function endsOn(
  event: Pick<PublicEvent, 'kind' | 'occurredOn' | 'occurredAt' | 'answerBy'>,
  timeZone: string,
): string {
  const { day } = sendBy(event, timeZone);
  const fixed =
    event.kind === 'oral-order' || (event.kind === 'failure-record' && event.answerBy !== null);
  return fixed ? day : workingDay(day, 1);
}

export type EventState = 'open' | 'passed' | 'sent' | 'sent-late';

/** Whether the first letter is still to send. A day sent is compared by day, never by hour. */
export function eventState(
  event: Pick<PublicEvent, 'kind' | 'occurredOn' | 'occurredAt' | 'answerBy' | 'sentOn'>,
  timeZone: string,
  now: number,
): EventState {
  const due = sendBy(event, timeZone);
  const last = endsOn(event, timeZone);
  if (event.sentOn !== null) return event.sentOn > last ? 'sent-late' : 'sent';
  const at = localMoment(now, timeZone);
  if (at.date !== last) return at.date > last ? 'passed' : 'open';
  if (due.time === null) return 'open';
  const [hours = 0, minutes = 0] = due.time.split(':').map(Number);
  return at.minute > hours * 60 + minutes ? 'passed' : 'open';
}

/**
 * Until when the figures of a request can follow (art. 38/16, 2° and 3°). Null while the day that
 * starts the period is not recorded. More time or the end of the contract must be asked before the
 * contract's own term ends, which Flie does not record.
 */
export function figuresBy(
  event: Pick<PublicEvent, 'kind' | 'occurredOn'>,
  contract: Pick<PublicContract, 'completedOn' | 'provisionalOn' | 'warrantyMonths'>,
): { readonly day: string | null; readonly after: 'acceptance' | 'warranty' } | null {
  if (event.kind !== 'circumstance' && event.kind !== 'authority') return null;
  const { provisionalOn } = contract;
  if (provisionalOn === null) return { day: null, after: 'acceptance' };
  const { warrantyEnds } = acceptancePeriods(contract);
  return warrantyEnds !== null &&
    event.occurredOn > provisionalOn &&
    event.occurredOn <= warrantyEnds
    ? { day: shiftDays(warrantyEnds, FIGURES_DAYS), after: 'warranty' }
    : { day: shiftDays(provisionalOn, FIGURES_DAYS), after: 'acceptance' };
}
