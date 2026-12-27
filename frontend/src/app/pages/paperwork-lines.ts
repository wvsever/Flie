/** Overview lines about paperwork open on a site (ADR 0171), for the office and for supervisors. */
import type { I18n } from '../i18n/i18n.service';

export interface ReminderLine {
  readonly link: string;
  readonly text: string;
}
export interface SiteCount {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly count: number;
}
export interface OpenPollution {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly happenedOn: string;
}

/** Sites, or work orders, named one by one; the others are counted. */
export const SITES_NAMED = 5;

export function siteLines(
  i18n: I18n,
  kind: 'review' | 'receipts' | 'register' | 'snags',
  sites: readonly SiteCount[],
): ReminderLine[] {
  const more = sites.length - SITES_NAMED;
  return [
    ...sites.slice(0, SITES_NAMED).map(({ worksiteId, worksiteLabel, count }) => ({
      link: `/sites/${worksiteId}`,
      text: i18n.t(`officeReminder.${kind}${count === 1 ? '.one' : ''}`, {
        site: worksiteLabel,
        count,
      }),
    })),
    ...(more > 0
      ? [{ link: '/sites', text: i18n.t(`officeReminder.${kind}More`, { count: more }) }]
      : []),
  ];
}

export const pollutionLines = (i18n: I18n, events: readonly OpenPollution[]): ReminderLine[] =>
  events.map(({ worksiteId, worksiteLabel, happenedOn }) => ({
    link: `/sites/${worksiteId}/pollution`,
    text: i18n.t('officeReminder.pollution', {
      site: worksiteLabel,
      day: i18n.formatLocalDate(happenedOn),
    }),
  }));
