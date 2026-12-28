/**
 * How many days a hired machine stood at a project (BC10 and BC72, ADR 0191 amendment), from the
 * places the register kept. Calendar days, the first and the last included, as the page of the tools
 * counts them; the hire company may count otherwise. Pure functions, no I/O.
 */
import { localDateIn, type LocalDate } from './dates';
import { addDays } from './timesheets';

export interface HirePlace {
  /** Whether this place is a site of the project asked about. */
  readonly here: boolean;
  /** Since when, as the office typed it. */
  readonly placedOn: LocalDate | null;
  /** When the register got this place; its day counts when none was typed. */
  readonly recordedAt: string;
}

const span = (from: LocalDate, to: LocalDate): number =>
  to < from ? 0 : Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000) + 1;

/**
 * The days at the project from the first hire day until the machine went back, or until `today`. The
 * day of a move counts for the new place. A first place without a typed day counts from the first
 * hire day; days before a typed one were spent at a place nobody recorded, so no project gets them.
 */
export function hireDaysHere(
  hire: { readonly hiredOn: LocalDate; readonly goneOn: LocalDate | null },
  places: readonly HirePlace[],
  today: LocalDate,
  timeZone: string,
): number {
  const last = hire.goneOn !== null && hire.goneOn < today ? hire.goneOn : today;
  const starts = places.map(({ placedOn, recordedAt }, index) => {
    const day =
      placedOn ?? (index === 0 ? hire.hiredOn : localDateIn(new Date(recordedAt), timeZone));
    return day < hire.hiredOn ? hire.hiredOn : day;
  });
  return places.reduce((sum, { here }, index) => {
    const from = starts[index];
    if (!here || from === undefined) return sum;
    const next = starts[index + 1];
    const until = next === undefined ? last : addDays(next, -1);
    return sum + span(from, until < last ? until : last);
  }, 0);
}
