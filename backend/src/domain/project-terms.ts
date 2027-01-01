/**
 * The term of a contract with a private customer (BC97, ADR 0222 amendment of 1 January 2027): what
 * the office reads in its contract, and the bad-weather days the customer accepted. The days used
 * are counted in the browser, as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { readAccepted } from './public-terms';
import {
  answer,
  day,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  whole,
  type Body,
  type Read,
} from './record-fields';

export interface ProjectTermFields {
  readonly termCount: number;
  readonly termUnit: 'working' | 'calendar';
  readonly saturdays: boolean;
  readonly startOn: LocalDate;
  readonly extraDays: number;
  /** The day the works were completed; the count of the delay stops there. */
  readonly completedOn: LocalDate | null;
  readonly acceptedDays: readonly LocalDate[];
  /** What a day of delay costs under the contract; null while it says nothing or is not filled in. */
  readonly delayCents: number | null;
  /** The kind of days that amount counts in; null exactly when there is no amount. */
  readonly delayUnit: 'working' | 'calendar' | null;
  /** The highest total the contract sets; null when it sets none. */
  readonly delayMaxCents: number | null;
}

export function readProjectTerm(body: Body, today: LocalDate): Read<ProjectTermFields> {
  return reading(() => {
    const startOn = required('startOn', day(body, 'startOn'));
    const completedOn = pastDay(body, 'completedOn', today);
    if (completedOn !== null && completedOn < startOn) return refuse('completedOn', 'order');
    const delayCents = whole(body, 'delayCents', 1, 100_000_000);
    const delayMaxCents = whole(body, 'delayMaxCents', 1, 100_000_000_000);
    if (delayCents === null && delayMaxCents !== null) return refuse('delayCents', 'required');
    const delayUnit = oneOf(body, 'delayUnit', ['working', 'calendar'] as const);
    return {
      termCount: required('termCount', whole(body, 'termCount', 1, 3650)),
      termUnit: required('termUnit', oneOf(body, 'termUnit', ['working', 'calendar'] as const)),
      saturdays: required('saturdays', answer(body, 'saturdays')),
      startOn,
      extraDays: whole(body, 'extraDays', 0, 3650) ?? 0,
      completedOn,
      acceptedDays: readAccepted(body, today),
      delayCents,
      delayUnit: delayCents === null ? null : required('delayUnit', delayUnit),
      delayMaxCents,
    };
  });
}
