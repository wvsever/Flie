import { shiftDays } from '../shared/today';
import {
  WORKING_WEEK_DAYS,
  WORK_WEEK,
  daysBetween,
  fullLimit,
  monthlyMessages,
  partialLimit,
  weekday,
  type DaysOff,
  type MonthlyMessage,
  type PartialClass,
} from './economic-unemployment-rules';

/**
 * Per-worker counts of economic unemployment from the days planned in Flie (BC42 Part B, ADR 0064
 * amendment of 16 December 2026). Pure functions of the dates; the page labels every figure as
 * "days planned in Flie", because Constructiv counts the days it paid an allowance for.
 * Advice only: nothing here refuses a day.
 */

/** The allowances agreement 199120/CO/124, arts. 12 and 15: the service-year thresholds, in a six-day week. */
export const SERVICE_YEAR_FREE_DAYS = 24;
export const SERVICE_YEAR_FROM_36 = 36;
export const SERVICE_YEAR_FROM_45 = 45;
export const SERVICE_YEAR_MAX = 60;

export type ServiceYearBand = 'within' | 'above-24' | 'from-36' | 'from-45' | 'above-60';

export interface ServiceYearCount {
  /** The first day of the service year, 1 October. */
  readonly from: string;
  /** The last day of the service year, 30 September. */
  readonly to: string;
  readonly days: number;
  readonly band: ServiceYearBand;
}

/** The service year (1 October to 30 September) that holds `date`. */
export function serviceYearOf(date: string): { from: string; to: string } {
  const year = Number(date.slice(0, 4));
  const start = date.slice(5) >= '10-01' ? year : year - 1;
  return { from: `${start}-10-01`, to: `${start + 1}-09-30` };
}

/**
 * The band of a number of planned days. The plan holds five working days a week and the agreement
 * counts in a six-day week, so the days count six fifths (as art. 14 converts them), unrounded:
 * the agreement gives no rounding.
 */
export function serviceYearBand(planned: number): ServiceYearBand {
  const days = (planned * 6) / 5;
  if (days > SERVICE_YEAR_MAX) return 'above-60';
  if (days >= SERVICE_YEAR_FROM_45) return 'from-45';
  if (days >= SERVICE_YEAR_FROM_36) return 'from-36';
  if (days > SERVICE_YEAR_FREE_DAYS) return 'above-24';
  return 'within';
}

/** The economic days planned in Flie per service year, oldest first. */
export function serviceYearCounts(dates: readonly string[]): ServiceYearCount[] {
  const counts = new Map<string, { from: string; to: string; days: number }>();
  for (const date of new Set(dates)) {
    const year = serviceYearOf(date);
    const entry = counts.get(year.from) ?? { ...year, days: 0 };
    counts.set(year.from, { ...entry, days: entry.days + 1 });
  }
  return [...counts.values()]
    .sort((a, b) => a.from.localeCompare(b.from))
    .map((entry) => ({ ...entry, band: serviceYearBand(entry.days) }));
}

export interface EconomicPeriod {
  readonly first: string;
  readonly last: string;
  readonly dates: readonly string[];
  /** Every usual working day (Monday to Friday, not a day off) from first to last is economic. */
  readonly kind: 'full' | PartialClass;
  /** The Monday-to-Sunday weeks the period touches, one after the other. */
  readonly weeks: number;
  /** Calendar days from the first to the last day, both included. */
  readonly days: number;
  /** The last day the period may run under its limit; null when the decree sets none. */
  readonly lastAllowed: string | null;
  /** The first day above the limit (the 29th day, three months or four weeks); null when not. */
  readonly overFrom: string | null;
  /** Light partial work: E21's twelve months, when the period runs past them. */
  readonly rvaOverFrom: string | null;
  /** When the period reaches its limit: the first day a new period may start. */
  readonly nextPeriodFrom: string | null;
}

/** The Monday of the week that holds `date`. */
function mondayOf(date: string): string {
  return shiftDays(date, -((weekday(date) + 6) % 7));
}

/**
 * The worker's economic days cut into periods: a new period starts only after a full working week
 * of seven calendar days without an economic day (art. 3 and art. 4 of the royal decree of 30 July
 * 2010, E21). Days closer together belong to one period, so a period that runs on without that week
 * shows as above its limit rather than as a new period. Which absences count as worked inside that
 * week (royal decree of 3 May 1999) is not worked out.
 */
export function economicPeriods(dates: readonly string[], daysOff: DaysOff): EconomicPeriod[] {
  const sorted = [...new Set(dates)].sort();
  const groups: string[][] = [];
  for (const date of sorted) {
    const current = groups.at(-1);
    const previous = current?.at(-1);
    if (current && previous && daysBetween(previous, date) - 2 < WORKING_WEEK_DAYS)
      current.push(date);
    else groups.push([date]);
  }
  return groups.map((group) => period(group, daysOff));
}

function period(dates: readonly string[], daysOff: DaysOff): EconomicPeriod {
  const first = dates[0] ?? '';
  const last = dates.at(-1) ?? first;
  const set = new Set(dates);
  let full = true;
  for (let day = first; day <= last && full; day = shiftDays(day, 1))
    if (WORK_WEEK.includes(weekday(day)) && !daysOff.has(day) && !set.has(day)) full = false;
  const weeks = Math.round(daysBetween(mondayOf(first), mondayOf(last)) / 7) + 1;
  const days = daysBetween(first, last);
  if (full) {
    const limit = fullLimit(first, last);
    return {
      first,
      last,
      dates,
      kind: 'full',
      weeks,
      days,
      lastAllowed: shiftDays(first, 27),
      overFrom: limit.overFrom,
      rvaOverFrom: null,
      nextPeriodFrom: limit.nextPeriodFrom,
    };
  }
  const limit = partialLimit(first, last, { kind: 'dates', dates });
  return {
    first,
    last,
    dates,
    kind: limit.kind,
    weeks,
    days,
    lastAllowed: limit.lastAllowed,
    overFrom: limit.overFrom,
    rvaOverFrom: limit.rvaOverFrom,
    nextPeriodFrom: limit.nextPeriodFrom,
  };
}

/** One line of the RVA monthly-message checklist: what Flie holds for the item, or nothing. */
export interface ChecklistAddress {
  readonly site: string;
  readonly address: string;
}

export interface MonthlyChecklist extends MonthlyMessage {
  /** The full addresses of the sites the worker is assigned to on the first day; empty if none. */
  readonly addresses: readonly ChecklistAddress[];
  /** The RVA unique communication number typed for a notice covering the first day, or null. */
  readonly rvaNumber: string | null;
}

export interface ChecklistAssignment {
  readonly worksiteId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
}

export interface ChecklistSite {
  readonly id: string;
  readonly label: string;
  readonly address: string;
}

export interface ChecklistNotice {
  readonly firstDay: string;
  readonly lastDay: string;
  readonly workerIds: readonly string[];
  readonly rvaNumber: string | null;
}

/**
 * The monthly first-day messages (art. 1ter) for one worker, with the site addresses that apply on
 * each first day and the RVA number the office typed for a notice that covers it.
 */
export function monthlyChecklist(
  workerId: string,
  dates: readonly string[],
  messageDaysOff: DaysOff,
  assignments: readonly ChecklistAssignment[],
  sites: readonly ChecklistSite[],
  notices: readonly ChecklistNotice[],
): MonthlyChecklist[] {
  const byId = new Map(sites.map((site) => [site.id, site]));
  return monthlyMessages(dates, messageDaysOff).map((message) => {
    const day = message.firstDay;
    const addresses = assignments
      .filter((a) => a.startsOn <= day && (a.endsOn === null || day <= a.endsOn))
      .map((a) => byId.get(a.worksiteId))
      .filter((site): site is ChecklistSite => site !== undefined)
      .map((site) => ({ site: site.label, address: site.address }));
    const notice = notices.find(
      (n) => n.workerIds.includes(workerId) && n.firstDay <= day && day <= n.lastDay,
    );
    return {
      ...message,
      addresses: [...new Map(addresses.map((a) => [a.site, a])).values()],
      rvaNumber: notice?.rvaNumber ?? null,
    };
  });
}
