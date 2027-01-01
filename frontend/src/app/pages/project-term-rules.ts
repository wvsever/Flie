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

export interface ProjectTerm {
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
/** What the count needs; a site page gets no more than this. */
export interface CountedTerm {
  readonly term: Omit<ProjectTerm, 'projectId' | 'version'> | null;
  readonly weather: readonly TermWeather[];
  readonly daysOff: readonly DaysOff[];
}
export interface ProjectTermFacts extends CountedTerm {
  readonly projectLabel: string;
  readonly publicContract: boolean;
  readonly term: ProjectTerm | null;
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
  const until = completedOn ?? today;
  if (until > endsOn) {
    const working = { ...counted, term: { ...term, termUnit: 'working' as const } };
    lines.push(
      i18n.t(completedOn === null ? 'publicTerm.delay' : 'publicTerm.delayDone', {
        working: countedDays(shiftDays(endsOn, 1), until, working),
        calendar: daysBetween(endsOn, until),
      }),
    );
  }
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
