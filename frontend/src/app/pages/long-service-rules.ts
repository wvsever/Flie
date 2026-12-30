/**
 * Extra leave and the bonus for long service (BC126, ADR 0241), for manual workers of joint
 * committee 124. An AI reading of two agreements; the company owes and pays both.
 *
 * - Leave each year from 15 years (one day), 25 (two) and 30 (three): agreement of 26 June 2023,
 *   art. 3 (legal-sources/pc124-cao-2023-06-26-seniority-leave).
 * - Once €500 gross after 25 years and €700 after 35, when the worker worked at least one day in the
 *   year before: agreement of 14 May 2009, arts. 2 and 3 (legal-sources/pc124-cao-2009-05-14-seniority-bonus).
 * Pure functions.
 */
import type { WorkerCategory } from '../shared/joint-committee';
import type { Stored } from './people-register-page';

export interface LongService {
  readonly workerId: string;
  readonly engagementId: string;
  readonly seniorityFrom: string;
  readonly leaveYears: readonly number[];
}

export interface ServiceYear {
  readonly enabled: boolean;
  readonly year: number;
  readonly committee: string | null;
  readonly records: readonly Stored<LongService>[];
  readonly engagements: readonly {
    readonly id: string;
    readonly workerId: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly category: WorkerCategory;
  }[];
  readonly worked: readonly string[];
  readonly allowances:
    | readonly {
        readonly id: string;
        readonly version: number;
        readonly workerId: string;
        readonly halfDays: number;
      }[]
    | null;
}

const MILESTONES: readonly number[] = [15, 25, 30, 35];
/** €500 and €700; the page's texts name the amounts. */
const BONUS_YEARS: readonly number[] = [25, 35];
const leaveDays = (years: number): 0 | 1 | 2 | 3 =>
  years >= 30 ? 3 : years >= 25 ? 2 : years >= 15 ? 1 : 0;

/** The same day in another year; 29 February becomes 1 March in a year without one. */
export function sameDayIn(day: string, year: number): string {
  const date = new Date(Date.UTC(year, Number(day.slice(5, 7)) - 1, Number(day.slice(8))));
  return date.toISOString().slice(0, 10);
}

export interface ServiceLine {
  readonly engagementId: string;
  readonly workerId: string;
  /** The confirmed record; null while Flie counts from the engagement's first day. */
  readonly record: Stored<LongService> | null;
  readonly from: string;
  readonly years: number;
  /** 0 when only an earlier contract, once confirmed, could give 15 years. */
  readonly days: 0 | 1 | 2 | 3;
  /** The day 15, 25, 30 or 35 years are reached in this year; null in the years between. */
  readonly reachedOn: string | null;
  /** No start of work is recorded in the year before the bonus, although that year has begun. */
  readonly noWork: boolean;
  /** The first day of an earlier contract with the company, while no start is confirmed. */
  readonly earlier: string | null;
  /** Nobody recorded yet whether this is a manual worker. */
  readonly categoryUnknown: boolean;
}

/** What the office year counts: a number of years reached, or a day to confirm first. */
export const asksForConfirmation = ({ reachedOn, days }: ServiceLine): boolean =>
  reachedOn !== null || days === 0;

/** Whoever has a right in the year and is still engaged, those who reach something first. */
export function serviceLines(read: ServiceYear, today: string): readonly ServiceLine[] {
  // Another committee has its own agreements.
  if (read.committee !== null && read.committee !== '124') return [];
  const { year } = read;
  return read.engagements
    .flatMap((engagement): ServiceLine[] => {
      const { id, workerId, startsOn, endsOn, category } = engagement;
      if (category === 'other' || startsOn > `${year}-12-31`) return [];
      const first = today > `${year}-01-01` ? today : `${year}-01-01`;
      if (endsOn !== null && endsOn < first) return [];
      const record = read.records.find((one) => one.engagementId === id) ?? null;
      const from = record?.seniorityFrom ?? startsOn;
      const reached = year - Number(from.slice(0, 4));
      const day = MILESTONES.includes(reached) ? sameDayIn(from, year) : null;
      // Whoever leaves before the day keeps the days of the years before it.
      const leaves = day !== null && endsOn !== null && endsOn < day;
      const years = leaves ? reached - 1 : reached;
      const reachedOn = leaves ? null : day;
      const earlier =
        record === null
          ? (read.engagements
              .filter((one) => one.workerId === workerId && one.startsOn < startsOn)
              .map((one) => one.startsOn)
              .sort()[0] ?? null)
          : null;
      const days = leaveDays(years);
      if (days === 0 && (earlier === null || leaveDays(year - Number(earlier.slice(0, 4))) === 0))
        return [];
      return [
        {
          engagementId: id,
          workerId,
          record,
          from,
          years,
          days,
          reachedOn,
          noWork:
            reachedOn !== null &&
            BONUS_YEARS.includes(years) &&
            sameDayIn(from, year - 1) <= today &&
            !read.worked.includes(id),
          earlier,
          categoryUnknown: category === 'unknown',
        },
      ];
    })
    .sort((a, b) => (a.reachedOn ?? '9999').localeCompare(b.reachedOn ?? '9999'));
}
