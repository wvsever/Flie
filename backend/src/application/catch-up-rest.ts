/**
 * What a worker's own catch-up rest for Sunday and public-holiday work is worked out from (BC22,
 * ADR 0044 amendment of 24 December 2026): their daily totals, their rest days and the public
 * holidays. The browser applies the rules, as it does for the office. A company choice, off by
 * default; nobody reads another worker's.
 */
import type { LocalDate } from '../domain/dates';
import { addDays, weekStart } from '../domain/timesheets';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import type { PlanningStore } from './planning-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';
import { weeklyTotals, type TimesheetDeps } from './timesheets';

/** This week and the six before: the longest period to give the rest in, as in the ledger. */
const WEEKS = 7;
/** Rest may be planned up to six weeks ahead. */
const AHEAD = 42;
/** A replacement day outside the weeks read still shows that a holiday in them is replaced. */
const HOLIDAY_MARGIN = 62;

/** Half a day of catch-up rest lies before or after 13:00 (Labour Act, art. 16). */
const HALF_DAY_AT = '13:00';

export interface MyCatchUpRest {
  readonly enabled: boolean;
  readonly today: LocalDate;
  readonly weeks: readonly { readonly monday: LocalDate; readonly dailyMs: readonly number[] }[];
  readonly restDays: readonly string[];
  /** Those of the rest days that lie wholly before or after 13:00: half a day. */
  readonly halfRestDays: readonly string[];
  readonly holidays: readonly {
    readonly name: string;
    readonly startsOn: string;
    readonly endsOn: string;
    /** The dates its origin names; the origin itself stays with the office. */
    readonly replaces: readonly string[];
  }[];
}

export async function myCatchUpRest(
  deps: TimesheetDeps &
    SiteDeps &
    Pick<CompanyChoicesDeps, 'choices'> & {
      readonly planning: Pick<PlanningStore, 'plannedFor' | 'calendarBetween'>;
    },
  actor: Actor | null,
): Promise<Result<MyCatchUpRest>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const [choices, worker, date] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.findWorkerByUser(actor.userId),
    today(deps),
  ]);
  if (!choices.workerCatchUp || worker === null)
    return ok({
      enabled: false,
      today: date,
      weeks: [],
      restDays: [],
      halfRestDays: [],
      holidays: [],
    });
  const monday = weekStart(date);
  const first = addDays(monday, -7 * (WEEKS - 1));
  const [weeks, { absences }, calendar] = await Promise.all([
    weeklyTotals(deps, worker.id, first, WEEKS),
    deps.planning.plannedFor([worker.id], first, addDays(date, AHEAD)),
    deps.planning.calendarBetween(
      addDays(first, -HOLIDAY_MARGIN),
      addDays(monday, 6 + HOLIDAY_MARGIN),
    ),
  ]);
  // Construction catch-up rest is another kind, and is not counted for this work (ADR 0024).
  const rest = absences.filter(
    (absence) =>
      absence.catchUpRest ||
      (absence.category === 'compensatory-rest' && absence.constructionCatchUp !== true),
  );
  const restDays = [...new Set(rest.map((absence) => absence.date))];
  const covers = (date: string, part: (absence: (typeof rest)[number]) => boolean): boolean =>
    rest.some((absence) => absence.date === date && part(absence));
  return ok({
    enabled: true,
    today: date,
    weeks,
    restDays,
    halfRestDays: restDays.filter(
      (day) =>
        !covers(day, (absence) => absence.startsAt < HALF_DAY_AT) ||
        !covers(day, (absence) => absence.endsAt > HALF_DAY_AT),
    ),
    holidays: calendar
      .filter(({ kind }) => kind === 'public-holiday')
      .map(({ name, startsOn, endsOn, origin }) => ({
        name,
        startsOn,
        endsOn,
        replaces: origin?.match(/\d{4}-\d{2}-\d{2}/g) ?? [],
      })),
  });
}
