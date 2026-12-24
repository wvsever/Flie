import { belgianPublicHolidays, type PublicHoliday } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import { addMonths } from './economic-unemployment-rules';

/** The dates that follow from the last day of an employment contract (BC53, ADR 0095). */
export interface LeavingDates {
  /** The unemployment certificate and the certificate of employment: the last day itself. */
  readonly certificate: string;
  /** Dimona exit: the first working day after it, counted Monday to Friday, no public holidays. */
  readonly dimona: string;
  /** The copy of the individual account: two months after the end of the quarter. */
  readonly account: string;
}

export interface HolidayAfter {
  readonly date: string;
  readonly holiday: PublicHoliday;
  /** Only under PC 124's longer period of sixty days for Christmas and New Year. */
  readonly construction: boolean;
}

function holidaysFrom(date: string): { date: string; holiday: PublicHoliday }[] {
  const year = Number(date.slice(0, 4));
  return [...belgianPublicHolidays(year), ...belgianPublicHolidays(year + 1)];
}

export function leavingDates(lastDay: string): LeavingDates {
  const holidays = new Set(holidaysFrom(lastDay).map(({ date }) => date));
  let dimona = shiftDays(lastDay, 1);
  while ([0, 6].includes(new Date(`${dimona}T00:00:00Z`).getUTCDay()) || holidays.has(dimona))
    dimona = shiftDays(dimona, 1);
  const year = Number(lastDay.slice(0, 4));
  const quarter = Math.ceil(Number(lastDay.slice(5, 7)) / 3);
  // The last day of the second month after the quarter: day 0 of the month after that one.
  const account = new Date(Date.UTC(year, quarter * 3 + 2, 0)).toISOString().slice(0, 10);
  return { certificate: lastDay, dimona, account };
}

/**
 * Public holidays after the contract that the employer may still have to pay (royal decree of
 * 18 April 1974, art. 14): those of the next thirty days after more than one month of service, one
 * in the next fourteen days after fifteen days to one month. In PC 124 both periods are sixty days
 * for Christmas and 1 January (agreement of 10 April 2008, art. 2). Whether anything is due also
 * depends on how the contract ended and on a new employer, which Flie does not know.
 */
export function holidaysAfter(
  startsOn: string,
  lastDay: string,
  construction: boolean,
): HolidayAfter[] {
  const long = lastDay >= addMonths(startsOn, 1);
  if (!long && lastDay < shiftDays(startsOn, 14)) return [];
  const until = shiftDays(lastDay, long ? 30 : 14);
  const later = shiftDays(lastDay, 60);
  const found = holidaysFrom(lastDay)
    .filter(({ date }) => date > lastDay)
    .flatMap(({ date, holiday }): HolidayAfter[] => {
      if (date <= until) return [{ date, holiday, construction: false }];
      const winter = holiday === 'christmas' || holiday === 'new-year';
      return construction && winter && date <= later ? [{ date, holiday, construction: true }] : [];
    })
    .sort((a, b) => a.date.localeCompare(b.date));
  return long ? found : found.slice(0, 1);
}

/** The Mondays of the weeks read for time not approved: the last day's week and the five before. */
export function weeksBefore(
  lastDay: string,
  today: string,
  mondayOf: (d: string) => string,
): string[] {
  const last = mondayOf(lastDay < today ? lastDay : today);
  return Array.from({ length: 6 }, (_, index) => shiftDays(last, -7 * (5 - index)));
}
