import type { Api } from '../api/api';
import type { TimesheetRow } from '../api/models';
import { mondayOf, shiftDays } from '../shared/today';
import type { WeekTotals } from '../shared/working-time';

/** Weekly reads in flight at once, so a year of weeks does not flood the server. */
const PARALLEL_READS = 4;

/** The Mondays of every week that holds a day from `from` to `to`. */
export function mondaysBetween(from: string, to: string): string[] {
  const mondays: string[] = [];
  for (let monday = mondayOf(from); monday <= to; monday = shiftDays(monday, 7))
    mondays.push(monday);
  return mondays;
}

/**
 * The recorded time of the weeks starting on `mondays`, in order, four reads at a time. It stops
 * after a failed read, or once `wanted` says that nobody waits for the answer any more.
 */
export async function readWeeks(
  api: Api,
  mondays: readonly string[],
  wanted: () => boolean,
): Promise<WeekTotals[]> {
  const weeks: WeekTotals[] = [];
  let next = 0;
  let failed = false;
  const read = async (): Promise<void> => {
    while (next < mondays.length && !failed && wanted()) {
      const monday = mondays[next++] ?? '';
      try {
        const { timesheets } = await api.get<{ timesheets: TimesheetRow[] }>(
          `/timesheets?week=${monday}`,
        );
        weeks.push({ monday, rows: timesheets });
      } catch (error: unknown) {
        failed = true;
        throw error;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(PARALLEL_READS, mondays.length) }, read));
  return weeks.sort((a, b) => a.monday.localeCompare(b.monday));
}
