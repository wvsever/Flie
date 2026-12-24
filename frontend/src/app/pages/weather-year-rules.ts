import type { AbsenceDay } from '../shared/weather-stops';
import { serviceYearOf } from './economic-unemployment-plan-rules';

/** Above this number of days Constructiv reclaims allowances (199120/CO/124, art. 12, § 1, a). */
export const WEATHER_FREE_DAYS = 24;

/** One worker's whole days not worked because of the weather in a service year. */
export interface WeatherYearCount {
  readonly workerId: string;
  readonly workerName: string;
  readonly employers: readonly string[];
  readonly days: number;
  readonly above: boolean;
}

/** The first and last day of each month from the service year's 1 October up to the month given. */
export function monthsOfServiceYear(month: string): { from: string; to: string }[] {
  const months: { from: string; to: string }[] = [];
  const cursor = new Date(`${serviceYearOf(`${month}-01`).from}T00:00:00Z`);
  while (cursor.toISOString().slice(0, 7) <= month) {
    const from = cursor.toISOString().slice(0, 10);
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
    months.push({ from, to: new Date(cursor.getTime() - 86_400_000).toISOString().slice(0, 10) });
  }
  return months;
}

/** Whether the agreement read covers the service year: 1 October 2025 to 30 September 2027. */
export const agreementCovers = (month: string): boolean => month >= '2025-10' && month <= '2027-09';

/**
 * Whole days not worked per worker, most first. Days with recorded time, other staff and workers
 * recorded outside PC 124 are left out. Flie does not know which days the RVA or Constructiv
 * accepted, nor converts them to the six-day week the agreement counts in.
 */
export function weatherYearCounts(
  absences: readonly AbsenceDay[],
  outside: (workerId: string, date: string) => boolean,
): WeatherYearCount[] {
  const workers = new Map<string, { name: string; employers: Set<string>; dates: Set<string> }>();
  for (const day of absences) {
    if (day.worked || day.otherStaff || outside(day.workerId, day.date)) continue;
    const entry = workers.get(day.workerId) ?? {
      name: day.workerName,
      employers: new Set<string>(),
      dates: new Set<string>(),
    };
    if (day.employerName !== null) entry.employers.add(day.employerName);
    entry.dates.add(day.date);
    workers.set(day.workerId, entry);
  }
  return [...workers]
    .map(([workerId, { name, employers, dates }]) => ({
      workerId,
      workerName: name,
      employers: [...employers],
      days: dates.size,
      above: dates.size > WEATHER_FREE_DAYS,
    }))
    .sort((a, b) => b.days - a.days || a.workerName.localeCompare(b.workerName));
}
