/**
 * Notes beside the plan about apprentices and young workers (BC75, ADR 0144), worked out in the
 * browser from the plan week and what the office recorded. Advice only: the plan publishes either
 * way.
 *
 * For a worker under eighteen, the Labour Act of 16 March 1971 (legal-sources/labour-act-1971):
 * eight hours a day and forty a week (art. 31), no work on Sundays, public holidays and one
 * more day beside the Sunday, so Saturday or Monday (art. 32), an hour's rest when the
 * day is longer than six hours (art. 34), no work between 20:00 and 6:00 (art. 34bis) and twelve
 * hours between two days (art. 34ter). Each has exceptions Flie does not know. A planned shift
 * holds no break, so the rest art. 34 gives is taken off before the hours are compared.
 * Pure functions.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import { weekday } from './economic-unemployment-rules';

export const APPRENTICE_KINDS = ['alternating', 'student', 'young-worker'] as const;
export type ApprenticeKind = (typeof APPRENTICE_KINDS)[number];

export interface Apprentice {
  readonly workerId: string;
  readonly mentorWorkerId: string | null;
  readonly kind: ApprenticeKind;
  readonly startsOn: string;
  readonly endsOn: string | null;
  /** Monday is 1. */
  readonly schoolDays: readonly number[];
  readonly adultOn: string | null;
}

export interface ApprenticeShift {
  readonly workerId: string;
  readonly worksiteId: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

export const APPRENTICE_NOTES = [
  'outside',
  'school-day',
  'no-mentor',
  'mentor-absent',
  'day-hours',
  'week-hours',
  'sunday',
  'holiday',
  'saturday',
  'night',
  'rest',
] as const;
export type ApprenticeNoteKind = (typeof APPRENTICE_NOTES)[number];

export interface ApprenticeNote {
  readonly workerId: string;
  readonly kind: ApprenticeNoteKind;
  /** The days it is about, in order. */
  readonly dates: readonly string[];
}

const minutesOf = (time: string): number => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
/** A shift that ends at or before its start runs into the next day. */
const span = ({ startsAt, endsAt }: ApprenticeShift): readonly [number, number] => {
  const [start, end] = [minutesOf(startsAt), minutesOf(endsAt)];
  return [start, end > start ? end : end + 1440];
};
const DAY = 8 * 60;
const WEEK = 40 * 60;
/** How long after its last day an agreement still explains a planned shift. */
const NEAR = 30;

/** Working minutes of a day after the rest of art. 34. */
function worked(shifts: readonly ApprenticeShift[]): number {
  const minutes = shifts.reduce((sum, shift) => {
    const [start, end] = span(shift);
    return sum + end - start;
  }, 0);
  return minutes - (minutes > 6 * 60 ? 60 : minutes > 4.5 * 60 ? 30 : 0);
}

export function apprenticeNotes(
  records: readonly Apprentice[],
  shifts: readonly ApprenticeShift[],
): readonly ApprenticeNote[] {
  const notes = new Map<string, { workerId: string; kind: ApprenticeNoteKind; dates: string[] }>();
  const add = (workerId: string, kind: ApprenticeNoteKind, date: string): void => {
    const note = notes.get(`${workerId} ${kind}`) ?? { workerId, kind, dates: [] };
    if (!note.dates.includes(date)) note.dates.push(date);
    notes.set(`${workerId} ${kind}`, note);
  };
  for (const workerId of new Set(records.map((record) => record.workerId))) {
    const own = records.filter((record) => record.workerId === workerId);
    const planned = shifts
      .filter((shift) => shift.workerId === workerId)
      .sort((a, b) => a.date.localeCompare(b.date) || a.startsAt.localeCompare(b.startsAt));
    const minorDays: string[] = [];
    for (const shift of planned) {
      const { date } = shift;
      const record = own.find((one) => one.startsOn <= date && (one.endsOn ?? date) >= date);
      if (own.some(({ adultOn }) => adultOn !== null && date < adultOn)) minorDays.push(date);
      if (record === undefined) {
        // Long after the agreement the person is simply a worker.
        if (
          own.some(
            ({ startsOn, endsOn }) =>
              (date < startsOn && shiftDays(date, NEAR) >= startsOn) ||
              (endsOn !== null && date > endsOn && shiftDays(endsOn, NEAR) >= date),
          )
        )
          add(workerId, 'outside', date);
        continue;
      }
      if (record.schoolDays.includes(weekday(date))) add(workerId, 'school-day', date);
      const mentor = record.mentorWorkerId;
      // A student or young worker needs no mentor under the texts read; an apprentice does.
      if (mentor === null) {
        if (record.kind === 'alternating') add(workerId, 'no-mentor', date);
      } else {
        const [start, end] = span(shift);
        const together = shifts.some((other) => {
          const [from, to] = span(other);
          return (
            other.workerId === mentor &&
            other.date === date &&
            other.worksiteId === shift.worksiteId &&
            from < end &&
            to > start
          );
        });
        if (!together) add(workerId, 'mentor-absent', date);
      }
    }
    const minor = new Set(minorDays);
    let week = 0;
    let last: number | null = null;
    for (const date of [...new Set(planned.map((shift) => shift.date))]) {
      const day = planned.filter((shift) => shift.date === date);
      const spans = day.map(span);
      const midnight = Date.parse(`${date}T00:00:00Z`) / 60_000;
      const start = Math.min(...spans.map(([from]) => from));
      const end = Math.max(...spans.map(([, to]) => to));
      if (minor.has(date)) {
        week += worked(day);
        if (worked(day) > DAY) add(workerId, 'day-hours', date);
        if (weekday(date) === 0) add(workerId, 'sunday', date);
        if (belgianPublicHolidays(Number(date.slice(0, 4))).some((one) => one.date === date))
          add(workerId, 'holiday', date);
        // Allowed when the Monday after is free, which may lie outside the shifts given.
        if (weekday(date) === 6) add(workerId, 'saturday', date);
        if (start < 6 * 60 || end > 20 * 60) add(workerId, 'night', date);
        if (last !== null && midnight + start - last < 12 * 60) add(workerId, 'rest', date);
        if (week > WEEK) add(workerId, 'week-hours', date);
      }
      last = midnight + end;
    }
  }
  return [...notes.values()].sort(
    (a, b) =>
      a.workerId.localeCompare(b.workerId) ||
      APPRENTICE_NOTES.indexOf(a.kind) - APPRENTICE_NOTES.indexOf(b.kind),
  );
}

/**
 * The mentor of a worker whose agreement covers a day, or starts after it (BC75 with BC44,
 * ADR 0180): the colleague Flie suggests to accompany the newcomer. Null when none is recorded.
 */
export function mentorFor(
  records: readonly Apprentice[],
  workerId: string,
  date: string,
): string | null {
  return (
    records
      .filter((record) => record.workerId === workerId && (record.endsOn ?? date) >= date)
      .sort((a, b) => a.startsOn.localeCompare(b.startsOn))[0]?.mentorWorkerId ?? null
  );
}

/** Days before an agreement's last day from which the page says so. */
export const ENDS_SOON = 60;
export const endsSoon = ({ endsOn }: Pick<Apprentice, 'endsOn'>, today: string): boolean =>
  endsOn !== null && endsOn >= today && endsOn <= shiftDays(today, ENDS_SOON);
