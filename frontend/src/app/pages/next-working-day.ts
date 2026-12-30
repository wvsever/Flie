import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { isoWeekday } from '../shared/work-rules';
import { shiftDays } from '../shared/today';

/**
 * The first working day after a date, counting Saturday, as the RVA does (leaflet E27). For
 * a fine the law does not say, and counting it gives the earlier, safer day. Sundays and Belgian public holidays do not count.
 */
export function nextWorkingDay(date: string, saturdayCounts = true): string {
  let day = shiftDays(date, 1);
  while (
    isoWeekday(day) === 7 ||
    (!saturdayCounts && isoWeekday(day) === 6) ||
    belgianPublicHolidays(Number(day.slice(0, 4))).some((holiday) => holiday.date === day)
  )
    day = shiftDays(day, 1);
  return day;
}
