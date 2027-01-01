/**
 * The term of a public works contract (BC97 and BC117, ADRs 0221 and 0222): what the office reads
 * in the documents, the bad-weather days the authority accepted and the stops it ordered. The days
 * used and every deadline are worked out in the browser, as advice. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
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

export const ACCEPTED_DAYS_MAX = 400;
export const STOPPAGES_MAX = 50;

export interface Stoppage {
  /** The first day without work. */
  readonly from: LocalDate;
  /** The first day with work again; null while the site still stands still. */
  readonly restartedOn: LocalDate | null;
}
export interface PublicTermFields {
  readonly termCount: number | null;
  readonly termUnit: 'working' | 'calendar' | null;
  readonly saturdays: boolean;
  readonly startLetterOn: LocalDate | null;
  readonly startOn: LocalDate | null;
  readonly largeWorks: boolean | null;
  readonly termCriterion: boolean;
  readonly extraDays: number;
  readonly balancePaidOn: LocalDate | null;
  readonly acceptedDays: readonly LocalDate[];
  readonly stoppages: readonly Stoppage[];
}

function list(body: Body, field: string, max: number): readonly unknown[] {
  const value = body[field] ?? [];
  if (!Array.isArray(value)) return refuse(field, 'required');
  return value.length <= max ? (value as readonly unknown[]) : refuse(field, 'too-many');
}

/** The days in order, each once and none after today. */
export function readAccepted(body: Body, today: LocalDate): LocalDate[] {
  const days = list(body, 'acceptedDays', ACCEPTED_DAYS_MAX).map((value) =>
    isLocalDate(value) ? value : refuse('acceptedDays', 'date'),
  );
  if (days.some((one) => one > today)) return refuse('acceptedDays', 'not-after-today');
  return [...new Set(days)].sort();
}

/** The stops in order; only the last one can still last, and none overlaps the next. */
function readStoppages(body: Body, today: LocalDate): Stoppage[] {
  const stops = list(body, 'stoppages', STOPPAGES_MAX)
    .map((raw): Stoppage => {
      const { from, restartedOn = null } =
        typeof raw === 'object' && raw !== null
          ? (raw as Readonly<Record<string, unknown>>)
          : { from: null };
      if (!isLocalDate(from)) return refuse('stoppages', 'date');
      if (restartedOn !== null && !isLocalDate(restartedOn)) return refuse('stoppages', 'date');
      if (from > today || (restartedOn ?? from) > today)
        return refuse('stoppages', 'not-after-today');
      if (restartedOn !== null && restartedOn <= from) return refuse('stoppages', 'order');
      return { from, restartedOn };
    })
    .sort((a, b) => a.from.localeCompare(b.from));
  stops.forEach(({ from }, index) => {
    const before = stops[index - 1];
    if (before !== undefined && (before.restartedOn === null || before.restartedOn > from))
      refuse('stoppages', 'overlap');
  });
  return stops;
}

export function readPublicTerm(body: Body, today: LocalDate): Read<PublicTermFields> {
  return reading(() => {
    const termCount = whole(body, 'termCount', 1, 3650);
    const termUnit = oneOf(body, 'termUnit', ['working', 'calendar'] as const);
    if (termCount !== null && termUnit === null) return refuse('termUnit', 'required');
    if (termCount === null && termUnit !== null) return refuse('termCount', 'required');
    const startLetterOn = pastDay(body, 'startLetterOn', today);
    const startOn = day(body, 'startOn');
    if (startLetterOn !== null && startOn !== null && startOn < startLetterOn)
      return refuse('startOn', 'order');
    return {
      termCount,
      termUnit,
      saturdays: required('saturdays', answer(body, 'saturdays')),
      startLetterOn,
      startOn,
      largeWorks: answer(body, 'largeWorks'),
      termCriterion: required('termCriterion', answer(body, 'termCriterion')),
      extraDays: whole(body, 'extraDays', 0, 3650) ?? 0,
      balancePaidOn: pastDay(body, 'balancePaidOn', today),
      acceptedDays: readAccepted(body, today),
      stoppages: readStoppages(body, today),
    };
  });
}
