import { belgianPublicHolidays } from './belgian-holidays';
import { shiftDays } from './today';

const isWorkingDay = (date: string): boolean => {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return (
    weekday !== 0 &&
    weekday !== 6 &&
    !belgianPublicHolidays(Number(date.slice(0, 4))).some((known) => known.date === date)
  );
};

/** `date`, or the nearest working day after (1) or before (-1) it. */
export const workingDay = (date: string, step: 1 | -1): string => {
  let day = date;
  while (!isWorkingDay(day)) day = shiftDays(day, step);
  return day;
};

/** The working day `count` working days after `date`, which does not count itself. */
export const workingDaysAfter = (date: string, count: number): string => {
  let day = date;
  for (let left = count; left > 0; left -= 1) day = workingDay(shiftDays(day, 1), 1);
  return day;
};

/**
 * The last day of a period of `days` after `event` (Regulation 1182/71, art. 3): the day of the
 * event does not count, and an end on a Saturday, Sunday or public holiday moves to the next
 * working day.
 */
export const lastDayAfter = (event: string, days: number): string =>
  workingDay(shiftDays(event, days), 1);
