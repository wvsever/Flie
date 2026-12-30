/**
 * What is recorded beside a street permit: the letter to the neighbours (BC103, ADR 0245) and the
 * signs that keep parking places free (BC123, ADR 0246). The readers only keep the records valid;
 * the last day and hour are worked out in the browser, as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  answer,
  day,
  longText,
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
import { clockTime } from './site-logs';

/** The range an administrator can choose from: days after the permit's last day. */
export const STREET_RECORD_DAYS = [7, 730] as const;
/** The longest time before the start a permit was seen to ask for the signs, with room. */
export const SIGN_HOURS_MAX = 720;

/** Whether the works need an execution permit; it decides the last day in Brussels only. */
export const EXECUTION_PERMITS = ['needed', 'exempt'] as const;

export interface NeighbourLetter {
  readonly permitId: string;
  /** The start the letter names. */
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly work: string;
  readonly hindrance: string | null;
  readonly fullClosure: boolean;
  /** Utility or infrastructure works in the street: Ghent then asks seven days (regulation 2021, art. 26). */
  readonly streetWorks: boolean;
  readonly executionPermit: (typeof EXECUTION_PERMITS)[number] | null;
  readonly contactName: string;
  readonly contactPhone: string;
  /** Set when the contact is one of the crew. */
  readonly workerId: string | null;
  /** The day the letters were in the letterboxes. */
  readonly deliveredOn: LocalDate | null;
}

export const readNeighbourLetter = (body: Body, today: LocalDate): Read<NeighbourLetter> =>
  reading(() => {
    const startsOn = required('startsOn', day(body, 'startsOn'));
    const endsOn = day(body, 'endsOn');
    if (endsOn !== null && endsOn < startsOn) refuse('endsOn', 'order');
    return {
      permitId: required('permitId', uuid(body, 'permitId')),
      startsOn,
      endsOn,
      work: required('work', longText(body, 'work', 500)),
      hindrance: longText(body, 'hindrance', 500),
      fullClosure: required('fullClosure', answer(body, 'fullClosure')),
      streetWorks: answer(body, 'streetWorks') ?? false,
      executionPermit: oneOf(body, 'executionPermit', EXECUTION_PERMITS),
      contactName: required('contactName', text(body, 'contactName', 120)),
      contactPhone: required('contactPhone', text(body, 'contactPhone', 40)),
      workerId: uuid(body, 'workerId'),
      deliveredOn: pastDay(body, 'deliveredOn', today),
    };
  });

export interface ParkingSigns {
  readonly permitId: string;
  readonly startsOn: LocalDate;
  readonly startsTime: string;
  /** Hours before the start the permit asks for; null where the page knows the city's own. */
  readonly hoursBefore: number | null;
  readonly upOn: LocalDate | null;
  readonly upTime: string | null;
  readonly removedOn: LocalDate | null;
}

export const readParkingSigns = (body: Body, today: LocalDate): Read<ParkingSigns> =>
  reading(() => {
    const upOn = pastDay(body, 'upOn', today);
    const upTime = clockTime(body, 'upTime');
    if ((upOn === null) !== (upTime === null))
      refuse(upOn === null ? 'upOn' : 'upTime', 'required');
    const removedOn = pastDay(body, 'removedOn', today);
    if (removedOn !== null && upOn !== null && removedOn < upOn) refuse('removedOn', 'order');
    return {
      permitId: required('permitId', uuid(body, 'permitId')),
      startsOn: required('startsOn', day(body, 'startsOn')),
      startsTime: required('startsTime', clockTime(body, 'startsTime')),
      hoursBefore: whole(body, 'hoursBefore', 1, SIGN_HOURS_MAX),
      upOn,
      upTime,
      removedOn,
    };
  });
