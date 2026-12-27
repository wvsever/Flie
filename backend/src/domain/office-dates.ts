/**
 * What the weekly office e-mail counts of public tenders (BC58, ADR 0126), letters about vehicle
 * fines (BC60, ADR 0128), wage categories of starters (BC35, ADR 0077) and toilets on a site (BC80,
 * ADR 0149): the lines the Overview shows, which the browser works out in `tender-rules.ts`,
 * `vehicle-letter-rules.ts`, `wage-categories.ts` and `facility-rules.ts`. The nightly run has no browser, so the rules that
 * decide whether there is a line stand here too; `office-dates.test.ts` compares the two. The
 * articles are explained in the browser's files. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { monthsFrom } from './inspection-visits';
import { lastDayAfter } from './last-day';
import { monthsLater } from './maintenance-dates';
import type { TenderAnswer, TenderFields } from './tenders';
import { addDays } from './timesheets';
import type { VehicleLetter } from './vehicle-letters';
import type { WorkerWageCategory } from './wage-categories';

/** Days ahead a tender's date is counted, and days a missed answer still is. */
const AHEAD_DAYS = 14;
const MISSED_DAYS = 7;

/**
 * The estimate from which art. 36 (special sectors: art. 44) covers a negotiated procedure for
 * works, and the award up to which the company asks for the reasons itself. With the sector not
 * known, only what is certain in both counts.
 */
const AMOUNTS: Readonly<Record<TenderAnswer, { priceFrom: number; reasonsUpTo: number }>> = {
  no: { priceFrom: 50_000_000, reasonsUpTo: 14_000_000 },
  yes: { priceFrom: 100_000_000, reasonsUpTo: 43_200_000 },
  unknown: { priceFrom: 100_000_000, reasonsUpTo: 14_000_000 },
};

/** Whether a price question has the twelve days of the decrees of 18 April and 18 June 2017. */
function priceQuestionCounts(tender: TenderFields): boolean {
  const { procedure, estimateCents, priceCheck } = tender;
  if (procedure === 'unknown') return false;
  if (procedure === 'open' || procedure === 'restricted' || priceCheck === 'yes') return true;
  return estimateCents !== null && estimateCents >= AMOUNTS[tender.specialSectors].priceFrom;
}

/**
 * Act of 17 June 2013, art. 29/1: whether the company asks for the reasons itself. The amounts are
 * read for 2026 and 2027 only.
 */
const reasonsAreAsked = (
  { estimateCents, awardCents, specialSectors }: TenderFields,
  refusedOn: LocalDate,
): boolean =>
  estimateCents !== null &&
  estimateCents >= 3_000_000 &&
  refusedOn >= '2026-01-01' &&
  refusedOn <= '2027-12-31' &&
  awardCents !== null &&
  awardCents <= AMOUNTS[specialSectors].reasonsUpTo;

/** How many dates of a tender are due in the coming two weeks, or were missed in the last one. */
export function tenderDatesDue(tender: TenderFields, today: LocalDate): number {
  const { closesOn, priceQuestionOn, refusedOn, reasonsSentOn } = tender;
  const missed = addDays(today, -MISSED_DAYS);
  const due: { readonly date: LocalDate; readonly from: LocalDate }[] = [];
  if (closesOn !== null) {
    due.push({ date: closesOn, from: today });
    if (tender.procedure === 'open' || tender.procedure === 'restricted')
      due.push({ date: addDays(closesOn, -10), from: today });
  }
  if (priceQuestionOn !== null && tender.priceAnsweredOn === null && priceQuestionCounts(tender))
    due.push({ date: lastDayAfter(priceQuestionOn, tender.priceAnswerDays), from: missed });
  if (refusedOn !== null && reasonsSentOn !== null)
    due.push({
      date: lastDayAfter(reasonsSentOn > refusedOn ? reasonsSentOn : refusedOn, 15),
      from: today,
    });
  else if (
    refusedOn !== null &&
    tender.reasonsAskedOn === null &&
    reasonsAreAsked(tender, refusedOn)
  )
    due.push({ date: lastDayAfter(refusedOn, 30), from: missed });
  const until = addDays(today, AHEAD_DAYS);
  return due.filter(({ date, from }) => date >= from && date <= until).length;
}

/**
 * Whether a letter waits for the office: an answer still open, or a contested Brussels
 * low-emission-zone fine whose payment runs on, two months from the seventh day after sending.
 */
export function letterWaits(
  letter: Pick<VehicleLetter, 'sender' | 'sentOn' | 'outcome' | 'closedOn'>,
  today: LocalDate,
): boolean {
  if (letter.outcome === 'open') return true;
  return (
    letter.outcome === 'contested' &&
    letter.closedOn === null &&
    letter.sender === 'brussels-zone' &&
    letter.sentOn !== null &&
    monthsFrom(addDays(letter.sentOn, 7), 2) >= today
  );
}

/** As on the Overview (`office-reminder.ts`): a choice, not a legal period. */
const STARTER_AHEAD_DAYS = 30;
const STARTER_PAST_DAYS = 90;

export type DatedCategory = Pick<WorkerWageCategory, 'category' | 'startsOn'>;

/**
 * How many dates of the categories agreement (arts. 4 and 5) are near or passed lately for a worker
 * who may be starting out, from the first day of the category as recorded.
 */
export function starterDatesDue(values: readonly DatedCategory[], today: LocalDate): number {
  const past = values
    .filter(({ startsOn }) => startsOn <= today)
    .sort((a, b) => (a.startsOn < b.startsOn ? -1 : 1));
  const first = past[0];
  if (first === undefined) return 0;
  const only = (...allowed: readonly DatedCategory['category'][]): boolean =>
    past.every(({ category }) => allowed.includes(category));
  const days: LocalDate[] = [];
  if (first.category === 'I' && only('I')) days.push(monthsLater(first.startsOn, 9));
  else if (first.category === 'I-A' && only('I-A', 'II')) {
    if (past.at(-1)?.category !== 'II') days.push(monthsLater(first.startsOn, 6));
    days.push(monthsLater(first.startsOn, 24));
  }
  const from = addDays(today, -STARTER_PAST_DAYS);
  const until = addDays(today, STARTER_AHEAD_DAYS);
  return days.filter((day) => day >= from && day <= until).length;
}

/**
 * Whether a later planned day asks for more toilets or urinals than the first one (sector agreement
 * of 10 March 2016, arts. 23 and 27: one per 15 and one per 10 people).
 */
export function moreToiletsNeeded(
  planned: readonly { readonly workers: number }[],
  others: number,
): boolean {
  const first = planned[0];
  if (first === undefined) return false;
  const needs = (workers: number): readonly [number, number] => [
    Math.ceil((workers + others) / 15),
    Math.ceil((workers + others) / 10),
  ];
  const [toilets, urinals] = needs(first.workers);
  return planned.some(({ workers }) => {
    const [more, moreUrinals] = needs(workers);
    return more > toilets || moreUrinals > urinals;
  });
}
