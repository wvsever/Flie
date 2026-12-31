/**
 * Work away from home (BC35, ADR 0214): the lines of one month beside the days really worked, and
 * the file for the payroll office. Pure functions; no amount, because the sector changes it every
 * quarter and Flie does not keep it.
 */
import type { WorkedDays } from './meal-days';
import { employerOn } from './team-work';
import { csvField } from './trip-csv';

export type StayForm = 'provided' | 'paid';

/** One record of `/away-stays`, without its id. */
export interface AwayStay {
  readonly workerId: string;
  readonly from: string;
  readonly to: string;
  readonly days: number;
  readonly lodging: StayForm;
  readonly meals: StayForm;
}

export const staysIn = <S extends AwayStay>(stays: readonly S[], month: string): S[] =>
  stays
    .filter(({ from }) => from.startsWith(month))
    .sort((a, b) => a.from.localeCompare(b.from) || a.workerId.localeCompare(b.workerId));

export interface Worked {
  /** Days of the line with time in an approved week. */
  readonly approved: number;
  /** Days with time that still waits for approval. */
  readonly waiting: number;
  /** Whether the worker was somebody else's on one of those days, or no engagement says. */
  readonly otherEmployer: boolean;
}

/** What the recorded time says about a line's days. */
export function workedIn(stay: AwayStay, read: WorkedDays): Worked {
  const days = read.days.filter(
    ({ workerId, date }) => workerId === stay.workerId && date >= stay.from && date <= stay.to,
  );
  const approved = days.filter(({ waiting }) => !waiting);
  return {
    approved: approved.length,
    waiting: days.length - approved.length,
    otherEmployer: [stay.from, stay.to, ...days.map(({ date }) => date)].some(
      (date) => employerOn(read.people, stay.workerId, date) !== 'own',
    ),
  };
}

/**
 * The days between the first and the last one on which daily travel is recorded too. Somebody who
 * travels out on the first day and home on the last one has kilometres on both, so those are left out.
 */
export function travelWhileAway(
  stay: AwayStay,
  travel: readonly { readonly workerId: string; readonly date: string }[],
): string[] {
  const dates = travel
    .filter(
      ({ workerId, date }) => workerId === stay.workerId && date > stay.from && date < stay.to,
    )
    .map(({ date }) => date);
  return [...new Set(dates)].sort();
}

const HEADER = [
  'workerId',
  'worker',
  'from',
  'to',
  'working days',
  'lodging',
  'meals',
  'lodging days to pay',
  'meal days to pay',
];

/** One line per record, with stable English column names, for the payroll office. */
export function stayCsv(
  rows: readonly { readonly stay: AwayStay; readonly name: string }[],
): string {
  const lines = rows.map(({ stay, name }) => [
    stay.workerId,
    name,
    stay.from,
    stay.to,
    stay.days,
    stay.lodging,
    stay.meals,
    stay.lodging === 'paid' ? stay.days : 0,
    stay.meals === 'paid' ? stay.days : 0,
  ]);
  return [HEADER, ...lines].map((line) => `${line.map(csvField).join(',')}\r\n`).join('');
}
