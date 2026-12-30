/**
 * The term of a public works contract and the contractor's rights when the authority is late, in
 * words (BC97 and BC117, ADRs 0221 and 0222): shared by the office's page and the card of a site's
 * supervisor, which has the days and no amounts.
 */
import type { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { workingDay } from '../shared/last-day';
import {
  lateDays,
  latePayments,
  NOTICE_DAYS,
  noStart,
  partPayment,
  reportBy,
  stoppedWorks,
  type LateClaimDays,
} from './public-rights-rules';
import { decreeApplies, type PaymentTerm, type PublicContract } from './public-contract-rules';
import {
  countTerm,
  delayOf,
  fineBackBy,
  SHORT_TERM_DAYS,
  shortNotice,
  START_NOTICE_DAYS,
  type PublicTerm,
  type TermCount,
  type TermDays,
  type TermFacts,
} from './public-term-rules';

/** Days written out one after the other. */
export const dayList = (days: readonly string[], i18n: I18n): string =>
  days.map((one) => i18n.formatLocalDate(one)).join(', ');

/** Where the count stands: the day of the term and its end. */
export function countLines(facts: TermFacts<TermDays>, today: string, i18n: I18n): string[] {
  const count = countTerm(facts, today);
  const { startOn, termUnit } = facts.term;
  if (count === null || startOn === null || termUnit === null) return [];
  const day = (date: string): string => i18n.formatLocalDate(date);
  const { used, total, endsOn, endsIfAccepted, open } = count;
  return [
    today < startOn
      ? i18n.t('publicTerm.starts', { day: day(startOn) })
      : i18n.t(`publicTerm.day.${termUnit}`, { used: Math.min(used, total), total }),
    i18n.t(today > endsOn ? 'publicTerm.ended' : 'publicTerm.ends', { day: day(endsOn) }),
    ...(endsIfAccepted === null
      ? []
      : [
          i18n.t('publicTerm.endsLater', {
            day: day(endsIfAccepted),
            days: dayList(open, i18n),
          }),
        ]),
  ];
}

/** What the office does with the count: asking in time, the delay and the fine. */
export function termLines(
  facts: TermFacts,
  contract: Pick<PublicContract, 'completedOn' | 'estimatedValueCents' | 'buyer'>,
  valueCents: number | null,
  today: string,
  i18n: I18n,
): string[] {
  const day = (date: string): string => i18n.formatLocalDate(date);
  const euro = (cents: number): string => formatEuro(cents, i18n.locale());
  const { term } = facts;
  const count = countTerm(facts, today);
  const lines = countLines(facts, today, i18n);
  if (count !== null) {
    const { endsOn } = count;
    if (contract.completedOn === null && today <= endsOn)
      lines.push(i18n.t('publicTerm.moreTime', { day: day(endsOn) }));
    if (term.termUnit === 'calendar' && (term.termCount ?? 0) <= SHORT_TERM_DAYS)
      lines.push(i18n.t('publicTerm.shortCalendar', { count: SHORT_TERM_DAYS }));
    if (term.stoppages.length > 0) lines.push(i18n.t('publicTerm.stopsNotAdded'));
    const delay = delayOf(facts, endsOn, contract.completedOn, valueCents, today);
    if (delay !== null) {
      lines.push(
        i18n.t(contract.completedOn === null ? 'publicTerm.delay' : 'publicTerm.delayDone', {
          working: delay.workingDays,
          calendar: delay.calendarDays,
        }),
      );
      if (delay.fines !== null)
        lines.push(
          Math.max(...delay.fines) === 0
            ? i18n.t('publicTerm.fineNone')
            : i18n.t('publicTerm.fine', {
                working: euro(delay.fines[0]),
                calendar: euro(delay.fines[1]),
              }),
        );
      else
        lines.push(
          i18n.t(term.termCriterion ? 'publicTerm.fineDocuments' : 'publicTerm.fineValue'),
        );
    }
  }
  const short = shortNotice(term);
  if (short !== null)
    lines.push(i18n.t('publicTerm.shortNotice', { count: short, asked: START_NOTICE_DAYS }));
  if (term.balancePaidOn !== null) {
    const last = fineBackBy(term.balancePaidOn);
    lines.push(
      // The safe day is shown; a request on the next working day can still be in time (art. 4).
      i18n.t(today > workingDay(last, 1) ? 'publicTerm.fineBackPast' : 'publicTerm.fineBack', {
        day: day(last),
      }),
    );
  }
  return [...lines, ...documentLines(contract, i18n)];
}

/** Whether the decree reaches the contract by itself; said once, under what follows from it. */
export function documentLines(
  contract: Pick<PublicContract, 'estimatedValueCents' | 'buyer'>,
  i18n: I18n,
): string[] {
  const applies = decreeApplies(contract);
  return applies === 'yes' ? [] : [i18n.t(`publicTerm.decree.${applies}`)];
}

/** What a late payment gives, claim by claim. */
export function lateLines(
  claims: readonly LateClaimDays[],
  payment: PaymentTerm,
  count: TermCount | null,
  today: string,
  i18n: I18n,
): string[] {
  const day = (date: string): string => i18n.formatLocalDate(date);
  const late = latePayments(claims, payment, today);
  const lines = late.flatMap(({ claim, payBy, thirtyEnds, noticeFrom, slowFrom, noticeSent }) => {
    const { label } = claim;
    if (slowFrom === null) return [];
    return [
      i18n.t('publicRights.late', { label, payBy: day(payBy), thirty: day(thirtyEnds) }),
      noticeSent
        ? i18n.t('publicRights.noticeSent', { slow: day(slowFrom) })
        : i18n.t('publicRights.noticeFrom', {
            notice: day(noticeFrom > today ? noticeFrom : today),
            slow: day(slowFrom),
            count: NOTICE_DAYS,
          }),
    ];
  });
  const days = lateDays(late, today);
  if (days > 0)
    lines.push(
      count !== null && today > count.endsOn
        ? i18n.t('publicRights.extraPast', { count: days })
        : i18n.t('publicRights.extra', { count: days }),
      i18n.t('publicRights.lateDamages'),
    );
  return lines;
}

/** What the authority's own stops give. */
export function stopLines(facts: TermFacts<TermDays>, today: string, i18n: I18n): string[] {
  const { term } = facts;
  if (term.stoppages.length === 0) return [];
  const count = countTerm(facts, today);
  const stopped = stoppedWorks(facts, count?.endsOn ?? null, today);
  const lines: string[] = [];
  if (stopped !== null && term.termUnit !== null) {
    lines.push(
      i18n.t(`publicRights.stopped.${term.termUnit}`, { days: stopped.days, total: stopped.total }),
    );
    if (stopped.damages) lines.push(i18n.t('publicRights.damages'), i18n.t('publicRights.figures'));
  }
  // Every stop is a fact of its own to report (art. 38/14).
  for (const { from } of term.stoppages) {
    const report = reportBy(from);
    if (today <= workingDay(report, 1))
      lines.push(
        i18n.t('publicRights.report', {
          from: i18n.formatLocalDate(from),
          day: i18n.formatLocalDate(report),
        }),
      );
  }
  if (partPayment(term, today)) lines.push(i18n.t('publicRights.partPayment'));
  return lines;
}

/** When the authority set no start day in time. */
export function startLines(
  concludedOn: string | null,
  term: PublicTerm | null,
  valueCents: number | null,
  today: string,
  i18n: I18n,
): string[] {
  const right = noStart(concludedOn, term, valueCents, today);
  if (right?.open !== true) return [];
  const values = {
    limit: right.limitDays,
    day: i18n.formatLocalDate(right.limitOn),
    from: i18n.formatLocalDate(right.from),
  };
  return [
    right.until === null
      ? i18n.t('publicRights.noStart', values)
      : i18n.t('publicRights.noStartUntil', {
          ...values,
          until: i18n.formatLocalDate(right.until),
        }),
    ...(right.because === null ? [] : [i18n.t(`publicRights.noStart.${right.because}`)]),
    i18n.t('publicRights.noStart.winter'),
  ];
}
