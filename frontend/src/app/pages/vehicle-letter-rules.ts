/**
 * The last day to answer a letter about a vehicle's fine, worked out in the browser (BC60, ADR
 * 0128). Each period runs from another day: sending (Road Traffic Act, art. 67ter, also for a company
 * asked about a Flemish municipality's fine, which itself is for a natural person), receipt
 * (Walloon decree of 4 April 2019, art. 38), notification (Flemish decree of 27 November 2015,
 * art. 10; Road Traffic Act, art. 29quater) or the seventh day after sending (Brussels Code of
 * 2 May 2013, arts. 3.2.21 and 3.2.23). No rule read moves a last day off a weekend, so none is
 * moved. Without the day a period runs from there is no date, and the page says which is missing.
 */
import { shiftDays } from '../shared/today';

export const SENDERS = [
  'federal',
  'wallonia',
  'flemish-zone',
  'brussels-zone',
  'flemish-municipal',
  'municipal-parking',
  'parking-charge',
  'other',
] as const;
export type Sender = (typeof SENDERS)[number];
export const HOLDERS = ['company', 'lessor', 'own-name'] as const;
export type Holder = (typeof HOLDERS)[number];
export const OUTCOMES = [
  'open',
  'driver-named',
  'responsible-named',
  'passed-on',
  'contested',
] as const;
export type Outcome = (typeof OUTCOMES)[number];

/** What the Overview gets: no person and no reference. */
export interface DueLetter {
  readonly id: string;
  readonly vehicleId: string;
  readonly factsOn: string;
  readonly sender: Sender;
  readonly holder: Holder;
  readonly sentOn: string | null;
  readonly receivedOn: string | null;
  readonly notifiedOn: string | null;
  readonly outcome: Outcome;
}
export interface VehicleLetter extends DueLetter {
  readonly factsAt: string | null;
  readonly reference: string | null;
  readonly workerId: string | null;
  readonly answeredOn: string | null;
  readonly closedOn: string | null;
  readonly linkEndsOn: string | null;
  readonly linkEndedOn: string | null;
  readonly people: readonly {
    readonly source: 'assignment' | 'trip';
    readonly workerId: string;
    readonly workerName: string;
  }[];
  readonly version: number;
}

type RunsFrom = 'sentOn' | 'receivedOn' | 'notifiedOn';
export interface LetterDays {
  readonly answerBy: string | null;
  /** The day still to be filled in, when only that keeps the last day from being shown. */
  readonly missing: RunsFrom | null;
  /** Brussels only: the payment runs on while an objection is pending. */
  readonly payBy: string | null;
}

/** Which day a period runs from, and how many days after it the last one is. */
const PERIODS: Readonly<Partial<Record<Sender, { from: RunsFrom; days: number }>>> = {
  federal: { from: 'sentOn', days: 15 },
  wallonia: { from: 'receivedOn', days: 15 },
  'flemish-zone': { from: 'notifiedOn', days: 30 },
  // Thirty days that begin on the seventh day after sending, that day included.
  'brussels-zone': { from: 'sentOn', days: 7 + 29 },
  'flemish-municipal': { from: 'notifiedOn', days: 30 },
  'municipal-parking': { from: 'notifiedOn', days: 30 },
};

type About = Pick<DueLetter, 'sender' | 'holder'>;

/**
 * A fine of a Flemish municipality is for a natural person (Road Traffic Act, art. 29quater, § 2,
 * 4°); a plate of a company or leasing company brings the question who drove (art. 67ter).
 */
export const asksCompany = ({ sender, holder }: About): boolean =>
  sender === 'flemish-municipal' && holder !== 'own-name';
const periodOf = (letter: About): (typeof PERIODS)[Sender] =>
  PERIODS[asksCompany(letter) ? 'federal' : letter.sender];

/** Whether the period of this kind of letter runs from its notification. */
export const runsFromNotification = (letter: About): boolean =>
  periodOf(letter)?.from === 'notifiedOn';

/** Where art. 67ter applies, a registered usual driver answers instead of the company. */
export const usualDriverAnswers = (letter: About): boolean =>
  asksCompany(letter) || (letter.sender === 'federal' && letter.holder !== 'own-name');

/** The rules read are about a plate registered to a company; a person's own plate has others. */
export const ownPlate = ({ sender, holder }: About): boolean =>
  holder === 'own-name' && (sender === 'federal' || sender === 'wallonia');

/** Two months from `date`, that day included: the day before the same day two months later. */
function twoMonthsFrom(date: string): string {
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7)) + 1;
  const last = new Date(Date.UTC(year, month + 1, 0));
  const day = Math.min(Number(date.slice(8, 10)), last.getUTCDate());
  return shiftDays(`${last.toISOString().slice(0, 8)}${String(day).padStart(2, '0')}`, -1);
}

export function letterDays(letter: DueLetter): LetterDays {
  const period = periodOf(letter);
  if (period === undefined || ownPlate(letter))
    return { answerBy: null, missing: null, payBy: null };
  const from = letter[period.from];
  if (from === null) return { answerBy: null, missing: period.from, payBy: null };
  return {
    answerBy: shiftDays(from, period.days),
    missing: null,
    payBy: letter.sender === 'brussels-zone' ? twoMonthsFrom(shiftDays(from, 7)) : null,
  };
}

export type ReminderKind = 'Answer' | 'Passed' | 'NoDate' | 'Pay';

/** What the Overview says about one letter: an answer that is open, or a payment that runs on. */
export function letterReminder(
  letter: DueLetter,
  today: string,
): { readonly kind: ReminderKind; readonly date: string | null } | null {
  const { answerBy, payBy } = letterDays(letter);
  if (letter.outcome === 'open')
    return answerBy === null
      ? { kind: 'NoDate', date: null }
      : { kind: answerBy < today ? 'Passed' : 'Answer', date: answerBy };
  return payBy !== null && payBy >= today ? { kind: 'Pay', date: payBy } : null;
}
