/**
 * Belgium's ten public holidays of a year, offered as a one-tap suggestion in the company
 * calendar (BC12, ADR 0033 amendment of 4 December 2026). The list is art. 1 of the royal decree
 * of 18 April 1974 executing the Act of 4 January 1974 on public holidays (Gazette 24 April 1974),
 * recorded in docs/legal-sources.md. Flie suggests the dates; the company adds them, and decides
 * the replacement day when a holiday falls on a Sunday or another usual day off. Pure functions.
 */
import { shiftDays } from './today';

export const PUBLIC_HOLIDAYS = [
  'new-year',
  'easter-monday',
  'labour-day',
  'ascension',
  'whit-monday',
  'national-day',
  'assumption',
  'all-saints',
  'armistice',
  'christmas',
] as const;
export type PublicHoliday = (typeof PUBLIC_HOLIDAYS)[number];

/** Easter Sunday of a Gregorian year (the anonymous Gregorian algorithm), as YYYY-MM-DD. */
export function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${String(year)}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** The ten public holidays of `year`, in date order. */
export function belgianPublicHolidays(
  year: number,
): { readonly holiday: PublicHoliday; readonly date: string }[] {
  const y = String(year);
  const easter = easterSunday(year);
  const dates: Readonly<Record<PublicHoliday, string>> = {
    'new-year': `${y}-01-01`,
    'easter-monday': shiftDays(easter, 1),
    'labour-day': `${y}-05-01`,
    ascension: shiftDays(easter, 39),
    'whit-monday': shiftDays(easter, 50),
    'national-day': `${y}-07-21`,
    assumption: `${y}-08-15`,
    'all-saints': `${y}-11-01`,
    armistice: `${y}-11-11`,
    christmas: `${y}-12-25`,
  };
  return PUBLIC_HOLIDAYS.map((holiday) => ({ holiday, date: dates[holiday] })).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
}
