/**
 * The payroll file and its reconciliation, built on the phone or laptop from the approved figures
 * the server sends (ticket E2, second slice; ADR 0023). Pure functions: nothing here talks to the
 * server, so the same week and mapping always give the same file.
 */
import { ABSENCE_CATEGORIES, type AbsenceCategory } from './absences';
import type { DayOff } from './calendar';
import { notHolidayDayOn, type NamedDay } from './holiday-days';
import {
  supplementArticle,
  supplementOf,
  supplementPercent,
  type SupplementHours,
} from './pay-records';
import { mondayOf, shiftDays } from './today';
import type { TravelDay } from './travel-days';
import { wageCategoryOn, type DatedWageCategory } from './wage-categories';
import { lostDays, type WeatherListActivity, type WeatherStop } from './weather-stops';

/**
 * `public-holiday` and `rest-day` are days of an approved holiday that the company calendar marks
 * as such (ADR 0024 and ADR 0023, amendments of 5 December 2026): art. 68 of the royal decree of
 * 30 March 1967 does not count them as holiday days, and payroll tells them apart by code.
 */
export const PAYROLL_KINDS = [
  'worked',
  ...ABSENCE_CATEGORIES,
  'public-holiday',
  'rest-day',
  // Compensatory rest approved as construction catch-up rest: royal decree of 10 June 2001,
  // art. 16, 2° (ADR 0024 amendment of 5 December 2026).
  'construction-catch-up-rest',
  // Hours lost to bad weather after the work had started: royal decree of 10 June 2001, art. 23,
  // 3° (BC6, ADR 0091).
  'weather-stop',
] as const;
export type PayrollKind = (typeof PAYROLL_KINDS)[number];
export type PayrollCodes = Readonly<Record<PayrollKind, string | null>>;

/** The message key that names a kind of line on screen. */
export function payrollKindLabel(
  kind: PayrollKind,
):
  | 'payroll.kind.worked'
  | 'payroll.kind.public-holiday'
  | 'payroll.kind.rest-day'
  | 'payroll.kind.construction-catch-up-rest'
  | 'payroll.kind.weather-stop'
  | `absence.category.${AbsenceCategory}` {
  return kind === 'worked' ||
    kind === 'public-holiday' ||
    kind === 'rest-day' ||
    kind === 'construction-catch-up-rest' ||
    kind === 'weather-stop'
    ? `payroll.kind.${kind}`
    : `absence.category.${kind}`;
}

export interface PayrollMapping {
  readonly version: number;
  readonly effectiveFrom: string;
  readonly formatName: string;
  readonly codes: PayrollCodes;
  readonly createdAt: string;
}

export interface PayrollAbsenceDay {
  readonly requestId: string;
  readonly date: string;
  readonly category: AbsenceCategory;
  /** Approved as construction catch-up rest (ADR 0024); absent from older answers means no. */
  readonly constructionCatchUp?: boolean;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly minutes: number;
}

/** An engagement covering a day of the week, with its employer's facts, as the server sends it. */
export interface PayrollEngagement {
  readonly employerId: string;
  readonly employerName: string;
  readonly temporaryAgency: boolean;
  readonly startsOn: string;
  readonly endsOn: string | null;
}

/** What the office recorded for one day beside the approved time (ADRs 0077 and 0118). */
export type SupplementFact = Pick<SupplementHours, 'date' | 'supplement' | 'caseNo' | 'minutes'>;
export type TravelFact = Pick<TravelDay, 'date' | 'role' | 'kilometres'>;

export interface PayrollWorker {
  readonly workerId: string;
  readonly workerName: string;
  readonly timesheet: 'approved' | 'not-approved' | 'no-time';
  readonly revision: string | null;
  readonly approvedAt: string | null;
  readonly dailyMs: readonly number[] | null;
  readonly totalMs: number | null;
  readonly absences: readonly PayrollAbsenceDay[];
  /** Engagements overlapping the week, ended ones included; never two on one day. */
  readonly engagements: readonly PayrollEngagement[];
  /**
   * The company's mark as a blue-collar worker of a PC 124 employer (ADR 0039), as recorded now;
   * absent from weeks read before the mark was sent, which then read as not marked.
   */
  readonly pc124BlueCollar?: boolean;
  /**
   * The wage categories the company recorded that count on a day of the week, oldest first (BC35,
   * ADR 0077); absent from older answers, which then read as none recorded.
   */
  readonly wageCategories?: readonly DatedWageCategory[];
  /** Hours with a sector supplement and daily travel (BC35); absent from older answers. */
  readonly supplements?: readonly SupplementFact[];
  readonly travel?: readonly TravelFact[];
  /** Night work per day, Monday first (BC5); null or absent where the approved week has none kept. */
  readonly night?: {
    readonly from20Ms: readonly number[];
    readonly from22Ms: readonly number[];
  } | null;
}

/**
 * The company's choice for agency workers in the payroll file (ADR 0038, amendment of
 * 3 December 2026), read by the server when the week is asked for:
 * - `leave-out` (the default): days an agency pays stay out of the file and are listed apart;
 * - `mark`: those days are in the file with the agency's name in an `agency` column, and listed;
 * - `include`: those days are in the file like any other, as before the choice existed.
 */
export const AGENCY_PAYROLL_CHOICES = ['leave-out', 'mark', 'include'] as const;
export type AgencyPayrollChoice = (typeof AGENCY_PAYROLL_CHOICES)[number];

export interface PayrollWeek {
  readonly week: string;
  readonly timeZone: string;
  readonly mapping: PayrollMapping | null;
  /** The company's choice in force when the week was read. */
  readonly agencyWorkers: AgencyPayrollChoice;
  readonly workers: readonly PayrollWorker[];
  /** The company's days off that touch the week (ADR 0033); absent from older answers. */
  readonly daysOff?: readonly DayOff[];
  /** The week's weather stops (BC6, ADR 0091); absent from older answers. */
  readonly weatherStops?: readonly WeatherStop[];
  /** The company's answer about the 1981 list; null or absent while not known. */
  readonly weatherListActivity?: WeatherListActivity | null;
}

/** One line of the payroll file: one worker, one day, one kind of hours. */
export interface PayrollLine {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
  readonly kind: PayrollKind;
  /** The mapping's code; empty when the mapping has none for the kind (listed as missing). */
  readonly code: string;
  readonly minutes: number;
  /** True for an absence that covers the whole day (00:00 to 24:00). */
  readonly wholeDay: boolean;
  /** The agency that pays the day, when the company chose to mark such lines; otherwise null. */
  readonly agency: string | null;
  /**
   * The calendar's public holiday or collective rest day on a holiday line's day, written in the
   * `day_off` column so the payroll office sees why the line has its kind; otherwise null.
   */
  readonly dayOff: NamedDay | null;
  /** The recorded wage category that counts on the day, or null (BC35, ADR 0077). */
  readonly wage: DatedWageCategory | null;
  /** What the clock says about a line of worked hours; null for every other kind. */
  readonly time: TimeFacts | null;
  /** The day's recorded supplements and travel, on its line of worked hours only. */
  readonly supplements: readonly SupplementFact[];
  readonly travel: readonly TravelFact[];
}

/**
 * Facts about a day's worked minutes for the payroll office (BC5, ADR 0023, amendment of
 * 24 December 2026). Whether they are overtime, or paid more, is for the payroll office.
 */
export interface TimeFacts {
  /** Minutes past the eighth and the ninth hour of the day; the first includes the second. */
  readonly over8: number;
  readonly over9: number;
  /** The day's minutes that came after the week's fortieth worked hour. */
  readonly over40: number;
  /** Saturday, Sunday and a public holiday of the company calendar, where the day is one. */
  readonly day: readonly ('saturday' | 'sunday' | 'public-holiday')[];
  /**
   * Minutes worked between 20:00 and 22:00, and between 22:00 and 06:00; null for a week approved
   * before Flie kept them. Work past midnight counts on the day it started, as in the total.
   */
  readonly night: { readonly from20: number; readonly from22: number } | null;
}

export interface PayrollTotal {
  readonly workerId: string;
  readonly kind: PayrollKind;
  readonly minutes: number;
}

/**
 * A kind used this week without a code in the mapping: its lines are in the file with an empty
 * code, for the payroll office to fill in (ADR 0023, amendment of 4 December 2026).
 */
export interface MissingKind {
  readonly kind: PayrollKind;
  readonly minutes: number;
  readonly workers: number;
}

/**
 * A worker engaged by a temporary work agency on some day of the week (ADR 0038, amendment of
 * 3 December 2026). The agency pays them for those days; under `leave-out` the file leaves the
 * days out, under `mark` it marks them.
 */
export interface AgencyWorker {
  readonly worker: PayrollWorker;
  /** The agencies of those days, by name, in the order of their engagements. */
  readonly agencies: readonly string[];
  /** The days of the week the agency pays, in order. */
  readonly days: readonly string[];
  /** True when other days of the week are in the file. */
  readonly partly: boolean;
  /** Approved minutes of those days, all kinds together; null while the week is not approved. */
  readonly minutes: number | null;
}

/**
 * A collective rest day inside an approved holiday of a worker the company has not marked as a
 * PC 124 blue-collar worker: it stays a holiday line, and the screen names it once so the payroll
 * office can decide (ADR 0024 amendment). Flie decides no coverage.
 */
export interface RestDayKept {
  readonly workerName: string;
  readonly date: string;
  readonly name: string;
}

/**
 * A day with recorded supplements or travel but no line of worked hours to carry them: the file
 * leaves them out and the page names the day once.
 */
export interface FactsLeftOut {
  readonly workerName: string;
  readonly date: string;
}

export interface PayrollFile {
  readonly lines: readonly PayrollLine[];
  readonly factsLeftOut: readonly FactsLeftOut[];
  /** Rest days kept as holiday lines because the worker is not marked as PC 124 blue-collar. */
  readonly restDaysKept: readonly RestDayKept[];
  /**
   * Names of the workers marked as PC 124 blue-collar with a line on a day without a recorded wage
   * category. Their lines stay in the file with the column empty.
   */
  readonly withoutWageCategory: readonly string[];
  readonly missing: readonly MissingKind[];
  /** Workers with time this week that is not approved; none of their lines are in the file. */
  readonly heldBack: readonly PayrollWorker[];
  /**
   * Workers with days an agency pays, listed under `leave-out` and `mark` so nothing is dropped or
   * paid silently; empty under `include`.
   */
  readonly agency: readonly AgencyWorker[];
}

const DAY_MS = 60_000;

/**
 * Whole minutes per day that add up to the week's approved total rounded to the minute.
 * Each day keeps its whole minutes; the minutes left over go to the days with the largest
 * remaining seconds, the earlier day first on a tie. When the days do not add up to the total
 * (they always do in an approval snapshot), each day is rounded on its own and the
 * reconciliation shows the difference instead of hiding it.
 */
export function allocateMinutes(dailyMs: readonly number[], totalMs: number): number[] {
  const exact = dailyMs.map((ms) => Math.max(0, ms) / DAY_MS);
  const whole = exact.map(Math.floor);
  const target = Math.round(totalMs / DAY_MS);
  const left = target - whole.reduce((sum, minutes) => sum + minutes, 0);
  const order = exact
    .map((value, index) => ({ index, rest: value - (whole[index] ?? 0) }))
    .filter((day) => day.rest > 0)
    .sort((a, b) => b.rest - a.rest || a.index - b.index);
  if (left < 0 || left > order.length) return exact.map(Math.round);
  for (const day of order.slice(0, left)) whole[day.index] = (whole[day.index] ?? 0) + 1;
  return whole;
}

/** Adds days to a YYYY-MM-DD date. */
function plusDays(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, (day ?? 1) + days))
    .toISOString()
    .slice(0, 10);
}

/**
 * The engagement with a temporary work agency in force on the date, or null. Engagements of one
 * worker never overlap, so a day belongs to one employer at most; a day with no engagement, or
 * one with the own company or a subcontractor, is not an agency's.
 */
export function agencyOn(worker: PayrollWorker, date: string): PayrollEngagement | null {
  const engagement = worker.engagements.find(
    (candidate) =>
      candidate.startsOn <= date && (candidate.endsOn === null || candidate.endsOn >= date),
  );
  return engagement?.temporaryAgency === true ? engagement : null;
}

/** The days of the week (Monday first) on which an agency engages the worker. */
function agencyDays(worker: PayrollWorker, monday: string): string[] {
  return [0, 1, 2, 3, 4, 5, 6]
    .map((day) => plusDays(monday, day))
    .filter((date) => agencyOn(worker, date) !== null);
}

/** Every engagement covering the week is with an agency: nothing of the week is for the file. */
const agencyOnly = (worker: PayrollWorker): boolean =>
  worker.engagements.length > 0 && worker.engagements.every((e) => e.temporaryAgency);

/**
 * The kind of line a day of approved holiday gets (ADR 0024, amendment "days that are not holiday
 * days"): a public holiday in the company calendar is a public-holiday line for everyone; a
 * collective rest day is a rest-day line for a worker the company marked as a blue-collar worker
 * of a PC 124 employer, and stays a holiday line for anyone else; a building-holiday day stays a
 * holiday line, since it is annual holiday. The minutes stay those approved.
 */
export function holidayLine(
  week: Pick<PayrollWeek, 'daysOff'>,
  worker: Pick<PayrollWorker, 'pc124BlueCollar'>,
  date: string,
): { readonly kind: PayrollKind; readonly dayOff: NamedDay | null } {
  const dayOff = notHolidayDayOn(week.daysOff ?? [], date);
  if (dayOff === null) return { kind: 'holiday', dayOff };
  if (dayOff.kind === 'public-holiday') return { kind: 'public-holiday', dayOff };
  return { kind: worker.pc124BlueCollar === true ? 'rest-day' : 'holiday', dayOff };
}

/**
 * The line kind of one approved absence day: its category, for holiday as above, and for
 * compensatory rest approved as construction catch-up rest its own kind (ADR 0024).
 */
function absenceLine(
  week: PayrollWeek,
  worker: PayrollWorker,
  day: Pick<PayrollAbsenceDay, 'category' | 'date' | 'constructionCatchUp'>,
): { readonly kind: PayrollKind; readonly dayOff: NamedDay | null } {
  if (day.category === 'holiday') return holidayLine(week, worker, day.date);
  if (day.category === 'compensatory-rest' && day.constructionCatchUp === true)
    return { kind: 'construction-catch-up-rest', dayOff: null };
  return { kind: day.category, dayOff: null };
}

const exportable = (week: PayrollWeek): PayrollWorker[] =>
  week.workers.filter((worker) => worker.timesheet !== 'not-approved');

/**
 * The minutes each approved worker lost to weather stops, by day (BC6, ADR 0091). None when the
 * company answered that the 1981 list does not cover its work. Approved leave on the day is not
 * lost time. A week that waits for approval has none, as it has no other lines.
 */
function weatherDays(week: PayrollWeek, worker: PayrollWorker): Map<string, number> {
  const days = new Map<string, number>();
  if (week.weatherListActivity === 'no' || worker.timesheet !== 'approved') return days;
  const stops = (week.weatherStops ?? []).map((stop) => ({
    ...stop,
    workers: stop.workers.filter((member) => member.workerId === worker.workerId),
  }));
  const absent = (_: string, date: string): PayrollAbsenceDay[] =>
    worker.absences.filter((day) => day.date === date);
  // An approved week has no time still running, so "now" is never read.
  for (const { date, lost } of lostDays(stops, week.timeZone, `${week.week}T00:00:00.000Z`, absent))
    if (lost.lostMinutes > 0) days.set(date, lost.lostMinutes);
  return days;
}

/** Whether the company's choice keeps a worker's agency days out of the file. */
const leftOut = (week: PayrollWeek): boolean => week.agencyWorkers === 'leave-out';

interface DayEntry {
  worker: PayrollWorker;
  date: string;
  kind: PayrollKind;
  minutes: number;
  wholeDay: boolean;
  /** The engagement with a temporary work agency that covers the day, which pays it. */
  agency: PayrollEngagement | null;
  dayOff: NamedDay | null;
  time: TimeFacts | null;
}

/** A day's night minutes, rounded, and never more together than the line's minutes. */
function nightMinutes(worker: PayrollWorker, day: number, minutes: number): TimeFacts['night'] {
  if (worker.night === null || worker.night === undefined) return null;
  const rounded = (ms: number | undefined): number => Math.round((ms ?? 0) / 60_000);
  const from22 = Math.min(minutes, rounded(worker.night.from22Ms[day]));
  return { from22, from20: Math.min(minutes - from22, rounded(worker.night.from20Ms[day])) };
}

/** The facts of one day's worked minutes; `before` is what the week already counted. */
function timeFacts(
  week: PayrollWeek,
  worker: PayrollWorker,
  day: number,
  minutes: number,
  before: number,
): TimeFacts {
  const over = (limit: number, worked: number): number => Math.max(0, worked - limit);
  const holiday = notHolidayDayOn(week.daysOff ?? [], plusDays(week.week, day));
  return {
    over8: over(8 * 60, minutes),
    over9: over(9 * 60, minutes),
    over40: Math.min(minutes, over(40 * 60, before + minutes)),
    day: [
      ...(day === 5 ? (['saturday'] as const) : day === 6 ? (['sunday'] as const) : []),
      ...(holiday?.kind === 'public-holiday' ? (['public-holiday'] as const) : []),
    ],
    night: nightMinutes(worker, day, minutes),
  };
}

/**
 * Every kind's minutes per worker and day, before any code is applied. The worked minutes are
 * allocated over the whole week first, so the days left out for an agency and the days in the
 * file add up to the approved total.
 */
function minutesByDay(week: PayrollWeek): DayEntry[] {
  const entries: DayEntry[] = [];
  for (const worker of exportable(week)) {
    if (worker.dailyMs !== null && worker.totalMs !== null) {
      let before = 0;
      allocateMinutes(worker.dailyMs, worker.totalMs).forEach((minutes, day) => {
        const time = timeFacts(week, worker, day, minutes, before);
        before += minutes;
        const date = plusDays(week.week, day);
        if (minutes > 0)
          entries.push({
            worker,
            date,
            kind: 'worked',
            minutes,
            wholeDay: false,
            agency: agencyOn(worker, date),
            dayOff: null,
            time,
          });
      });
    }
    // Two part-day requests of the same kind on one day become one line.
    const absence = new Map<
      string,
      {
        date: string;
        kind: PayrollKind;
        minutes: number;
        wholeDay: boolean;
        dayOff: NamedDay | null;
      }
    >();
    for (const day of worker.absences) {
      const { kind, dayOff } = absenceLine(week, worker, day);
      const key = `${day.date}|${kind}`;
      const whole = day.startsAt === '00:00' && day.endsAt === '24:00';
      const seen = absence.get(key);
      absence.set(key, {
        date: day.date,
        kind,
        minutes: (seen?.minutes ?? 0) + day.minutes,
        wholeDay: seen === undefined ? whole : seen.wholeDay && whole,
        dayOff,
      });
    }
    for (const entry of [...absence.values()].sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        PAYROLL_KINDS.indexOf(a.kind) - PAYROLL_KINDS.indexOf(b.kind),
    ))
      entries.push({ worker, ...entry, agency: agencyOn(worker, entry.date), time: null });
    for (const [date, minutes] of weatherDays(week, worker))
      entries.push({
        worker,
        date,
        kind: 'weather-stop',
        minutes,
        wholeDay: false,
        agency: agencyOn(worker, date),
        dayOff: null,
        time: null,
      });
  }
  return entries;
}

/** The days whose recorded supplements or travel no line of worked hours carries. */
function factsLeftOut(week: PayrollWeek, lines: readonly PayrollLine[]): FactsLeftOut[] {
  const worked = new Set(
    lines.filter((line) => line.kind === 'worked').map((line) => `${line.workerId} ${line.date}`),
  );
  // A week that waits for approval is named on its own; its facts follow with its hours.
  return exportable(week).flatMap((worker) =>
    [...new Set([...(worker.supplements ?? []), ...(worker.travel ?? [])].map((one) => one.date))]
      .sort()
      .filter(
        (date) =>
          !worked.has(`${worker.workerId} ${date}`) &&
          !(leftOut(week) && agencyOn(worker, date) !== null),
      )
      .map((date) => ({ workerName: worker.workerName, date })),
  );
}

/**
 * The payroll lines of a week under its mapping. A kind used this week without a code, or every
 * kind when no mapping is in force, keeps its lines with an empty code and is listed as missing,
 * so the file still adds up to the approved figures and the office sees once which codes to fill
 * in; a missing code never holds the file back (ADR 0023, amendment of 4 December 2026). Days a temporary work agency pays follow the
 * company's choice: left out and listed, marked and listed, or included as before.
 */
export function buildPayrollFile(week: PayrollWeek): PayrollFile {
  const lines: PayrollLine[] = [];
  const missing = new Map<PayrollKind, { minutes: number; workers: Set<string> }>();
  const paidByAgency = new Map<string, number>();
  for (const entry of minutesByDay(week)) {
    if (entry.agency !== null) {
      const id = entry.worker.workerId;
      paidByAgency.set(id, (paidByAgency.get(id) ?? 0) + entry.minutes);
      if (leftOut(week)) continue;
    }
    const code = week.mapping?.codes[entry.kind] ?? null;
    if (code === null) {
      const seen = missing.get(entry.kind) ?? { minutes: 0, workers: new Set<string>() };
      seen.minutes += entry.minutes;
      seen.workers.add(entry.worker.workerId);
      missing.set(entry.kind, seen);
    }
    lines.push({
      workerId: entry.worker.workerId,
      workerName: entry.worker.workerName,
      date: entry.date,
      kind: entry.kind,
      code: code ?? '',
      minutes: entry.minutes,
      wholeDay: entry.wholeDay,
      agency: week.agencyWorkers === 'mark' ? (entry.agency?.employerName ?? null) : null,
      dayOff: entry.dayOff,
      wage: wageCategoryOn(entry.worker.wageCategories ?? [], entry.date),
      time: entry.time,
      supplements:
        entry.kind === 'worked'
          ? (entry.worker.supplements ?? []).filter(({ date }) => date === entry.date)
          : [],
      travel:
        entry.kind === 'worked'
          ? (entry.worker.travel ?? []).filter(({ date }) => date === entry.date)
          : [],
    });
  }
  const marked = new Set(week.workers.filter((w) => w.pc124BlueCollar).map((w) => w.workerId));
  return {
    lines,
    factsLeftOut: factsLeftOut(week, lines),
    withoutWageCategory: [
      ...new Set(
        lines
          .filter((line) => line.wage === null && marked.has(line.workerId))
          .map((line) => line.workerName),
      ),
    ],
    restDaysKept: lines.flatMap((line) =>
      line.kind === 'holiday' && line.dayOff?.kind === 'rest-day'
        ? [{ workerName: line.workerName, date: line.date, name: line.dayOff.name }]
        : [],
    ),
    missing: PAYROLL_KINDS.flatMap((kind) => {
      const seen = missing.get(kind);
      return seen === undefined
        ? []
        : [{ kind, minutes: seen.minutes, workers: seen.workers.size }];
    }),
    // Under `leave-out`, a week only an agency pays has nothing for the file to wait for.
    heldBack: week.workers.filter(
      (worker) => worker.timesheet === 'not-approved' && !(leftOut(week) && agencyOnly(worker)),
    ),
    agency: week.workers.flatMap((worker) => {
      if (week.agencyWorkers === 'include') return [];
      const days = agencyDays(worker, week.week);
      if (days.length === 0) return [];
      const agencies = [
        ...new Set(worker.engagements.filter((e) => e.temporaryAgency).map((e) => e.employerName)),
      ];
      return [
        {
          worker,
          agencies,
          days,
          partly: !agencyOnly(worker),
          minutes:
            worker.timesheet === 'not-approved' ? null : (paidByAgency.get(worker.workerId) ?? 0),
        },
      ];
    }),
  };
}

/**
 * What the file must add up to, from the approved figures and not from the lines: each approved
 * week's total rounded to the minute (the T3 export's total) and each approved absence's minutes.
 * Under `leave-out`, days paid by a temporary work agency are not for the file, so their minutes
 * (as the file would have allocated them) are taken off the approved total: the file and the
 * agency's days together must still make the approved total, and any rounding difference shows
 * in the reconciliation as before. Under `mark` and `include` the whole approved week is expected.
 */
export function expectedTotals(week: PayrollWeek): PayrollTotal[] {
  const totals: PayrollTotal[] = [];
  const skip = (worker: PayrollWorker, date: string): boolean =>
    leftOut(week) && agencyOn(worker, date) !== null;
  for (const worker of exportable(week)) {
    let worked = Math.round((worker.totalMs ?? 0) / DAY_MS);
    if (leftOut(week) && worker.dailyMs !== null && worker.totalMs !== null)
      allocateMinutes(worker.dailyMs, worker.totalMs).forEach((minutes, day) => {
        if (skip(worker, plusDays(week.week, day))) worked -= minutes;
      });
    if (worked !== 0) totals.push({ workerId: worker.workerId, kind: 'worked', minutes: worked });
    // Approved leave by the kind its days are exported as: a holiday's public holidays and, for a
    // PC 124 blue-collar worker, its rest days move to their own kind with the same minutes.
    const leave = new Map<PayrollKind, number>();
    for (const day of worker.absences) {
      if (skip(worker, day.date)) continue;
      const { kind } = absenceLine(week, worker, day);
      leave.set(kind, (leave.get(kind) ?? 0) + day.minutes);
    }
    for (const [date, minutes] of weatherDays(week, worker))
      if (!skip(worker, date))
        leave.set('weather-stop', (leave.get('weather-stop') ?? 0) + minutes);
    for (const kind of PAYROLL_KINDS) {
      const minutes = leave.get(kind) ?? 0;
      if (minutes > 0) totals.push({ workerId: worker.workerId, kind, minutes });
    }
  }
  return totals;
}

export interface ReconciliationRow {
  readonly workerId: string;
  readonly kind: PayrollKind;
  readonly expected: number;
  readonly exported: number;
  /** Exported minus expected, in minutes. */
  readonly difference: number;
}

export interface Reconciliation {
  readonly rows: readonly ReconciliationRow[];
  readonly matches: boolean;
}

/** Compares the file's totals per worker and kind with the expected ones, to the minute. */
export function reconcile(
  lines: readonly Pick<PayrollLine, 'workerId' | 'kind' | 'minutes'>[],
  expected: readonly PayrollTotal[],
): Reconciliation {
  const key = (workerId: string, kind: PayrollKind): string => `${workerId}|${kind}`;
  interface Sum {
    workerId: string;
    kind: PayrollKind;
    expected: number;
    exported: number;
  }
  const rows = new Map<string, Sum>();
  const row = (workerId: string, kind: PayrollKind): Sum => {
    const found = rows.get(key(workerId, kind)) ?? { workerId, kind, expected: 0, exported: 0 };
    rows.set(key(workerId, kind), found);
    return found;
  };
  for (const total of expected) row(total.workerId, total.kind).expected += total.minutes;
  for (const line of lines) row(line.workerId, line.kind).exported += line.minutes;
  const result = [...rows.values()]
    .map((r) => ({ ...r, difference: r.exported - r.expected }))
    .sort(
      (a, b) =>
        a.workerId.localeCompare(b.workerId) ||
        PAYROLL_KINDS.indexOf(a.kind) - PAYROLL_KINDS.indexOf(b.kind),
    );
  return { rows: result, matches: result.every((r) => r.difference === 0) };
}

/** Minutes as hours and minutes, `7:05`: exact, with no decimal rounding. */
export function hoursAndMinutes(minutes: number): string {
  const sign = minutes < 0 ? '-' : '';
  const value = Math.abs(minutes);
  return `${sign}${String(Math.floor(value / 60))}:${String(value % 60).padStart(2, '0')}`;
}

const FORMULA_START = /^[=+\-@\t\r]/;

/** One CSV field, quoted, with spreadsheet formulas neutralised as in the T3 export (ADR 0008). */
function csvField(value: string | number): string {
  const text = String(value);
  const safe = typeof value === 'string' && FORMULA_START.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const PAYROLL_CSV_HEADER = [
  'week_start',
  'worker_id',
  'worker_name',
  'date',
  'kind',
  'code',
  'minutes',
  'hours',
  'whole_day',
  'mapping_version',
  'format_name',
  'day_off',
] as const;

/** After the earlier columns, so those keep their place (BC35, ADR 0077). */
export const PAYROLL_WAGE_HEADER = ['wage_category', 'crew_leader'] as const;

/** Facts about worked minutes, empty for every other kind (BC5, ADR 0023). */
export const PAYROLL_TIME_HEADER = [
  'minutes_over_8h_day',
  'minutes_over_9h_day',
  'minutes_over_40h_week',
  'day_type',
  'minutes_20h_22h',
  'minutes_22h_06h',
] as const;

/** The last columns: what the office recorded for a worked day (BC35, ADRs 0077 and 0118). */
export const PAYROLL_FACTS_HEADER = ['supplements', 'travel'] as const;

/** `trenches art. 2 10% 1:30`: the kind of work, its article and percentage, and the time. */
function supplementText(one: SupplementFact): string {
  const known = supplementOf(one.supplement);
  const article = known === null ? '' : ` ${supplementArticle(known)}`;
  return `${one.supplement}${article} ${String(supplementPercent(one))}% ${hoursAndMinutes(one.minutes)}`;
}

/**
 * The payroll file as CSV, with the mapping version on every line so it can be built again; with
 * no mapping in force the version and format columns are empty, like the codes. When the company chose to mark agency days, an `agency` column at the end names the agency
 * that pays the line's day, empty for every other line. The wage category and whether the worker
 * leads a crew follow, empty where the company recorded none for the day, then the facts about the
 * worked minutes, and last the day's recorded supplements and travel, each separated by `; `.
 */
export function payrollCsv(
  week: string,
  mapping: PayrollMapping | null,
  lines: readonly PayrollLine[],
  choice: AgencyPayrollChoice = 'leave-out',
): string {
  const marked = choice === 'mark';
  const header: readonly string[] = [
    ...PAYROLL_CSV_HEADER,
    ...(marked ? ['agency'] : []),
    ...PAYROLL_WAGE_HEADER,
    ...PAYROLL_TIME_HEADER,
    ...PAYROLL_FACTS_HEADER,
  ];
  const rows = [header.map(csvField).join(',')];
  for (const line of lines)
    rows.push(
      [
        week,
        line.workerId,
        line.workerName,
        line.date,
        line.kind,
        line.code,
        line.minutes,
        hoursAndMinutes(line.minutes),
        line.wholeDay ? 'yes' : 'no',
        mapping?.version ?? '',
        mapping?.formatName ?? '',
        line.dayOff === null ? '' : `${line.dayOff.kind}: ${line.dayOff.name}`,
        ...(marked ? [line.agency ?? ''] : []),
        line.wage?.category ?? '',
        line.wage === null ? '' : line.wage.crewLeader ? 'yes' : 'no',
        line.time?.over8 ?? '',
        line.time?.over9 ?? '',
        line.time?.over40 ?? '',
        line.time?.day.join(' ') ?? '',
        line.time?.night?.from20 ?? '',
        line.time?.night?.from22 ?? '',
        line.supplements.map(supplementText).join('; '),
        line.travel.map((one) => `${one.role} ${String(one.kilometres)} km`).join('; '),
      ]
        .map(csvField)
        .join(','),
    );
  return `${rows.join('\r\n')}\r\n`;
}

/**
 * A run of days the payroll file covers, first and last day included (`YYYY-MM-DD`): a whole
 * month, half a month, or a period the company sets.
 */
export interface PayPeriod {
  readonly from: string;
  readonly to: string;
}

/**
 * The longest gap between two payments to workers other than white-collar employees: at least
 * twice a month, at most sixteen days apart (Act of 12 April 1965, art. 9). It is a gap between
 * payments, not a period length: a longer period still builds, with a note (ADR 0023, amendment
 * of 5 December 2026). Flie records no payment dates and checks neither the gap nor the pay day.
 */
export const PAYMENT_GAP_DAYS = 16;

/** The number of days in a period, first and last day included. */
export function periodLength(period: PayPeriod): number {
  return Math.round((Date.parse(period.to) - Date.parse(period.from)) / 86_400_000) + 1;
}

/** The last day of a month (`YYYY-MM`). */
function lastOfMonth(month: string): string {
  const [year, number] = month.split('-').map(Number);
  return new Date(Date.UTC(year ?? 1970, number ?? 1, 0)).toISOString().slice(0, 10);
}

/** A whole month (`YYYY-MM`) as a period. */
export function monthPeriod(month: string): PayPeriod {
  return { from: `${month}-01`, to: lastOfMonth(month) };
}

/** The two halves of a month (`YYYY-MM`): the 1st to the 15th, and the 16th to the last day. */
export function halfMonthPeriods(month: string): readonly [PayPeriod, PayPeriod] {
  return [
    { from: `${month}-01`, to: `${month}-15` },
    { from: `${month}-16`, to: lastOfMonth(month) },
  ];
}

const isDate = (date: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) && shiftDays(date, 0) === date;

/**
 * A period the company sets, from its first to its last day, of any length. Null only when a date
 * is not a real date or the last day is before the first.
 */
export function customPeriod(from: string, to: string): PayPeriod | null {
  return isDate(from) && isDate(to) && from <= to ? { from, to } : null;
}

/** The Mondays of the weeks that overlap a period, in order. */
export function weeksOfPeriod(period: PayPeriod): string[] {
  const weeks: string[] = [];
  for (let monday = mondayOf(period.from); monday <= period.to; monday = shiftDays(monday, 7))
    weeks.push(monday);
  return weeks;
}

/** The Mondays of the weeks that overlap a month (`YYYY-MM`), in order. */
export function weeksOfMonth(month: string): string[] {
  return weeksOfPeriod(monthPeriod(month));
}

export interface PeriodFile {
  /** The CSV of the period's lines, or null when a week is not ready or nothing is approved. */
  readonly csv: string | null;
  /** Weeks whose totals differ from the approved figures; the period waits for them. */
  readonly notReady: readonly string[];
  /** Weeks with a kind without a code, or no mapping in force: in the file with empty codes. */
  readonly withoutCode: readonly string[];
  readonly lines: number;
  /** Rest days inside the period kept as holiday lines (see `RestDayKept`). */
  readonly restDaysKept: readonly RestDayKept[];
  /** Days inside the period whose supplements or travel are in no line. */
  readonly factsLeftOut: readonly FactsLeftOut[];
}

/** The month's file has the same shape as any period's. */
export type MonthFile = PeriodFile;

/**
 * The payroll file of a period, built from its weeks with the weekly builder: each week is
 * checked as on its own (totals that match to the minute; a missing code leaves its lines with an
 * empty code, ADR 0023 amendment of 4 December 2026), and only the days inside the period are
 * kept, so a week that crosses either edge contributes only its days within the period and each
 * of its lines keeps its week's mapping version. Worked minutes are allocated over the whole week
 * before it is cut, so the periods of a week add up to its approved total.
 */
export function periodPayrollFile(period: PayPeriod, weeks: readonly PayrollWeek[]): PeriodFile {
  const notReady: string[] = [];
  const withoutCode: string[] = [];
  const parts: string[] = [];
  const restDaysKept: RestDayKept[] = [];
  const left: FactsLeftOut[] = [];
  let header: string | null = null;
  let count = 0;
  for (const week of weeks) {
    const file = buildPayrollFile(week);
    if (!reconcile(file.lines, expectedTotals(week)).matches) {
      notReady.push(week.week);
      continue;
    }
    const lines = file.lines.filter((line) => line.date >= period.from && line.date <= period.to);
    left.push(...file.factsLeftOut.filter(({ date }) => date >= period.from && date <= period.to));
    if (lines.length === 0) continue;
    restDaysKept.push(
      ...file.restDaysKept.filter((day) => day.date >= period.from && day.date <= period.to),
    );
    if (week.mapping === null || lines.some((line) => line.code === ''))
      withoutCode.push(week.week);
    count += lines.length;
    const [head, ...rows] = payrollCsv(week.week, week.mapping, lines, week.agencyWorkers)
      .trimEnd()
      .split('\r\n');
    header ??= head ?? null;
    parts.push(...rows);
  }
  const csv =
    notReady.length > 0 || header === null ? null : `${[header, ...parts].join('\r\n')}\r\n`;
  return { csv, notReady, withoutCode, lines: count, restDaysKept, factsLeftOut: left };
}

/** The payroll file of a whole month (`YYYY-MM`): the period from its first to its last day. */
export function monthPayrollFile(month: string, weeks: readonly PayrollWeek[]): MonthFile {
  return periodPayrollFile(monthPeriod(month), weeks);
}
