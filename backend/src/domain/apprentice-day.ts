/**
 * One day's notes about apprentices, students and young workers for the supervisor of a site
 * (BC75, ADR 0144 amendment). Worked out here and not in the browser, so that a supervisor gets
 * the note and never the record behind it: no birthday, school days, mentor or agreement. The
 * rules are those of the office's notes in `apprentice-rules.ts`; `apprentice-day.test.ts`
 * compares the two. What only the office can act on is left out: the agreement's days, the hours
 * of the week and the rest between two days. Pure functions, no I/O.
 */
import type { Apprentice } from './apprentices';
import type { LocalDate } from './dates';
import { isPublicHoliday } from './last-day';

export const APPRENTICE_DAY_NOTES = [
  'school-day',
  'no-mentor',
  'mentor-absent',
  'day-hours',
  'sunday',
  'holiday',
  'saturday',
  'night',
] as const;
export type ApprenticeDayNoteKind = (typeof APPRENTICE_DAY_NOTES)[number];

export interface ApprenticeDayNote {
  readonly workerId: string;
  readonly kind: ApprenticeDayNoteKind;
}

export interface DayShift {
  readonly workerId: string;
  readonly worksiteId: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

const minutesOf = (time: string): number => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
/** A shift that ends at or before its start runs into the next day. */
const span = ({ startsAt, endsAt }: DayShift): readonly [number, number] => {
  const [start, end] = [minutesOf(startsAt), minutesOf(endsAt)];
  return [start, end > start ? end : end + 1440];
};

/** `shifts` are the day's, already limited to the sites the reader supervises. */
export function apprenticeDayNotes(
  records: readonly Apprentice[],
  shifts: readonly DayShift[],
  date: LocalDate,
): ApprenticeDayNote[] {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return [...new Set(shifts.map((shift) => shift.workerId))].sort().flatMap((workerId) => {
    const own = records.filter((record) => record.workerId === workerId);
    const planned = shifts.filter((shift) => shift.workerId === workerId);
    const found = new Set<ApprenticeDayNoteKind>();
    const record = own.find((one) => one.startsOn <= date && (one.endsOn ?? date) >= date);
    if (record !== undefined) {
      if (record.schoolDays.includes(weekday)) found.add('school-day');
      // A student or young worker needs no mentor under the texts read; an apprentice does.
      if (record.mentorWorkerId === null) {
        if (record.kind === 'alternating') found.add('no-mentor');
      } else if (
        planned.some((shift) => {
          const [start, end] = span(shift);
          return !shifts.some((other) => {
            const [from, to] = span(other);
            return (
              other.workerId === record.mentorWorkerId &&
              other.worksiteId === shift.worksiteId &&
              from < end &&
              to > start
            );
          });
        })
      )
        found.add('mentor-absent');
    }
    if (own.some(({ adultOn }) => adultOn !== null && date < adultOn)) {
      const spans = planned.map(span);
      const minutes = spans.reduce((sum, [start, end]) => sum + end - start, 0);
      // The rest of art. 34 of the Labour Act comes off: a planned shift holds no break.
      const worked = minutes - (minutes > 6 * 60 ? 60 : minutes > 4.5 * 60 ? 30 : 0);
      if (worked > 8 * 60) found.add('day-hours');
      if (weekday === 0) found.add('sunday');
      if (isPublicHoliday(date)) found.add('holiday');
      if (weekday === 6) found.add('saturday');
      if (spans.some(([start, end]) => start < 6 * 60 || end > 20 * 60)) found.add('night');
    }
    return APPRENTICE_DAY_NOTES.filter((kind) => found.has(kind)).map((kind) => ({
      workerId,
      kind,
    }));
  });
}
