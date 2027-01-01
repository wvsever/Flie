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
}

export function readProjectTerm(body: Body, today: LocalDate): Read<ProjectTermFields> {
  return reading(() => {
    const startOn = required('startOn', day(body, 'startOn'));
    const completedOn = pastDay(body, 'completedOn', today);
    if (completedOn !== null && completedOn < startOn) return refuse('completedOn', 'order');
    return {
      termCount: required('termCount', whole(body, 'termCount', 1, 3650)),
      termUnit: required('termUnit', oneOf(body, 'termUnit', ['working', 'calendar'] as const)),
      saturdays: required('saturdays', answer(body, 'saturdays')),
      startOn,
      extraDays: whole(body, 'extraDays', 0, 3650) ?? 0,
      completedOn,
      acceptedDays: readAccepted(body, today),
    };
  });
}
