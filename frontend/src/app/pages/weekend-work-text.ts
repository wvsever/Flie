import type { I18n } from '../i18n/i18n.service';
import type { NoticeState, SiteDay } from '../shared/weekend-work';

/** How a planned weekend or holiday day reads, on the plan and on its own page (BC22, ADR 0044). */
export const dayTitle = (i18n: I18n, day: SiteDay): string =>
  [
    i18n.formatDate(`${day.date}T12:00:00Z`, 'UTC') +
      (day.holidayName === null ? '' : ` (${day.holidayName})`),
    day.siteLabel,
  ].join(' · ');

export function stateText(i18n: I18n, state: NoticeState): string {
  switch (state.state) {
    case 'covered':
      return i18n.t('weekendWork.covered');
    case 'notified':
      return i18n.t('weekendWork.notified', {
        date: i18n.formatLocalDate(state.notice.notifiedOn),
      });
    case 'due':
      return i18n.t('weekendWork.due', { date: i18n.formatLocalDate(state.by) });
    case 'after-start':
    case 'missed':
      return i18n.t(state.state === 'missed' ? 'weekendWork.missed' : 'weekendWork.afterStart', {
        date: i18n.formatLocalDate(state.by),
        time: state.time,
      });
  }
}
