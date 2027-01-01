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
export interface ProjectTermFacts {
  readonly projectLabel: string;
  readonly publicContract: boolean;
  readonly term: ProjectTerm | null;
  readonly weather: readonly TermWeather[];
  readonly daysOff: readonly DaysOff[];
}

/** Where the count stands, its end, and the days of delay; empty while nothing is recorded. */
export function privateTermLines(facts: ProjectTermFacts, today: string, i18n: I18n): string[] {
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
