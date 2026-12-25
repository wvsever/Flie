/**
 * Visits by an inspectorate and what follows them (BC92, ADR 0159). The last days about a fine come
 * from the server; the browser adds the day a spoken Flemish stop order should be confirmed on
 * paper, which skips public holidays (decree of 14 July 2023, art. 67). Pure functions.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';

export const AUTHORITIES = ['labour', 'flanders', 'wallonia', 'brussels', 'other'] as const;
export type Authority = (typeof AUTHORITIES)[number];
export const LINE_KINDS = ['papers', 'repair', 'other'] as const;
export const PLACES = ['dossier', 'equipment', 'snags'] as const;
export const LETTER_KINDS = ['proposal', 'decision', 'other'] as const;

export interface VisitLine {
  readonly id: string;
  readonly kind: (typeof LINE_KINDS)[number];
  readonly ordered: boolean;
  readonly text: string;
  readonly atOnce: boolean;
  readonly dueOn: string | null;
  readonly doneOn: string | null;
  readonly place: (typeof PLACES)[number] | null;
  /** The one snag or equipment inspection that is the proof, when the office picked it. */
  readonly itemId: string | null;
}
/** What a line's `itemId` names; the day is that of an equipment inspection. */
export interface VisitItem {
  readonly label: string;
  readonly day: string | null;
}
export interface ListedLine extends VisitLine {
  /** Null without one, and once it was deleted. */
  readonly item: VisitItem | null;
}
export interface VisitLetterFields {
  readonly id: string;
  readonly kind: (typeof LETTER_KINDS)[number];
  readonly presentedOn: string;
  readonly remindedOn: string | null;
  readonly dueOn: string | null;
  readonly answeredOn: string | null;
  readonly paidOn: string | null;
}
export interface VisitLetter extends VisitLetterFields {
  readonly defenceBy: string | null;
  readonly payBy: string | null;
  readonly appealBy: string | null;
}
export interface StopOrder {
  readonly orderedOn: string;
  readonly oral: boolean;
  readonly part: string | null;
  readonly writtenOn: string | null;
  readonly liftedOn: string | null;
}
export interface InspectionVisitFields {
  readonly worksiteId: string;
  readonly visitedOn: string;
  readonly authority: Authority;
  readonly authorityName: string | null;
  readonly reference: string | null;
  readonly lines: readonly VisitLine[];
  readonly letters: readonly VisitLetterFields[];
  readonly stop: StopOrder | null;
  readonly closedOn: string | null;
}
export interface InspectionVisit extends InspectionVisitFields {
  readonly id: string;
  readonly version: number;
  readonly siteLabel: string;
  readonly lines: readonly ListedLine[];
  readonly letters: readonly VisitLetter[];
  readonly stopAppealBy: string | null;
  readonly photos: readonly { readonly id: string; readonly lineId: string | null }[];
}
export interface InspectionVisits {
  readonly enabled: boolean;
  readonly years: number;
  readonly visits: readonly InspectionVisit[];
}
export interface PlannedShift {
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly workerName: string;
}
export interface SiteRepair extends Pick<
  VisitLine,
  'text' | 'ordered' | 'atOnce' | 'dueOn' | 'doneOn'
> {
  readonly visitId: string;
  readonly lineId: string;
  readonly photoIds: readonly string[];
}

/** The day `count` working days after `from`: Monday to Friday, no public holiday. */
export function workingDaysAfter(from: string, count: number): string {
  let day = from;
  for (let left = count; left > 0;) {
    day = shiftDays(day, 1);
    const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
    const holiday = belgianPublicHolidays(Number(day.slice(0, 4))).some(({ date }) => date === day);
    if (weekday !== 0 && weekday !== 6 && !holiday) left -= 1;
  }
  return day;
}

/** When the paper for a spoken order is expected; only Flemish law was read for it. */
export const confirmBy = (authority: Authority, stop: StopOrder): string | null =>
  authority === 'flanders' && stop.oral ? workingDaysAfter(stop.orderedOn, 5) : null;

export type DueState = 'done' | 'once' | 'day' | 'overdue' | 'none';
export function dueState(
  line: Pick<VisitLine, 'atOnce' | 'dueOn' | 'doneOn'>,
  today: string,
): DueState {
  if (line.doneOn !== null) return 'done';
  if (line.atOnce) return 'once';
  if (line.dueOn === null) return 'none';
  return line.dueOn < today ? 'overdue' : 'day';
}

/** The first last day for a defence, an appeal or a payment that is not over yet, if any. */
export function openLetterDay(visit: InspectionVisit, today: string): string | null {
  const days = visit.letters.flatMap((letter) => [
    letter.answeredOn === null ? letter.defenceBy : null,
    letter.answeredOn === null && letter.paidOn === null ? letter.appealBy : null,
    letter.paidOn === null ? letter.payBy : null,
    letter.answeredOn === null && letter.paidOn === null ? letter.dueOn : null,
  ]);
  const order = visit.stop?.liftedOn === null ? visit.stopAppealBy : null;
  return [...days, order].filter((day) => day !== null && day >= today).sort()[0] ?? null;
}

export type VisitState = 'closed' | 'stopped' | 'overdue' | 'open' | 'done';
export function visitState(visit: InspectionVisit, today: string): VisitState {
  if (visit.closedOn !== null) return 'closed';
  if (visit.stop !== null && visit.stop.liftedOn === null) return 'stopped';
  const open = visit.lines.filter(({ doneOn }) => doneOn === null);
  const letters = visit.letters.filter(
    ({ answeredOn, paidOn }) => answeredOn === null && paidOn === null,
  );
  const days = [
    ...open.map(({ dueOn }) => dueOn),
    ...letters.map(({ dueOn, defenceBy, payBy }) => dueOn ?? defenceBy ?? payBy),
  ];
  if (days.some((day) => day !== null && day < today)) return 'overdue';
  return open.length + letters.length > 0 ? 'open' : 'done';
}
