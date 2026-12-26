/**
 * Belgium's ten public holidays (royal decree of 18 April 1974, art. 1) and the end of a period by
 * Regulation 1182/71, art. 3, for the dates the weekly office e-mail counts. The browser has the
 * same rules in `shared/belgian-holidays.ts` and `shared/last-day.ts`; `office-dates.test.ts`
 * compares them. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { addDays } from './timesheets';

/** Easter Sunday of a Gregorian year (the anonymous Gregorian algorithm). */
function easterSunday(year: number): LocalDate {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const g = Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3);
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1)).toISOString().slice(0, 10);
}

const FIXED = ['01-01', '05-01', '07-21', '08-15', '11-01', '11-11', '12-25'];
/** Easter Monday, Ascension and Whit Monday, in days after Easter Sunday. */
const AFTER_EASTER = [1, 39, 50];

export function isPublicHoliday(date: LocalDate): boolean {
  if (FIXED.includes(date.slice(5))) return true;
  const easter = easterSunday(Number(date.slice(0, 4)));
  return AFTER_EASTER.some((days) => addDays(easter, days) === date);
}

function isWorkingDay(date: LocalDate): boolean {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return weekday !== 0 && weekday !== 6 && !isPublicHoliday(date);
}

/** The day of the event does not count; an end on a day off moves to the next working day. */
export function lastDayAfter(event: LocalDate, days: number): LocalDate {
  let day = addDays(event, days);
  while (!isWorkingDay(day)) day = addDays(day, 1);
  return day;
}
