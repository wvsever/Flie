import type { Employer, Worker } from '../api/models';
import { shiftDays } from '../shared/today';

/**
 * The nine points of the royal decree of 7 June 2013, art. 2, for a self-employed person on a
 * building site (BC85, ADR 0160). *Yes* always points to an employment contract. A count is a presumption that either side can rebut, never a finding.
 */
export type Answer = 'yes' | 'no' | 'unknown';
export const ANSWERS: readonly Answer[] = ['unknown', 'yes', 'no'];

/** Points a, b and c are read for the contractor's company and for the person's own business. */
export const SPLIT_POINTS = ['a', 'b', 'c'] as const;
export const SINGLE_POINTS = ['d', 'e', 'f', 'h', 'i'] as const;
export type SplitPoint = (typeof SPLIT_POINTS)[number];
export type SinglePoint = (typeof SINGLE_POINTS)[number];

/** Every question about the points, in the order of the decree. */
export const QUESTIONS = [
  'aCompany',
  'aPerson',
  'bCompany',
  'bPerson',
  'cCompany',
  'cPerson',
  'd',
  'e',
  'f',
  'gFact',
  'gFreedom',
  'h',
  'i',
] as const satisfies readonly (`${SplitPoint}${'Company' | 'Person'}` | SinglePoint | GPoint)[];
type GPoint = 'gFact' | 'gFreedom';
export type Question = (typeof QUESTIONS)[number];
export type Answers = Readonly<Partial<Record<Question, Answer>>>;

export type Through = 'self' | 'company' | 'employee' | 'unknown';
export const THROUGH: readonly Through[] = ['unknown', 'self', 'company', 'employee'];

/** The four questions that decide whether the nine points are the question at all. */
export interface FirstAnswers {
  readonly through: Through;
  readonly ownEmployee: Answer;
  readonly family: Answer;
  readonly sector: Answer;
}

/** One engagement's saved answers, while the company keeps them (ADR 0212). */
export interface StoredAnswers {
  readonly workerId: string;
  readonly engagementId: string;
  readonly answeredOn: string;
  readonly startsOn: string;
  readonly first: FirstAnswers;
  readonly answers: Answers;
  readonly rented: readonly string[];
}

/**
 * Why the nine points do not apply, or null. An employee of a subcontractor comes first, because
 * they get no sheet at all; then the rule that cannot be rebutted (Employment Contracts Act,
 * art. 5bis), then family (Programme Act, art. 337/1, § 3) and the sectors (decree, art. 1, § 2).
 */
export function notTheQuestion(
  first: FirstAnswers,
): 'employee' | 'ownEmployee' | 'family' | 'sector' | null {
  if (first.through === 'employee') return 'employee';
  if (first.ownEmployee === 'yes') return 'ownEmployee';
  if (first.family === 'yes') return 'family';
  return first.sector === 'no' ? 'sector' : null;
}

export type Presumption = 'employment' | 'selfEmployed' | 'neither';
export interface Reading {
  /** Null when both ways of reading a, b and c have the same answers. */
  readonly business: 'Company' | 'Person' | null;
  /** Null when both ways of reading g have the same answer. */
  readonly clients: GPoint | null;
  readonly yes: number;
  readonly no: number;
  readonly presumption: Presumption;
}

/** More than half of nine: five. */
const HALF = 5;

/** The count for each way of reading the points; one line when the answers do not differ. */
export function readings(answers: Answers): Reading[] {
  const answer = (question: Question): Answer => answers[question] ?? 'unknown';
  const sameBusiness = SPLIT_POINTS.every(
    (point) => answer(`${point}Company`) === answer(`${point}Person`),
  );
  const sameClients = answer('gFact') === answer('gFreedom');
  const found: Reading[] = [];
  for (const business of sameBusiness ? (['Company'] as const) : (['Company', 'Person'] as const))
    for (const clients of sameClients ? (['gFact'] as const) : (['gFact', 'gFreedom'] as const)) {
      const nine = [
        ...SPLIT_POINTS.map((point) => answer(`${point}${business}`)),
        ...SINGLE_POINTS.map(answer),
        answer(clients),
      ];
      const yes = nine.filter((one) => one === 'yes').length;
      const no = nine.filter((one) => one === 'no').length;
      found.push({
        business: sameBusiness ? null : business,
        clients: sameClients ? null : clients,
        yes,
        no,
        presumption: yes >= HALF ? 'employment' : no >= HALF ? 'selfEmployed' : 'neither',
      });
    }
  return found;
}

/**
 * The last day the commission can be asked after the start (Programme Act, art. 338, § 2: one year
 * from it). The Act does not say how that day is counted, so this is the earlier one.
 */
export function commissionUntil(startsOn: string): string {
  return shiftDays(`${String(Number(startsOn.slice(0, 4)) + 1)}${startsOn.slice(4)}`, -1);
}

/** Somebody who works with the crew from another company, which can be their own. */
export interface Outsider {
  readonly engagementId: string;
  readonly name: string;
  readonly employer: string;
  /** The day of the saved answers; null without them. */
  readonly answeredOn: string | null;
  readonly commissionUntil: string;
}

/**
 * Everybody engaged today or later with a company that is neither the own one nor an agency: those
 * without saved answers first, then the oldest answers. Flie does not know who is self-employed.
 */
export function outsiders(
  workers: readonly Worker[],
  employers: readonly Employer[],
  saved: readonly Pick<StoredAnswers, 'engagementId' | 'answeredOn' | 'startsOn'>[],
  today: string,
): Outsider[] {
  const other = new Map(
    employers
      .filter((one) => !one.ownCompany && !one.temporaryAgency)
      .map((one) => [one.id, one.displayName]),
  );
  return workers
    .filter((worker) => worker.active && !worker.erased)
    .flatMap((worker) =>
      worker.engagements.flatMap((one): Outsider[] => {
        const employer = other.get(one.employerId);
        if (employer === undefined || (one.endsOn !== null && one.endsOn < today)) return [];
        const answers = saved.find(({ engagementId }) => engagementId === one.id);
        return [
          {
            engagementId: one.id,
            name: worker.displayName,
            employer,
            answeredOn: answers?.answeredOn ?? null,
            commissionUntil: commissionUntil(answers?.startsOn ?? one.startsOn),
          },
        ];
      }),
    )
    .sort(
      (a, b) =>
        (a.answeredOn ?? '').localeCompare(b.answeredOn ?? '') || a.name.localeCompare(b.name),
    );
}

/** The most days one request for the plan covers. */
const PLAN_DAYS = 62;

/** The plan's periods from `from` to `to`, both included. */
export function planPeriods(from: string, to: string): { from: string; to: string }[] {
  const periods: { from: string; to: string }[] = [];
  for (let start = from; start <= to; start = shiftDays(start, PLAN_DAYS)) {
    const end = shiftDays(start, PLAN_DAYS - 1);
    periods.push({ from: start, to: end < to ? end : to });
  }
  return periods;
}

/** The first day of the month eleven months before `today`: twelve months with this one. */
export function yearBack(today: string): string {
  const [year, month] = today.split('-').map(Number);
  return new Date(Date.UTC(year ?? 1970, (month ?? 1) - 12, 1)).toISOString().slice(0, 10);
}

export interface PlannedShift {
  readonly workerId: string;
  readonly worksiteId: string;
  readonly date: string;
}
export interface PlannedDays {
  readonly days: number;
  /** Days with at least one own worker planned at the same site. */
  readonly withOwn: number;
  readonly months: readonly { readonly month: string; readonly days: number }[];
}

/** Days the person was planned, per month, and with own workers at the same site. */
export function plannedDays(
  shifts: readonly PlannedShift[],
  workerId: string,
  isOwn: (workerId: string, date: string) => boolean,
): PlannedDays {
  const own = new Set(
    shifts
      .filter((shift) => shift.workerId !== workerId && isOwn(shift.workerId, shift.date))
      .map((shift) => `${shift.date} ${shift.worksiteId}`),
  );
  const mine = shifts.filter((shift) => shift.workerId === workerId);
  const dates = [...new Set(mine.map((shift) => shift.date))].sort();
  const crew = new Set(
    mine.filter((s) => own.has(`${s.date} ${s.worksiteId}`)).map((shift) => shift.date),
  );
  const months = new Map<string, number>();
  for (const date of dates) months.set(date.slice(0, 7), (months.get(date.slice(0, 7)) ?? 0) + 1);
  return {
    days: dates.length,
    withOwn: crew.size,
    months: [...months].map(([month, days]) => ({ month, days })),
  };
}
