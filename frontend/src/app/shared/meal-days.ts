/**
 * How many meal vouchers go with a worker's quarter (BC35, ADR 0118 amendment). PC 124 agreement
 * 199088 of 19 March 2026, arts. 1, 11 to 13, and royal decree of 28 November 1969, art. 19bis,
 * § 2, 2° (both in legal-sources): one voucher per day of real work, put right by the last day of
 * the month after the quarter; or by hours, only where a collective agreement or the work rules
 * say so. Pure functions; no amount, and nothing is stored. An AI reading; no lawyer checked it.
 */
import { quarterOf, shiftQuarter } from '../pages/contract-quarters';
import type { StudentList } from '../pages/team-learners';
import { pc124FitOn, type WorkerCategories } from './joint-committee';
import { employerOn, type TeamPerson } from './team-work';
import { csvField } from './trip-csv';

/** `GET /payroll/worked-days?month=`. */
export interface WorkedDays {
  readonly month: string;
  readonly days: readonly {
    readonly workerId: string;
    readonly date: string;
    readonly minutes: number;
    readonly waiting: boolean;
  }[];
  readonly people: readonly TeamPerson[];
}

/** What the company's own lists say about contracts the agreement leaves out; null when unread. */
export interface MealLists {
  readonly students: StudentList | null;
  readonly flexi: StudentList | null;
  readonly categories: WorkerCategories | null;
}

/** The first quarter the agreement covers: it runs from 1 April 2026. */
export const FIRST_QUARTER = '2026-Q2';

export type MealNoteKind = 'student' | 'flexi' | 'other-staff' | 'unknown-staff';
export const MEAL_NOTES: readonly MealNoteKind[] = [
  'student',
  'flexi',
  'other-staff',
  'unknown-staff',
];

export interface MealRow {
  readonly workerId: string;
  readonly name: string;
  /** Approved days per month of the quarter, in order. */
  readonly months: readonly number[];
  readonly days: number;
  readonly minutes: number;
  /** Days that still run or whose week is not approved; not counted. */
  readonly waiting: number;
  /** Counted days for which the agreement may give no voucher, by reason. */
  readonly notes: readonly { readonly kind: MealNoteKind; readonly days: number }[];
}

export function monthsOf(quarter: string): readonly string[] {
  const first = (Number(quarter.slice(6)) - 1) * 3 + 1;
  return [0, 1, 2].map((n) => `${quarter.slice(0, 4)}-${String(first + n).padStart(2, '0')}`);
}

/** The last day of the first month after the quarter (agreement, art. 13). */
export function correctionDay(quarter: string): string {
  const year = Number(quarter.slice(0, 4));
  // Day 0 of the month after next is the last day of the month after the quarter.
  return new Date(Date.UTC(year, Number(quarter.slice(6)) * 3 + 1, 0)).toISOString().slice(0, 10);
}

/** In the first month of a quarter: the quarter before, whose number must be right by month end. */
export function quarterToCorrect(today: string): string | null {
  return Number(today.slice(5, 7)) % 3 === 1 ? shiftQuarter(quarterOf(today), -1) : null;
}

function onList(list: StudentList | null, workerId: string, date: string): boolean {
  const recorded = new Set((list?.records ?? []).map((record) => record.engagementId));
  return (list?.engagements ?? []).some(
    (one) =>
      one.workerId === workerId &&
      recorded.has(one.id) &&
      one.startsOn <= date &&
      (one.endsOn ?? date) >= date,
  );
}

function noteOn(lists: MealLists, workerId: string, date: string): MealNoteKind | null {
  if (onList(lists.students, workerId, date)) return 'student';
  if (onList(lists.flexi, workerId, date)) return 'flexi';
  const fit = pc124FitOn(lists.categories, workerId, date);
  return fit === 'yes' ? null : fit === 'no' ? 'other-staff' : 'unknown-staff';
}

/**
 * The company's own workers by name. A day worked for an agency or another company is left out;
 * a day without any engagement is in `unknown`, so it is not lost in silence.
 */
export function mealRows(
  quarter: string,
  read: readonly WorkedDays[],
  lists: MealLists,
): { readonly rows: readonly MealRow[]; readonly unknown: readonly string[] } {
  const months = monthsOf(quarter);
  const people = read.flatMap((month) => month.people);
  const nameOf = new Map(people.map((person) => [person.workerId, person.workerName]));
  const byWorker = new Map<string, WorkedDays['days'][number][]>();
  const unknown = new Set<string>();
  for (const day of read.flatMap((month) => month.days)) {
    const employer = employerOn(people, day.workerId, day.date);
    if (employer === null) unknown.add(nameOf.get(day.workerId) ?? day.workerId);
    if (employer === 'own')
      byWorker.set(day.workerId, [...(byWorker.get(day.workerId) ?? []), day]);
  }
  const rows = [...byWorker].map(([workerId, days]): MealRow => {
    const counted = days.filter((day) => !day.waiting);
    const kinds = counted.map((day) => noteOn(lists, workerId, day.date));
    return {
      workerId,
      name: nameOf.get(workerId) ?? workerId,
      months: months.map((month) => counted.filter((day) => day.date.startsWith(month)).length),
      days: counted.length,
      minutes: counted.reduce((sum, day) => sum + day.minutes, 0),
      waiting: days.length - counted.length,
      notes: MEAL_NOTES.map((kind) => ({
        kind,
        days: kinds.filter((one) => one === kind).length,
      })).filter((note) => note.days > 0),
    };
  });
  return {
    rows: rows.sort((a, b) => a.name.localeCompare(b.name)),
    unknown: [...unknown].sort((a, b) => a.localeCompare(b)),
  };
}

/** The other method's figures, as the office typed them; never stored. */
export interface HoursMethod {
  /** The normal hours a day of the full-time reference person. */
  readonly dailyHours: number;
  /** The most days that person can work in the quarter. */
  readonly maximumDays: number;
}

/** Hours divided by the normal hours a day, rounded up, never above the quarter's maximum. */
export function byHours(minutes: number, method: HoursMethod): number {
  const perDay = Math.round(method.dailyHours * 60);
  return Math.min(Math.ceil(minutes / perDay), method.maximumDays);
}

/** The vouchers given per worker, from a pasted list; `unread` are lines or names Flie can't place. */
export interface VouchersGiven {
  readonly counts: ReadonlyMap<string, number>;
  readonly unread: readonly string[];
}

/** A name without accents, signs or order: "Peeters, An" is "An Peeters". */
const nameKey = (name: string): string =>
  name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter((word) => word !== '')
    .sort()
    .join(' ');

/** A name without digits, a space, tab, comma, colon or semicolon, and a whole number at the end. */
const GIVEN_LINE = /^(\D+?)[\s;,:"]+(\d{1,3})(?:[.,]0+)?"?$/;

/**
 * Reads one worker per line, a name and then a number. Lines for the same worker add up, so three
 * monthly lists can be pasted together. A name two workers share is not placed with either.
 */
export function vouchersGiven(text: string, rows: readonly MealRow[]): VouchersGiven {
  const counts = new Map<string, number>();
  const unread: string[] = [];
  for (const line of text.split('\n').map((one) => one.trim())) {
    if (line === '') continue;
    const read = GIVEN_LINE.exec(line);
    const key = nameKey(read?.[1] ?? '');
    const [row, second] = rows.filter((one) => key !== '' && nameKey(one.name) === key);
    if (row === undefined || second !== undefined) unread.push(line);
    else counts.set(row.workerId, (counts.get(row.workerId) ?? 0) + Number(read?.[2]));
  }
  return { counts, unread };
}

/** Vouchers that go with the quarter, by days or, with that method's figures, by hours. */
export const vouchersDue = (row: MealRow, method: HoursMethod | null): number =>
  method === null ? row.days : byHours(row.minutes, method);

const CSV_HEADER = ['workerId', 'worker', 'quarter'] as const;

/** Empty, not 0, for a worker the pasted list does not name. */
const givenColumns = (
  row: MealRow,
  method: HoursMethod | null,
  count: number | undefined,
): (number | string)[] =>
  count === undefined ? ['', ''] : [count, count - vouchersDue(row, method)];

/** One line per worker, with stable English column names, for the payroll office. */
export function mealCsv(
  quarter: string,
  rows: readonly MealRow[],
  method: HoursMethod | null,
  given: VouchersGiven | null = null,
): string {
  const header = [
    ...CSV_HEADER,
    ...monthsOf(quarter).map((month) => `days ${month}`),
    'days in quarter',
    'approved hours',
    ...(method === null ? [] : ['vouchers by hours']),
    ...(given === null ? [] : ['vouchers given', 'difference']),
    'days waiting for approval',
    'check',
  ];
  const lines = rows.map((row) => [
    row.workerId,
    row.name,
    quarter,
    ...row.months,
    row.days,
    (row.minutes / 60).toFixed(2),
    ...(method === null ? [] : [byHours(row.minutes, method)]),
    ...(given === null ? [] : givenColumns(row, method, given.counts.get(row.workerId))),
    row.waiting,
    row.notes.map((note) => `${note.kind}: ${String(note.days)}`).join('; '),
  ]);
  return [header, ...lines].map((line) => `${line.map(csvField).join(',')}\r\n`).join('');
}
