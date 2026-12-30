/**
 * What a statement of hours for one worker and one pay period is worked out from (BC125, ADR 0244):
 * the approved hours per day since the recovery year began, the weeks that still wait, the days off
 * and the normal week. The browser works out the balance. A company choice, off by default.
 * Administrators read any own worker's; a worker reads only their own. Nothing is stored.
 */
import {
  isLocalDate,
  localDateIn,
  overlaps,
  startOfLocalDay,
  type LocalDate,
} from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays, weekStart } from '../domain/timesheets';
import type { WorkRulesHours } from '../domain/work-rules-hours';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import type { PlanningStore } from './planning-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';
import type { WorkRulesHoursStore } from './work-rules-hours';
import type { ArrangementStore } from './working-time-arrangements';

/** The longest pay period one statement covers: a month, with room for four or five weeks. */
export const MAX_STATEMENT_DAYS = 35;

/**
 * Why a day is not an ordinary working day. `rest` is catch-up rest, which is no working time;
 * `other` is a day the office planned without a kind; `weather-stopped` a day the work was stopped.
 */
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

export interface StatementOff {
  readonly date: LocalDate;
  readonly kind: StatementDayOff;
  /** Null for a whole day. */
  readonly startsAt: string | null;
  readonly endsAt: string | null;
}

/** Time with the company itself; an agency answers for the days it placed the worker. */
export interface StatementEmployment {
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  /** Recorded as part-time (ADR 0124): Flie doesn't know the normal days then. */
  readonly partTime: boolean;
}

export interface StatementFacts {
  readonly employments: readonly StatementEmployment[];
  readonly approved: readonly { readonly monday: LocalDate; readonly dailyMs: readonly number[] }[];
  /** Whole days not worked because of the weather, and days the work was stopped. */
  readonly weather: readonly { readonly date: LocalDate; readonly wholeDay: boolean }[];
}

export interface HoursStatementStore {
  facts(workerId: string, from: LocalDate, to: LocalDate): Promise<StatementFacts>;
  /** When recorded work began in [fromIso, toIso), after corrections. */
  starts(workerId: string, fromIso: string, toIso: string): Promise<string[]>;
}

export interface HoursStatement extends StatementFacts {
  readonly workerId: string;
  readonly workerName: string;
  readonly today: LocalDate;
  readonly from: LocalDate;
  readonly to: LocalDate;
  /** The first day of the recovery year the period lies in (ADR 0168). */
  readonly yearFrom: LocalDate;
  /** Weeks with recorded time that nobody approved yet, by their Monday. */
  readonly waiting: readonly LocalDate[];
  readonly off: readonly StatementOff[];
  readonly normalWeeks: readonly {
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
    readonly weeklyMinutes: number;
  }[];
  readonly workRules: readonly Pick<WorkRulesHours, 'startsOn' | 'hours'>[];
}

export interface HoursStatementAnswer {
  readonly enabled: boolean;
  /** Null while the choice is off, without a worker record, or when no period was asked. */
  readonly statement: HoursStatement | null;
}

export interface HoursStatementDeps extends SiteDeps {
  readonly companyTimeZone: () => Promise<string>;
  readonly statements: HoursStatementStore;
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  readonly planning: Pick<PlanningStore, 'plannedFor' | 'calendarBetween'>;
  readonly arrangements: Pick<ArrangementStore, 'list'>;
  readonly workRules: Pick<WorkRulesHoursStore, 'list'>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

interface Period {
  readonly from: LocalDate;
  readonly to: LocalDate;
}
export interface PeriodQuery {
  readonly from: string | null;
  readonly to: string | null;
}

/** The first day of the recovery year that holds a date: 1 April, or 1 July for some installers. */
export function recoveryYearStart(date: LocalDate, july: boolean): LocalDate {
  const start = july ? '-07-01' : '-04-01';
  return `${String(Number(date.slice(0, 4)) - (date.slice(4) < start ? 1 : 0))}${start}`;
}

function readPeriod({ from, to }: PeriodQuery, july: boolean): Result<Period> {
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  if (to >= addDays(from, MAX_STATEMENT_DAYS))
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  // The balance starts again with the year, so a period in two years would have two.
  if (recoveryYearStart(from, july) !== recoveryYearStart(to, july))
    return fail({ kind: 'invalid', field: 'to', reason: 'other-year' });
  return ok({ from, to });
}

/** Mondays of the weeks that hold recorded time and are not approved. */
async function waitingWeeks(
  deps: HoursStatementDeps,
  workerId: string,
  { from, to }: Period,
  approved: ReadonlySet<LocalDate>,
): Promise<LocalDate[]> {
  const timeZone = await deps.companyTimeZone();
  const starts = await deps.statements.starts(
    workerId,
    startOfLocalDay(weekStart(from), timeZone),
    startOfLocalDay(addDays(weekStart(to), 7), timeZone),
  );
  const weeks = new Set(starts.map((at) => weekStart(localDateIn(new Date(at), timeZone))));
  return [...weeks].filter((monday) => !approved.has(monday)).sort();
}

async function statementOf(
  deps: HoursStatementDeps,
  worker: { readonly id: string; readonly displayName: string },
  period: Period,
  july: boolean,
): Promise<HoursStatement> {
  const yearFrom = recoveryYearStart(period.from, july);
  const range = { from: yearFrom, to: period.to };
  const [facts, { absences }, calendar, arrangements, workRules, date] = await Promise.all([
    deps.statements.facts(worker.id, yearFrom, period.to),
    deps.planning.plannedFor([worker.id], yearFrom, period.to),
    deps.planning.calendarBetween(yearFrom, period.to),
    deps.arrangements.list(),
    deps.workRules.list(),
    today(deps),
  ]);
  const waiting = await waitingWeeks(
    deps,
    worker.id,
    range,
    new Set(facts.approved.map(({ monday }) => monday)),
  );
  const off: StatementOff[] = [
    ...calendar.flatMap(({ kind, startsOn, endsOn }) => {
      const days: StatementOff[] = [];
      const last = endsOn < period.to ? endsOn : period.to;
      for (let day = startsOn > yearFrom ? startsOn : yearFrom; day <= last; day = addDays(day, 1))
        days.push({ date: day, kind, startsAt: null, endsAt: null });
      return days;
    }),
    // The reason somebody typed stays with the office.
    ...absences.map(({ date: day, startsAt, endsAt, ...absence }): StatementOff => ({
      date: day,
      kind:
        absence.catchUpRest || absence.category === 'compensatory-rest'
          ? 'rest'
          : absence.kind === 'economic-unemployment'
            ? 'economic'
            : absence.category === null
              ? 'other'
              : 'leave',
      startsAt,
      endsAt,
    })),
    ...facts.weather.map(({ date: day, wholeDay }): StatementOff => ({
      date: day,
      kind: wholeDay ? 'weather' : 'weather-stopped',
      startsAt: null,
      endsAt: null,
    })),
  ];
  const inYear = { startsOn: yearFrom, endsOn: period.to };
  return {
    workerId: worker.id,
    workerName: worker.displayName,
    today: date,
    ...period,
    yearFrom,
    ...facts,
    waiting,
    off: off.sort((a, b) => a.date.localeCompare(b.date) || a.kind.localeCompare(b.kind)),
    normalWeeks: arrangements.flatMap((one) =>
      one.kind === 'normal-week' && one.weeklyMinutes !== null && overlaps(one, inYear)
        ? [{ startsOn: one.startsOn, endsOn: one.endsOn, weeklyMinutes: one.weeklyMinutes }]
        : [],
    ),
    workRules: workRules.map(({ startsOn, hours }) => ({ startsOn, hours })),
  };
}

/** One worker's statement, for the office. */
export async function readHoursStatement(
  deps: HoursStatementDeps,
  actor: Actor | null,
  query: PeriodQuery & { readonly workerId: string | null },
): Promise<Result<HoursStatementAnswer>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  const { workerId } = query;
  if (workerId === null || !UUID.test(workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  const choices = await currentChoices(deps.choices);
  if (!choices.hoursStatement) return ok({ enabled: false, statement: null });
  const period = readPeriod(query, choices.recoveryYearJuly);
  if (!period.ok) return period;
  const worker = await deps.store.getWorker(workerId);
  if (worker === null) return fail({ kind: 'not-found' });
  return ok({
    enabled: true,
    statement: await statementOf(deps, worker, period.value, choices.recoveryYearJuly),
  });
}

/** The signed-in worker's own; without a period, only whether there is one to read. */
export async function myHoursStatement(
  deps: HoursStatementDeps,
  actor: Actor | null,
  query: PeriodQuery,
): Promise<Result<HoursStatementAnswer>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const [choices, worker] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.findWorkerByUser(actor.userId),
  ]);
  if (!choices.hoursStatement || worker === null) return ok({ enabled: false, statement: null });
  if (query.from === null && query.to === null) return ok({ enabled: true, statement: null });
  const period = readPeriod(query, choices.recoveryYearJuly);
  if (!period.ok) return period;
  return ok({
    enabled: true,
    statement: await statementOf(deps, worker, period.value, choices.recoveryYearJuly),
  });
}
