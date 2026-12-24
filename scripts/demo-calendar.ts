/**
 * Demo calendar helpers shared by the demo data and the demo guide: the demo plans only
 * Belgian working days, so a test that looks at "tomorrow's plan" must skip the same days.
 */

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** 1 for Monday to 7 for Sunday. */
export function isoWeekday(date: string): number {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return ((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7) + 1;
}

/** Belgian public holidays: fixed dates and the Easter-based ones. */
export function holidays(year: number): Set<string> {
  // Anonymous Gregorian algorithm for Easter Sunday.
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
  const easter = `${String(year)}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return new Set([
    ...['01-01', '05-01', '07-21', '08-15', '11-01', '11-11', '12-25'].map(
      (md) => `${String(year)}-${md}`,
    ),
    addDays(easter, 1),
    addDays(easter, 39),
    addDays(easter, 50),
  ]);
}
export const isWorkday = (date: string): boolean =>
  isoWeekday(date) <= 5 && !holidays(Number(date.slice(0, 4))).has(date);
