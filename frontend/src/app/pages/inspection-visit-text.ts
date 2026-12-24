import type { I18n } from '../i18n/i18n.service';
import {
  confirmBy,
  dueState,
  type InspectionVisit,
  type SiteRepair,
  type VisitItem,
  type VisitLetter,
  type VisitLine,
} from './inspection-visit-rules';

/** By when a line is due, or when it was done. */
export function dueText(line: VisitLine | SiteRepair, today: string, i18n: I18n): string {
  const state = dueState(line, today);
  const day = line.doneOn ?? line.dueOn;
  return i18n.t(`visitsBy.due.${state}`, { day: day === null ? '' : i18n.formatLocalDate(day) });
}

/** The snag or equipment inspection a line names as its proof. */
export const itemText = ({ label, day }: VisitItem, i18n: I18n): string =>
  day === null ? label : `${label}, ${i18n.formatLocalDate(day)}`;

/** What a letter about a fine asks, and by when. */
export function letterLines(letter: VisitLetter, i18n: I18n): string[] {
  const day = (value: string): string => i18n.formatLocalDate(value);
  const { defenceBy, payBy, appealBy, dueOn, answeredOn, paidOn, remindedOn } = letter;
  const lines = [
    i18n.t('visitsBy.day.presented', {
      kind: i18n.t(`visitsBy.letterKind.${letter.kind}`),
      day: day(letter.presentedOn),
    }),
  ];
  if (answeredOn !== null) lines.push(i18n.t('visitsBy.day.answered', { day: day(answeredOn) }));
  else if (defenceBy !== null) {
    lines.push(i18n.t('visitsBy.day.defence', { day: day(defenceBy) }));
    if (remindedOn !== null) lines.push(i18n.t('visitsBy.day.second'));
  } else if (appealBy !== null && paidOn === null)
    lines.push(i18n.t('visitsBy.day.appeal', { day: day(appealBy) }));
  if (paidOn !== null) lines.push(i18n.t('visitsBy.day.paid', { day: day(paidOn) }));
  else if (payBy !== null) lines.push(i18n.t('visitsBy.day.pay', { day: day(payBy) }));
  else if (appealBy !== null) lines.push(i18n.t('visitsBy.day.suspended'));
  if (dueOn !== null) lines.push(i18n.t('visitsBy.day.typed', { day: day(dueOn) }));
  else if (defenceBy === null && payBy === null && appealBy === null)
    lines.push(i18n.t('visitsBy.day.unknown'));
  return lines;
}

/** An order to stop the work; never that it lapsed or that work may resume. */
export function stopLines(visit: InspectionVisit, today: string, i18n: I18n): string[] {
  const { stop } = visit;
  if (stop === null) return [];
  const day = (value: string): string => i18n.formatLocalDate(value);
  const lines = [
    i18n.t(stop.oral ? 'visitsBy.stopLine.oral' : 'visitsBy.stopLine.written', {
      day: day(stop.orderedOn),
      part: stop.part ?? i18n.t('visitsBy.stopLine.whole'),
    }),
  ];
  if (stop.writtenOn !== null)
    lines.push(i18n.t('visitsBy.stopLine.paper', { day: day(stop.writtenOn) }));
  else if (stop.oral && stop.liftedOn === null) {
    const by = confirmBy(visit.authority, stop);
    lines.push(
      by === null
        ? i18n.t('visitsBy.stopLine.noDate')
        : i18n.t(by < today ? 'visitsBy.stopLine.missing' : 'visitsBy.stopLine.confirm', {
            day: day(by),
          }),
    );
  }
  if (stop.liftedOn !== null)
    lines.push(i18n.t('visitsBy.stopLine.lifted', { day: day(stop.liftedOn) }));
  else if (visit.stopAppealBy !== null)
    lines.push(i18n.t('visitsBy.day.appeal', { day: day(visit.stopAppealBy) }));
  if (visit.authority === 'flanders' && stop.liftedOn === null)
    lines.push(i18n.t('visitsBy.stopLine.ratify'));
  return lines;
}
