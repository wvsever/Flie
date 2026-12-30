/**
 * The days on which the company itself pays or declares (BC105, ADR 0231). Royal decree of 28
 * November 1969: an advance by the 5th of the month after each month (arts. 34 and 34bis), the
 * declaration and the balance by the last day of the month after the quarter (arts. 33 and 34).
 * The stamps: the last day of the month after the quarter (agreement of 12 September 2013, art. 7).
 * VAT returns: the 20th of the next month, or for a quarterly return the 25th of the month after
 * the quarter (royal decree no. 1, art. 17). Flie moves no day for a weekend and works out no
 * amount. `pay-day-rules.ts` in the browser lists the same days.
 */
import { addDays } from './timesheets';
import type { LocalDate } from './dates';

export const PAY_LINES = ['advance', 'balance', 'stamps', 'vat-month', 'vat-quarter'] as const;
export type PayLine = (typeof PAY_LINES)[number];
export const isPayLine = (value: unknown): value is PayLine =>
  (PAY_LINES as readonly unknown[]).includes(value);

/** Days ahead that a pay day asks for a look. */
export const PAY_DAYS_AHEAD = 7;

/** Whether a line has this day. The day is a real date. */
export function isDayOfLine(line: PayLine, day: LocalDate): boolean {
  const afterQuarter = Number(day.slice(5, 7)) % 3 === 1;
  switch (line) {
    case 'advance':
      return day.endsWith('-05');
    case 'vat-month':
      return day.endsWith('-20');
    case 'vat-quarter':
      return afterQuarter && day.endsWith('-25');
    default:
      return afterQuarter && addDays(day, 1).endsWith('-01');
  }
}
