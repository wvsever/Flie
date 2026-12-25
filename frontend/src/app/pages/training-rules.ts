/**
 * Trainings against Constructiv's published conditions, and hours per worker and year (BC74,
 * ADR 0143), worked out in the browser. Advice only: Constructiv decides on each refund.
 *
 * Sources: the rates and dates on Constructiv's page on financing training
 * (constructiv.be/fr/formation/financements-pour-les-formations), read on 24 December 2026;
 * 4 hours, the caps, the year from 1 September and the training plan in the PC 124 agreement of
 * 26 June 2023, arts. 20, 21, 38, 41, 43 and 44 (legal-sources/pc124-cao-2023-06-26-training-employment). Its
 * extension ends on 31 December 2026 and no later one was found. Pure functions.
 */
export const TRAINING_KINDS = [
  'in-company',
  'weekday',
  'winter',
  'saturday',
  'evening',
  'other',
] as const;
export type TrainingKind = (typeof TRAINING_KINDS)[number];

export interface TrainingAttendance {
  readonly workerId: string;
  readonly date: string;
  readonly minutes: number;
}

export interface Training {
  readonly title: string;
  readonly provider: string | null;
  readonly kind: TrainingKind;
  readonly formal: boolean;
  readonly startsOn: string;
  readonly endsOn: string;
  readonly plannedPeople: number | null;
  readonly planSentOn: string | null;
  readonly planApprovedOn: string | null;
  readonly proof: string | null;
  readonly askedOn: string | null;
  readonly outcome: 'received' | 'refused' | null;
  readonly outcomeOn: string | null;
  readonly attendance: readonly TrainingAttendance[];
}

export const RATES_READ_ON = '2026-12-24';
/** The last day of the agreement behind the refunds, as extended. */
export const AGREEMENT_ENDS_ON = '2026-12-31';
/** Euro per hour and worker to the company (arts. 38, 41 and 43); `other` has no such rate. */
const RATES: Readonly<Partial<Record<TrainingKind, number>>> = {
  'in-company': 25,
  weekday: 25,
  winter: 10,
  saturday: 10,
  evening: 10,
};
const SHORTEST = 4 * 60;
/**
 * The most Constructiv pays per worker and year from 1 September: 140 hours for weekday and
 * in-company training together (arts. 21 and 44), 160 a winter (art. 41) and 40 in the evening
 * (art. 43). The agreement sets none for Saturdays.
 */
const CAPS = [
  { remark: 'over-most', kinds: ['weekday', 'in-company'], minutes: 140 * 60 },
  { remark: 'over-winter', kinds: ['winter'], minutes: 160 * 60 },
  { remark: 'over-evening', kinds: ['evening'], minutes: 40 * 60 },
] as const satisfies readonly {
  remark: string;
  kinds: readonly TrainingKind[];
  minutes: number;
}[];
/** One training day in the overview: eight hours. Flie's choice; the texts read give none. */
export const DAY_MINUTES = 8 * 60;

const total = (lines: readonly TrainingAttendance[]): number =>
  lines.reduce((sum, { minutes }) => sum + minutes, 0);

/** Constructiv's year of a day: the year in which its 1 September falls. */
export const sectorYear = (date: string): number =>
  Number(date.slice(0, 4)) - (date.slice(5) < '09-01' ? 1 : 0);

/** What the claim could come to for the company in euro, or null where no hourly rate applies. */
export function claimAmount(training: Training): { rate: number; euro: number } | null {
  const rate = RATES[training.kind];
  return rate === undefined
    ? null
    : { rate, euro: Math.round((total(training.attendance) / 60) * rate * 100) / 100 };
}

export type TrainingRemark =
  | { readonly kind: 'plan-not-sent' | 'plan-not-approved' | 'after-agreement' }
  | { readonly kind: 'winter-dates' | 'no-proof' }
  /** Workers under four hours in this training, or over a cap in Constructiv's year. */
  | {
      readonly kind: 'too-short' | (typeof CAPS)[number]['remark'];
      readonly workerIds: readonly string[];
    };

const inWinter = (date: string): boolean => date.slice(5) >= '12-01' || date.slice(5) <= '03-31';

/** What could stand in the way of a refund; empty for a training without one or that is settled. */
export function trainingRemarks(
  training: Training,
  all: readonly Training[],
  today: string,
): readonly TrainingRemark[] {
  if (training.kind === 'other' || training.outcome !== null) return [];
  const remarks: TrainingRemark[] = [];
  if (training.planSentOn === null) remarks.push({ kind: 'plan-not-sent' });
  else if (training.planApprovedOn === null) remarks.push({ kind: 'plan-not-approved' });
  if (training.endsOn > AGREEMENT_ENDS_ON) remarks.push({ kind: 'after-agreement' });
  const { startsOn, endsOn } = training;
  if (
    training.kind === 'winter' &&
    // Both ends in the same winter: a longer training passes through the summer.
    !(inWinter(startsOn) && inWinter(endsOn) && sectorYear(startsOn) === sectorYear(endsOn))
  )
    remarks.push({ kind: 'winter-dates' });
  if (training.proof === null && endsOn < today) remarks.push({ kind: 'no-proof' });

  const people = [...new Set(training.attendance.map(({ workerId }) => workerId))];
  const linesOf = (lines: readonly TrainingAttendance[], id: string): TrainingAttendance[] =>
    lines.filter(({ workerId }) => workerId === id);
  const tooShort =
    endsOn < today ? people.filter((id) => total(linesOf(training.attendance, id)) < SHORTEST) : [];
  if (tooShort.length > 0) remarks.push({ kind: 'too-short', workerIds: tooShort });
  for (const { remark, kinds, minutes } of CAPS) {
    const capped = (kind: TrainingKind): boolean => kinds.some((one) => one === kind);
    if (!capped(training.kind)) continue;
    const claimed = all.filter(({ kind }) => capped(kind)).flatMap((one) => one.attendance);
    const over = people.filter((id) => {
      const years = new Set(linesOf(training.attendance, id).map(({ date }) => sectorYear(date)));
      return [...years].some(
        (year) =>
          total(linesOf(claimed, id).filter(({ date }) => sectorYear(date) === year)) > minutes,
      );
    });
    if (over.length > 0) remarks.push({ kind: remark, workerIds: over });
  }
  return remarks;
}

export interface YearHours {
  readonly workerId: string;
  readonly formal: number;
  readonly informal: number;
}

/** Minutes per worker in a calendar year, by the day of each line. */
export function yearHours(trainings: readonly Training[], year: number): readonly YearHours[] {
  const hours = new Map<string, { formal: number; informal: number }>();
  for (const { formal, attendance } of trainings)
    for (const { workerId, date, minutes } of attendance) {
      if (Number(date.slice(0, 4)) !== year) continue;
      const row = hours.get(workerId) ?? { formal: 0, informal: 0 };
      row[formal ? 'formal' : 'informal'] += minutes;
      hours.set(workerId, row);
    }
  return [...hours].map(([workerId, row]) => ({ workerId, ...row }));
}

/** The trainings that touch a calendar year, in date order, for the draft of the yearly plan. */
export const trainingsOf = <T extends Training>(trainings: readonly T[], year: number): T[] =>
  trainings
    .filter(({ startsOn, endsOn }) => startsOn <= `${year}-12-31` && endsOn >= `${year}-01-01`)
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn) || a.title.localeCompare(b.title));
