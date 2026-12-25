import type { Api } from '../api/api';
import type { TimesheetRow } from '../api/models';
import type { I18n } from '../i18n/i18n.service';
import type { AbsenceCategory } from '../shared/absences';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { replacedHolidayDates } from '../shared/replacement-days';
import { mondayOf, shiftDays } from '../shared/today';
import {
  catchUpLedger,
  type RestDay,
  type RestOwed,
  type WeekTotals,
} from '../shared/working-time';

export interface PlanAbsence {
  readonly workerId: string;
  readonly date: string;
  readonly category: AbsenceCategory | null;
  readonly catchUpRest?: boolean;
  /** Approved as construction catch-up rest (ADR 0024): not counted for Sunday or holiday work. */
  readonly constructionCatchUp?: boolean;
  readonly workerName: string;
}

/** Weeks of recorded time read: this one and the six before, the longest window (six weeks). */
export const WEEKS_BACK = 6;
/** The plan endpoint takes at most 63 days in one request. */
const PLAN_SPAN = 62;

/** What the ledger reads: rest owed, and construction catch-up rest named apart from it. */
export interface CatchUp {
  readonly lines: RestOwed[];
  readonly construction: PlanAbsence[];
}

/** The planned and approved absences from `first` to `last`, read in spans the endpoint takes. */
export async function readAbsences(api: Api, first: string, last: string): Promise<PlanAbsence[]> {
  const spans: [string, string][] = [];
  for (let from = first; from <= last; from = shiftDays(from, PLAN_SPAN + 1)) {
    const to = shiftDays(from, PLAN_SPAN);
    spans.push([from, to < last ? to : last]);
  }
  const plans = await Promise.all(
    spans.map(([from, to]) => api.get<{ absences: PlanAbsence[] }>(`/plan?from=${from}&to=${to}`)),
  );
  return plans.flatMap((plan) => plan.absences);
}

/** Catch-up rest, other than the construction catch-up rest that is named apart (ADR 0024). */
export const isCatchUpRest = (absence: PlanAbsence): boolean =>
  absence.catchUpRest === true ||
  (absence.category === 'compensatory-rest' && absence.constructionCatchUp !== true);

/** The catch-up rest owed in the weeks given, the first one first. */
export function ledgerOf(
  weeks: readonly WeekTotals[],
  restDays: readonly RestDay[],
  entries: readonly CalendarEntry[],
  today: string,
  i18n: I18n,
): RestOwed[] {
  const years = new Set([weeks[0]?.monday ?? today, today].map((day) => Number(day.slice(0, 4))));
  const holidays = new Map<string, string>();
  for (const year of years)
    for (const { holiday, date } of belgianPublicHolidays(year))
      holidays.set(date, i18n.t(`calendar.holiday.${holiday}`));
  for (const entry of entries) {
    if (entry.kind !== 'public-holiday') continue;
    for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1))
      holidays.set(day, entry.name);
  }
  const replacedHolidays = replacedHolidayDates(years, entries);
  return catchUpLedger({ weeks, holidays, replacedHolidays, restDays, today });
}

/**
 * Reads the recorded time of the last six weeks, the plan and the calendar, and works out the
 * catch-up rest owed for Sunday and public-holiday work (BC22). For administrators.
 */
export async function readCatchUp(api: Api, i18n: I18n, today: string): Promise<CatchUp> {
  const thisMonday = mondayOf(today);
  const first = shiftDays(thisMonday, -7 * WEEKS_BACK);
  // Rest days from the first week read to six weeks after today, the latest a due day can be.
  const last = shiftDays(today, 42);
  const [weeks, absences, calendar] = await Promise.all([
    Promise.all(
      Array.from({ length: WEEKS_BACK + 1 }, (_, i) => shiftDays(first, 7 * i)).map(
        async (monday): Promise<WeekTotals> => ({
          monday,
          rows: (await api.get<{ timesheets: TimesheetRow[] }>(`/timesheets?week=${monday}`))
            .timesheets,
        }),
      ),
    ),
    readAbsences(api, first, last),
    // About two months either side, so a replacement day outside the weeks read still shows
    // that a holiday in them is replaced.
    api.get<{ entries: CalendarEntry[] }>(
      `/calendar?from=${shiftDays(first, -62)}&to=${shiftDays(thisMonday, 6 + 62)}`,
    ),
  ]);
  const construction = absences.filter((a) => a.constructionCatchUp === true);
  const restDays: RestDay[] = absences
    .filter(isCatchUpRest)
    .map((a) => ({ workerId: a.workerId, date: a.date }));
  // A rest day split in parts is one day.
  const unique = [...new Map(restDays.map((r) => [`${r.workerId} ${r.date}`, r])).values()];
  return {
    lines: ledgerOf(weeks, unique, calendar.entries, today, i18n),
    construction: [
      ...new Map(construction.map((a) => [`${a.workerId} ${a.date}`, a])).values(),
    ].sort((a, b) => a.date.localeCompare(b.date) || a.workerName.localeCompare(b.workerName)),
  };
}
