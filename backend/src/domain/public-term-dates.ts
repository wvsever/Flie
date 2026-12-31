/**
 * What the weekly office e-mail counts about public works contracts (BC97, BC117, ADRs 0221 and
 * 0222): the lines the Overview shows, which the browser works out in `public-term-rules.ts` and
 * `public-rights-rules.ts`. The nightly run has no browser, so the rules that decide whether a line
 * shows stand here too; `public-term-dates.test.ts` compares the two. The articles are explained in
 * the browser's files. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { isPublicHoliday, lastDayAfter } from './last-day';
import type { PublicTermFields } from './public-terms';
import { addDays } from './timesheets';

/** Days ahead the end of a term is named. */
const TERM_AHEAD_DAYS = 30;
/** Days the contractor has for the invoice after the authority's record. */
const INVOICE_DAYS = 5;
const REPORT_DAYS = 30;
const REPORT_AHEAD_DAYS = 14;
const START_LIMIT = { normal: 120, large: 150 } as const;
/** The highest value of recognition class 5; above it the authority has the longer period. */
const CLASS_5_MAX_CENTS = 217_200_000;

export interface DatedTerm {
  readonly term: Pick<
    PublicTermFields,
    'termCount' | 'termUnit' | 'saturdays' | 'startOn' | 'extraDays' | 'acceptedDays'
  >;
  readonly daysOff: readonly { readonly from: LocalDate; readonly to: LocalDate }[];
}

const daysBetween = (from: LocalDate, to: LocalDate): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

/** Whether a running term ends within 30 days, or has ended. */
export function termEndsSoon({ term, daysOff }: DatedTerm, today: LocalDate): boolean {
  const { termCount, termUnit, startOn, saturdays, extraDays } = term;
  if (startOn === null || termCount === null) return false;
  const total = termCount + extraDays;
  const until = addDays(today, TERM_AHEAD_DAYS);
  const calendarDays = daysBetween(startOn, until) + 1;
  // A term of working days never ends before one of as many calendar days.
  if (termUnit === 'calendar' || calendarDays < total) return calendarDays >= total;
  const accepted = new Set(term.acceptedDays);
  let left = total;
  for (let day = startOn; day <= until; day = addDays(day, 1)) {
    const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
    if (
      weekday !== 0 &&
      (weekday !== 6 || saturdays) &&
      !accepted.has(day) &&
      !daysOff.some(({ from, to }) => from <= day && day <= to) &&
      !isPublicHoliday(day)
    )
      left -= 1;
    if (left <= 0) return true;
  }
  return false;
}

export interface UnpaidClaim {
  readonly receivedOn: LocalDate;
  readonly recordOn: LocalDate | null;
  readonly invoiceOn: LocalDate | null;
  readonly suspendedDays: number;
}
export interface DatedContract {
  readonly valueCents: number | null;
  readonly processingDays: number;
  readonly verificationDays: number | null;
  readonly concludedOn: LocalDate | null;
  readonly term: Pick<
    PublicTermFields,
    'startLetterOn' | 'startOn' | 'largeWorks' | 'stoppages'
  > | null;
  readonly claims: readonly UnpaidClaim[];
}

/** Whether a claim is unpaid after its processing period, and the period no longer moves. */
function paidLate(
  claim: UnpaidClaim,
  { processingDays, verificationDays }: DatedContract,
  today: LocalDate,
): boolean {
  const { receivedOn, recordOn, invoiceOn, suspendedDays } = claim;
  const checkEnds = verificationDays === null ? null : lastDayAfter(receivedOn, verificationDays);
  const from =
    recordOn !== null && checkEnds !== null && recordOn < checkEnds
      ? recordOn
      : (checkEnds ?? receivedOn);
  const invoiceLate =
    recordOn === null
      ? 0
      : Math.max(0, daysBetween(lastDayAfter(recordOn, INVOICE_DAYS), invoiceOn ?? today));
  // While the company's own invoice is late, the last day still moves.
  if (invoiceOn === null && invoiceLate > 0) return false;
  return lastDayAfter(from, processingDays + suspendedDays + invoiceLate) < today;
}

/** Whether no start was ordered and the end of the contract can be asked. */
function noStart({ concludedOn, term, valueCents }: DatedContract, today: LocalDate): boolean {
  if (concludedOn === null || (term !== null && (term.startLetterOn ?? term.startOn) !== null))
    return false;
  const large = term?.largeWorks === true || (valueCents ?? 0) > CLASS_5_MAX_CENTS;
  return today > lastDayAfter(concludedOn, START_LIMIT[large ? 'large' : 'normal']);
}

/** The lines the Overview shows about one contract's authority: at most one of each kind. */
export function authorityLinesDue(contract: DatedContract, today: LocalDate): number {
  const lines = [
    contract.claims.some((claim) => paidLate(claim, contract, today)),
    (contract.term?.stoppages ?? []).some(({ from }) => {
      const by = addDays(from, REPORT_DAYS);
      return by >= today && by <= addDays(today, REPORT_AHEAD_DAYS);
    }),
    noStart(contract, today),
  ];
  return lines.filter(Boolean).length;
}
