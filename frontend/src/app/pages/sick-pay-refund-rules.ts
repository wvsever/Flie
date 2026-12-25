/**
 * The last day to send a sick manual worker's certificate for PC 124's refund of the guaranteed
 * wage (BC50, ADR 0123), worked out in the browser from the first day of the absence. Advice only;
 * nothing is stored or sent. Pure functions.
 *
 * Source (legal-sources/pc124-cao-2023-04-20-incapacity-wage-equalisation, 179607/CO/124), art. 6:
 * - § 1: a certificate goes out "binnen de 5 werkdagen, te tellen vanaf de begindatum ziekte";
 * - § 2: one month when a hospital doctor or a specialist wrote it;
 * - § 4: a one-day absence without a certificate is reported "binnen de 2 werkdagen volgend op de
 *   ziektedag"; the French text says "à compter du jour de maladie", which can be a day earlier.
 * The agreement defines no working day and does not say whether the first day or a Saturday counts,
 * so there are two answers. The safe day counts both; the latest reading counts neither. Sundays
 * and the ten public holidays count in neither. The company's own days off do count: they are not
 * the compensation office's.
 */
import { shiftDays } from '../shared/today';
import { addMonths, weekday, type DaysOff } from './economic-unemployment-rules';

export const SICK_PAY_CASES = ['certificate', 'specialist', 'one-day'] as const;
export type SickPayCase = (typeof SICK_PAY_CASES)[number];
/** Working days to send: art. 6, §§ 1 and 4. */
const WORKING_DAYS = { certificate: 5, 'one-day': 2 } as const;

export interface PassedDay {
  readonly date: string;
  readonly reason: 'saturday' | 'sunday' | 'holiday';
  /** The public holiday's name; empty for a weekend day. */
  readonly name: string;
}

export interface RefundDeadline {
  /** The day to aim for: it holds under every reading. */
  readonly safe: string;
  /** The last day under the most generous reading of the Dutch text. */
  readonly latest: string;
  /** The days neither count, or only the safe day counts, up to the latest day. */
  readonly passed: readonly PassedDay[];
}

function lastWorkingDay(
  firstCounted: string,
  days: number,
  saturdays: boolean,
  holidays: DaysOff,
): string {
  let day = firstCounted;
  for (let found = 0; ; day = shiftDays(day, 1)) {
    const at = weekday(day);
    if (at !== 0 && (saturdays || at !== 6) && !holidays.has(day)) found++;
    if (found === days) return day;
  }
}

export function refundDeadline(
  firstDay: string,
  kind: SickPayCase,
  holidays: DaysOff,
): RefundDeadline {
  if (kind === 'specialist') {
    const latest = addMonths(firstDay, 1);
    return { safe: shiftDays(latest, -1), latest, passed: [] };
  }
  const days = WORKING_DAYS[kind];
  const safe = lastWorkingDay(firstDay, days, true, holidays);
  const latest = lastWorkingDay(shiftDays(firstDay, 1), days, false, holidays);
  const passed: PassedDay[] = [];
  for (let day = firstDay; day < latest; day = shiftDays(day, 1)) {
    const name = holidays.get(day);
    const at = weekday(day);
    if (name !== undefined) passed.push({ date: day, reason: 'holiday', name });
    else if (at === 0 || at === 6)
      passed.push({ date: day, reason: at === 0 ? 'sunday' : 'saturday', name: '' });
  }
  return { safe, latest, passed };
}
