/**
 * The term of a contract with a private customer in words (BC97, ADR 0222 amendment of 1 January
 * 2027). It counts as the page of a public works contract does, but without its decree: no fine, no
 * last day to ask for more time. What the contract says goes first.
 */
import type { I18n } from '../i18n/i18n.service';
import { shiftDays } from '../shared/today';
import {
  countedDays,
  countTerm,
  daysBetween,
  type DaysOff,
  type TermWeather,
} from './public-term-rules';
import { dayList } from './public-term-text';

export interface ProjectTerm extends DelayCost {
  readonly projectId: string;
  readonly version: number;
  readonly termCount: number;
  readonly termUnit: 'working' | 'calendar';
  readonly saturdays: boolean;
  readonly startOn: string;
  readonly extraDays: number;
  readonly completedOn: string | null;
  readonly acceptedDays: readonly string[];
}
/** What a day of delay costs under the contract; an answer from before it has none of them. */
export interface DelayCost {
  readonly delayCents?: number | null;
  readonly delayUnit?: 'working' | 'calendar' | null;
  readonly delayMaxCents?: number | null;
}
/** What the count needs; a site page gets no more than this. */
export interface CountedTerm {
  readonly term: Omit<ProjectTerm, 'projectId' | 'version' | keyof DelayCost> | null;
  readonly weather: readonly TermWeather[];
  readonly daysOff: readonly DaysOff[];
}
/** Extra work the customer approved (ADR 0163), by its quotation. */
export interface ApprovedExtra {
  readonly id: string;
  readonly title: string;
  readonly approvedOn: string;
}
export interface ProjectTermFacts extends CountedTerm {
  readonly projectLabel: string;
  readonly publicContract: boolean;
  readonly term: ProjectTerm | null;
  /** Extra work the customer approved, the newest first. */
  readonly extras: readonly ApprovedExtra[];
}

/** The days of delay so far, or until the works were completed; null while there is none. */
function delayDays(
  facts: CountedTerm,
  today: string,
): { working: number; calendar: number } | null {
  if (facts.term === null) return null;
  const term = { ...facts.term, stoppages: [] };
  const count = countTerm({ ...facts, term }, today);
  const until = term.completedOn ?? today;
  if (count === null || until <= count.endsOn) return null;
  const working = { ...facts, term: { ...term, termUnit: 'working' as const } };
  return {
    working: countedDays(shiftDays(count.endsOn, 1), until, working),
    calendar: daysBetween(count.endsOn, until),
  };
}

/** The delay times the amount per day in the contract, at most its maximum; null without either. */
export function delayCost(
  facts: ProjectTermFacts,
  today: string,
): { readonly days: number; readonly cents: number; readonly capped: boolean } | null {
  const { delayCents, delayUnit, delayMaxCents } = facts.term ?? {};
  const delay = delayDays(facts, today);
  if (delay === null || !delayCents || !delayUnit) return null;
  const days = delay[delayUnit];
  const cents = days * delayCents;
  const capped = typeof delayMaxCents === 'number' && cents > delayMaxCents;
  return { days, cents: capped ? delayMaxCents : cents, capped };
}

/** Where the count stands, its end, and the days of delay; empty while nothing is recorded. */
export function privateTermLines(facts: CountedTerm, today: string, i18n: I18n): string[] {
  if (facts.term === null) return [];
  const term = { ...facts.term, stoppages: [] };
  const { startOn, termUnit, completedOn } = term;
  const counted = { ...facts, term };
  const count = countTerm(counted, today);
  if (count === null) return [];
  const day = (date: string): string => i18n.formatLocalDate(date);
  const { used, total, endsOn, endsIfAccepted, open } = count;
  const lines = [
    completedOn !== null
      ? i18n.t('projectTerm.completed', { day: day(completedOn) })
      : today < startOn
        ? i18n.t('publicTerm.starts', { day: day(startOn) })
        : i18n.t(`publicTerm.day.${termUnit}`, { used: Math.min(used, total), total }),
    i18n.t(today > endsOn ? 'publicTerm.ended' : 'publicTerm.ends', { day: day(endsOn) }),
  ];
  if (endsIfAccepted !== null)
    lines.push(
      i18n.t('projectTerm.endsLater', { day: day(endsIfAccepted), days: dayList(open, i18n) }),
    );
  const delay = delayDays(facts, today);
  if (delay !== null)
    lines.push(
      i18n.t(completedOn === null ? 'publicTerm.delay' : 'publicTerm.delayDone', { ...delay }),
    );
  return lines;
}

export interface TermLetterText {
  /** Asks to accept days; otherwise it confirms the accepted ones. */
  readonly asks: boolean;
  readonly subject: string;
  readonly text: string[];
}

/** The letter about the bad weather of a term in working days; null when there is no such day. */
export function termLetterText(
  facts: ProjectTermFacts,
  today: string,
  company: string,
  i18n: I18n,
): TermLetterText | null {
  if (facts.term === null || facts.term.termUnit !== 'working') return null;
  const term = { ...facts.term, stoppages: [] };
  const count = countTerm({ ...facts, term }, today);
  if (count === null) return null;
  const asks = count.open.length > 0;
  const days = asks ? count.open : term.acceptedDays;
  if (days.length === 0) return null;
  const day = (date: string): string => i18n.formatLocalDate(date);
  const from = day(count.endsOn);
  const until = count.endsIfAccepted;
  return {
    asks,
    subject: i18n.t('projectTerm.doc.subject', { project: facts.projectLabel }),
    text: [
      i18n.t('projectTerm.doc.dear'),
      i18n.t(asks ? 'projectTerm.doc.ask' : 'projectTerm.doc.confirm'),
      days.map((one) => `- ${day(one)}`).join('\n'),
      asks
        ? i18n.t('projectTerm.doc.change', { from, day: until === null ? from : day(until) })
        : i18n.t('projectTerm.doc.ends', { day: from }),
      ...(asks ? [i18n.t('projectTerm.doc.answer')] : []),
      company,
    ],
  };
}

/** The highest number of extra days that a term can hold, as the server checks it. */
export const MAX_EXTRA_DAYS = 3650;

/**
 * The letter that asks for extra days for another reason than the weather; null while the term
 * cannot be counted, or without a reason and a number of days.
 */
export function extraTimeText(
  facts: ProjectTermFacts,
  today: string,
  asked: { readonly reason: string; readonly days: string },
  company: string,
  i18n: I18n,
): { readonly subject: string; readonly text: string[] } | null {
  if (facts.term === null) return null;
  const reason = asked.reason.trim();
  const days = /^\d{1,4}$/.test(asked.days.trim()) ? Number(asked.days) : 0;
  const extraDays = facts.term.extraDays + days;
  if (reason === '' || days === 0 || extraDays > MAX_EXTRA_DAYS) return null;
  const term = { ...facts.term, stoppages: [] };
  const now = countTerm({ ...facts, term }, today);
  const then = countTerm({ ...facts, term: { ...term, extraDays } }, today);
  if (now === null || then === null) return null;
  return {
    subject: i18n.t('projectTerm.extra.subject', { project: facts.projectLabel }),
    text: [
      i18n.t('projectTerm.doc.dear'),
      i18n.t('projectTerm.extra.ask'),
      reason,
      i18n.t(
        term.termUnit === 'working' ? 'projectTerm.extra.working' : 'projectTerm.extra.calendar',
        { days: String(days) },
      ),
      i18n.t('projectTerm.extra.change', {
        from: i18n.formatLocalDate(now.endsOn),
        day: i18n.formatLocalDate(then.endsOn),
      }),
      i18n.t('projectTerm.doc.answer'),
      company,
    ],
  };
}
