import type { I18n } from '../i18n/i18n.service';
import { workingDaysAfter } from '../shared/last-day';
import { shiftDays } from '../shared/today';
import {
  endsOn,
  eventState,
  PRICE_DAYS,
  REFUTE_WORKING_DAYS,
  sendBy,
  type PublicEvent,
} from './public-event-rules';

/** What must be sent about an event and until when, for the office and for the site (BC43). */
export function dueLines(
  event: Omit<PublicEvent, 'projectId' | 'siteLabel' | 'figuresSentOn' | 'version'>,
  zone: string,
  now: number,
  i18n: I18n,
): string[] {
  const t = i18n.t.bind(i18n);
  const day = (date: string): string => i18n.formatLocalDate(date);
  const due = sendBy(event, zone);
  const lines = [
    due.time === null
      ? t(`publicEvents.by.${event.kind}`, { day: day(due.day) })
      : t('publicEvents.byTime', { day: day(due.day), time: due.time }),
  ];
  if (event.kind === 'oral-order' && due.time === null) lines.push(t('publicEvents.noTime'));
  const last = endsOn(event, zone);
  if (last !== due.day && event.sentOn === null)
    lines.push(t('publicEvents.runsOn', { day: day(last) }));
  if (event.kind === 'oral-order')
    lines.push(
      t('publicEvents.newPrices', { day: day(shiftDays(event.occurredOn, PRICE_DAYS)) }),
      t('publicEvents.orderEffect'),
    );
  if (event.sentOn !== null) {
    const late = eventState(event, zone, now) === 'sent-late';
    lines.push(t(late ? 'publicEvents.sentLate' : 'publicEvents.sent', { day: day(event.sentOn) }));
    if (event.kind === 'oral-order' && !late)
      lines.push(
        t('publicEvents.refute', {
          sent: day(event.sentOn),
          day: day(workingDaysAfter(event.sentOn, REFUTE_WORKING_DAYS)),
        }),
      );
  }
  return lines;
}
