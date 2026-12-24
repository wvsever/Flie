import type { I18n } from '../i18n/i18n.service';
import type { RestOwed } from '../shared/working-time';

/** The words for catch-up rest, for the office's list and the worker's own card (BC22). */
export const dayName = (date: string, i18n: I18n): string =>
  new Intl.DateTimeFormat(i18n.locale(), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`));

export function workedText(line: RestOwed, i18n: I18n): string {
  const minutes = Math.round(line.ms / 60_000);
  const params = {
    day: dayName(line.date, i18n),
    hours: `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`,
  };
  return line.kind === 'sunday'
    ? i18n.t('catchUp.workedSunday', params)
    : i18n.t('catchUp.workedHoliday', { ...params, name: line.holidayName ?? '' });
}

export function owedText(line: RestOwed, i18n: I18n): string {
  if (line.state === 'unsettled') return i18n.t('workingTime.next.holidayReplaced');
  const params = { date: dayName(line.dueBy, i18n) };
  if (line.kind === 'sunday')
    return i18n.t(line.fullDay ? 'catchUp.owedSundayFull' : 'catchUp.owedSundayHalf', params);
  return i18n.t(line.fullDay ? 'catchUp.owedHolidayFull' : 'catchUp.owedHolidayHalf', params);
}
