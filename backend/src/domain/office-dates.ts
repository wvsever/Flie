/**
 * What the weekly office e-mail counts of public tenders (BC58, ADR 0126) and letters about vehicle
 * fines (BC60, ADR 0128): the lines the Overview shows, which the browser works out in
 * `tender-rules.ts` and `vehicle-letter-rules.ts`. The nightly run has no browser, so the rules that
 * decide whether there is a line stand here too; `office-dates.test.ts` compares the two. The
 * articles are explained in the browser's files. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { monthsFrom } from './inspection-visits';
import { lastDayAfter } from './last-day';
import type { TenderAnswer, TenderFields } from './tenders';
import { addDays } from './timesheets';
import type { VehicleLetter } from './vehicle-letters';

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
