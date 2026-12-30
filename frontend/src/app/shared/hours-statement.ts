/**
 * A statement of hours for one worker and one pay period (BC125, ADR 0244), worked out in the
 * browser from the approved hours: hours per day, the normal hours, and the balance at the start
 * and the end, counted since the recovery year began. No balance is given while something it
 * depends on is missing. Nothing here is pay, and nothing is stored.
 */
import { hoursOn, isoWeekday, type WorkRulesHours } from './work-rules';
import { NORMAL_WEEK_MS } from './working-time';
import { mondayOf, shiftDays } from './today';

const MINUTE = 60_000;

export type StatementDayOff =
  | 'public-holiday'
  | 'rest-day'
  | 'building-holiday'
  | 'rest'
  | 'economic'
  | 'leave'
  | 'other'
  | 'weather'
  | 'weather-stopped';

/** `GET /payroll/hours-statement` and `GET /me/hours-statement`. */
export interface HoursStatement {
  readonly workerId: string;
  readonly workerName: string;
  readonly today: string;
  readonly from: string;
  readonly to: string;
  readonly yearFrom: string;
  readonly employments: readonly {
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly partTime: boolean;
  }[];
  readonly approved: readonly { readonly monday: string; readonly dailyMs: readonly number[] }[];
  readonly waiting: readonly string[];
  readonly off: readonly {
    readonly date: string;
    readonly kind: StatementDayOff;
    readonly startsAt: string | null;
    readonly endsAt: string | null;
  }[];
  readonly normalWeeks: readonly {
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly weeklyMinutes: number;
  }[];
  readonly workRules: readonly Pick<WorkRulesHours, 'startsOn' | 'hours'>[];
}
export interface HoursStatementAnswer {
  readonly enabled: boolean;
  readonly statement: HoursStatement | null;
}

export interface StatementDay {
  readonly date: string;
  /** Null while the week waits for approval, or the day has yet to come. */
  readonly workedMs: number | null;
  readonly normalMs: number;
  /** Hours of a day off that count as if worked, so that the balance does not drop. */
  readonly creditMs: number;
  readonly off: readonly StatementDayOff[];
  /** Catch-up rest given that day, which the balance takes as not worked. */
  readonly restMs: number;
  /** A normal working day without hours and without a reason: it counts as none worked. */
  readonly check: boolean;
}

export type NoBalance = 'no-employment' | 'part-time' | 'not-over' | 'waiting' | 'no-time';

export interface Balance {
  readonly beforeMs: number;
  readonly afterMs: number;
  /** The most above normal at the end of a week in the period; null when never above. */
  /** Catch-up rest in the whole count: by law some of it counts as worked. */
  readonly restMs: number;
  readonly highest: { readonly date: string; readonly ms: number } | null;
}

export interface StatementResult {
  /** The days of the period with the company itself. */
  readonly days: readonly StatementDay[];
  readonly workedMs: number;
  readonly normalMs: number;
  readonly creditMs: number;
  /** Catch-up rest given in the period. */
  readonly restMs: number;
  /** The first day the balance counts. */
  readonly countedFrom: string | null;
  readonly balance: Balance | null;
  readonly why: NoBalance | null;
  /** Weeks that wait for approval, by their Monday. */
  readonly waiting: readonly string[];
  /** Counted days before the period without hours and without a reason. */
  readonly checkBefore: readonly string[];
}

/**
 * A stopped day has its own hours. Catch-up rest for a public holiday (Act of 4 January 1974, art.
 * 11) and for some overtime (Labour Act, art. 26bis) counts as working time and other rest does not;
 * Flie does not know which it was, so it credits none and the paper says so.
 */
const NO_CREDIT: ReadonlySet<StatementDayOff> = new Set(['rest', 'weather-stopped']);

/** What a full-time worker normally works on a day, by the normal week in force. */
export function normalMs(
  statement: Pick<HoursStatement, 'normalWeeks' | 'workRules'>,
  date: string,
): number {
  const hours = hoursOn(statement.workRules as readonly WorkRulesHours[], date);
  const recorded = statement.normalWeeks
    .filter((week) => week.startsOn <= date && (week.endsOn === null || date <= week.endsOn))
    .sort((a, b) => b.startsOn.localeCompare(a.startsOn))[0];
  const minutes = recorded?.weeklyMinutes ?? hours?.normalWeeklyMinutes ?? null;
  const weekMs = minutes === null ? NORMAL_WEEK_MS : minutes * MINUTE;
  const usual = [1, 2, 3, 4, 5];
  // Work rules may allow a Saturday that nobody normally works: at most Monday to Friday counts.
  const ruled = hours === null ? usual : usual.filter((day) => hours.days.includes(day));
  const days = ruled.length === 0 ? usual : ruled;
  return days.includes(isoWeekday(date)) ? Math.round(weekMs / days.length) : 0;
}

const clockMs = (time: string): number =>
  (Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))) * MINUTE;

export function hoursStatement(statement: HoursStatement): StatementResult {
  const worked = new Map<string, number>();
  for (const { monday, dailyMs } of statement.approved)
    dailyMs.forEach((ms, index) => worked.set(shiftDays(monday, index), ms));
  const waiting = new Set(statement.waiting);
  const off = new Map<string, HoursStatement['off'][number][]>();
  for (const one of statement.off) off.set(one.date, [...(off.get(one.date) ?? []), one]);
  const employed = (date: string): boolean =>
    statement.employments.some(
      ({ startsOn, endsOn }) => startsOn <= date && (endsOn === null || date <= endsOn),
    );

  const dayOf = (date: string): StatementDay => {
    const waits = waiting.has(mondayOf(date));
    const ms = worked.get(date) ?? 0;
    const normal = normalMs(statement, date);
    const reasons = off.get(date) ?? [];
    const lasting = (wanted: (kind: StatementDayOff) => boolean): number =>
      reasons
        .filter(({ kind }) => wanted(kind))
        .reduce(
          (sum, { startsAt, endsAt }) =>
            sum +
            (startsAt === null || endsAt === null ? normal : clockMs(endsAt) - clockMs(startsAt)),
          0,
        );
    // At most what the normal day leaves.
    const fitting = (length: number): number => Math.max(0, Math.min(length, normal - ms));
    return {
      date,
      workedMs: waits || date > statement.today ? null : ms,
      normalMs: normal,
      creditMs: waits ? 0 : fitting(lasting((kind) => !NO_CREDIT.has(kind))),
      restMs: waits ? 0 : fitting(lasting((kind) => kind === 'rest')),
      off: [...new Set(reasons.map(({ kind }) => kind))],
      check: !waits && date <= statement.today && normal > 0 && ms === 0 && reasons.length === 0,
    };
  };

  const all: StatementDay[] = [];
  for (let date = statement.yearFrom; date <= statement.to; date = shiftDays(date, 1))
    if (employed(date)) all.push(dayOf(date));
  const days = all.filter(({ date }) => date >= statement.from);
  const first = all.find(
    ({ date, workedMs }) => (workedMs ?? 0) > 0 || waiting.has(mondayOf(date)),
  );
  const countedFrom = first?.date ?? null;
  const counted = countedFrom === null ? [] : all.filter(({ date }) => date >= countedFrom);
  const open = statement.waiting.filter((monday) =>
    counted.some(({ date }) => mondayOf(date) === monday),
  );
  const partTime = statement.employments.some(
    (one) =>
      one.partTime &&
      one.startsOn <= statement.to &&
      (one.endsOn === null || one.endsOn >= (countedFrom ?? statement.from)),
  );
  const why: NoBalance | null =
    days.length === 0
      ? 'no-employment'
      : partTime
        ? 'part-time'
        : statement.to >= statement.today
          ? 'not-over'
          : open.length > 0
            ? 'waiting'
            : countedFrom === null
              ? 'no-time'
              : null;
  const sum = (
    list: readonly StatementDay[],
    key: 'workedMs' | 'normalMs' | 'creditMs' | 'restMs',
  ): number => list.reduce((total, day) => total + (day[key] ?? 0), 0);
  // Days before the first recorded one do not count, in the totals either.
  const shown = countedFrom === null ? days : days.filter(({ date }) => date >= countedFrom);
  return {
    days,
    workedMs: sum(shown, 'workedMs'),
    normalMs: sum(shown, 'normalMs'),
    creditMs: sum(shown, 'creditMs'),
    restMs: sum(days, 'restMs'),
    countedFrom,
    balance: why === null ? balanceOf(counted, statement.from) : null,
    why,
    waiting: open,
    checkBefore: counted
      .filter(({ date, check }) => check && date < statement.from)
      .map(({ date }) => date),
  };
}

function balanceOf(counted: readonly StatementDay[], from: string): Balance {
  let running = 0;
  let beforeMs = 0;
  let highest: Balance['highest'] = null;
  counted.forEach((day, index) => {
    running += (day.workedMs ?? 0) + day.creditMs - day.normalMs;
    if (day.date < from) {
      beforeMs = running;
      return;
    }
    // In the middle of a week a longer day says little: the law's average is per week.
    const next = counted[index + 1];
    const weekEnds = next === undefined || mondayOf(next.date) !== mondayOf(day.date);
    if (weekEnds && running > 0 && (highest === null || running > highest.ms))
      highest = { date: day.date, ms: running };
  });
  const restMs = counted.reduce((sum, day) => sum + day.restMs, 0);
  return { beforeMs, afterMs: running, restMs, highest };
}

/** The calendar month before the one a day lies in. */
export function lastMonth(today: string): { readonly from: string; readonly to: string } {
  const to = shiftDays(`${today.slice(0, 7)}-01`, -1);
  return { from: `${to.slice(0, 7)}-01`, to };
}
