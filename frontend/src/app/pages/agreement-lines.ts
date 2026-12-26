import type { I18n } from '../i18n/i18n.service';
import type { Agreement } from './agreement-sources-data';
import {
  agreementState,
  bindsByNoticeFrom,
  bindsGenerallyFrom,
  monthsToCheck,
} from './agreement-sources-rules';

/** A calendar day, the same in every time zone. */
export const agreementDay = (i18n: I18n, value: string): string =>
  new Intl.DateTimeFormat(i18n.locale(), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));

/** An agreement the company added: it changes and is followed by none that Flie knows. */
export type OwnAgreementDates = Pick<Agreement, 'start' | 'end' | 'notice' | 'decree'>;

function runs(i18n: I18n, { start, end }: OwnAgreementDates): string {
  const from = agreementDay(i18n, start);
  return end === null
    ? i18n.t('agreements.runsOpen', { from })
    : i18n.t('agreements.runs', { from, until: agreementDay(i18n, end) });
}

/** The months paid before the decree was published, for the payroll office; empty when none. */
function toCheck(i18n: I18n, agreement: OwnAgreementDates, today: string): string[] {
  const months = monthsToCheck(agreement, today);
  if (months === null) return [];
  const name = (month: string): string =>
    new Intl.DateTimeFormat(i18n.locale(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${month}-01T00:00:00Z`));
  return [
    months.from === months.to
      ? i18n.t('agreements.checkMonth', { month: name(months.from) })
      : i18n.t('agreements.checkMonths', { from: name(months.from), to: name(months.to) }),
  ];
}

/** What a reader needs beside the title of a shipped agreement: whom it binds, from when. */
export function agreementLines(i18n: I18n, agreement: Agreement, today: string): string[] {
  const { changes, decree, end, notice, successor } = agreement;
  const day = (value: string): string => agreementDay(i18n, value);
  const lines: string[] = [];
  if (changes !== null) lines.push(i18n.t('agreements.changes', { number: changes }));
  lines.push(runs(i18n, agreement));
  if (end !== null) {
    if (successor !== null) lines.push(i18n.t('agreements.followed', { number: successor }));
    else if (['ending', 'ended'].includes(agreementState(agreement, today)))
      lines.push(i18n.t('agreements.successorUnknown'));
  }
  const generally = bindsGenerallyFrom(agreement);
  if (generally !== null && decree !== null) {
    lines.push(
      i18n.t('agreements.binds.decree', {
        from: day(generally),
        signed: day(decree.signed),
        published: day(decree.published),
      }),
      ...toCheck(i18n, agreement, today),
    );
    return lines;
  }
  lines.push(i18n.t('agreements.binds.noDecree'));
  const byNotice = bindsByNoticeFrom(agreement);
  lines.push(
    byNotice === null || notice === null
      ? i18n.t('agreements.binds.noNotice')
      : i18n.t('agreements.binds.notice', {
          from: day(byNotice),
          published: day(notice.published),
        }),
  );
  return lines;
}

/**
 * The same for an agreement the company added. Its joint committee is not known to Flie, and one
 * the company signed itself binds it from its start (Act of 5 December 1968, art. 19, 1).
 */
export function ownAgreementLines(
  i18n: I18n,
  agreement: OwnAgreementDates,
  today: string,
): string[] {
  const { decree, notice } = agreement;
  const day = (value: string): string => agreementDay(i18n, value);
  const lines = [runs(i18n, agreement)];
  const generally = bindsGenerallyFrom(agreement);
  const byNotice = bindsByNoticeFrom(agreement);
  if (generally !== null && decree !== null)
    lines.push(
      i18n.t('ownAgreements.binds.decree', {
        from: day(generally),
        signed: day(decree.signed),
        published: day(decree.published),
      }),
      ...toCheck(i18n, agreement, today),
    );
  else if (byNotice !== null && notice !== null)
    lines.push(
      i18n.t('ownAgreements.binds.notice', {
        from: day(byNotice),
        published: day(notice.published),
      }),
    );
  else lines.push(i18n.t('ownAgreements.binds.unknown'));
  return lines;
}
