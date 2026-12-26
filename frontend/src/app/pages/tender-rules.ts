/**
 * The last days of a public tender, worked out in the browser (BC58, ADR 0126) from the royal
 * decree of 18 April 2017 (arts. 36, 58 and 81), for the special sectors that of 18 June 2017
 * (arts. 44, 64 and 79) with the same days, the Act of 17 June 2013 (arts. 23, 29 and 29/1)
 * and the Act of 17 June 2016 (arts. 92 and 167). Both Acts count by Regulation 1182/71: the day of
 * the event does not count, and a period that would end on a Saturday, Sunday or public holiday
 * ends on the next working day. A day counted backwards never moves. Advice only: a date is shown
 * when the facts that decide whether it applies are known, and otherwise why it is missing.
 */
import { lastDayAfter, workingDay } from '../shared/last-day';
import { shiftDays } from '../shared/today';

export const TENDER_PROCEDURES = [
  'open',
  'restricted',
  'competitive-negotiated',
  'simplified-negotiated',
  'negotiated-without-notice',
  'unknown',
] as const;
export type TenderProcedure = (typeof TENDER_PROCEDURES)[number];

export type Sector = 'yes' | 'no' | 'unknown';

export interface Tender {
  readonly quotationId: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly procedure: TenderProcedure;
  /** Water, energy, transport and postal services; read from the notice, never from a name. */
  readonly specialSectors: Sector;
  readonly closesOn: string | null;
  readonly estimateCents: number | null;
  readonly bindingDays: number;
  readonly priceCheck: 'yes' | 'no' | 'unknown';
  readonly priceQuestionOn: string | null;
  readonly priceAnswerDays: number;
  readonly priceAnsweredOn: string | null;
  readonly refusedOn: string | null;
  readonly awardCents: number | null;
  readonly reasonsAskedOn: string | null;
  readonly reasonsSentOn: string | null;
  readonly version: number;
}
export interface ListedTender extends Tender {
  readonly projectId: string;
}

/** Decree of 2017, art. 81: errors in the documents are reported this many days before. */
export const ERROR_DAYS = 10;
/** Act of 2013, art. 29/1, § 1, and art. 23, § 3 (ten days where art. 18 is used). */
export const REASONS_DAYS = 30;
export const SUSPENSION_DAYS = 15;
export const SUSPENSION_DAYS_SHORT = 10;
/**
 * Works from this estimate, in a negotiated procedure: decree of 18 April 2017, art. 36, § 6, and
 * for the special sectors that of 18 June 2017, art. 44, § 6.
 */
const PRICE_CHECK_FROM_CENTS = { no: 50_000_000, yes: 100_000_000 } as const;
/** Act of 2016, art. 92: below this estimate art. 29/1 does not apply (its § 7). */
const LOW_VALUE_BELOW_CENTS = 3_000_000;
/** Act of 2013, art. 29, § 1, as set by the royal decree of 12 January 2026. */
const REASONS_COME_ABOVE_CENTS = { no: 14_000_000, yes: 43_200_000 } as const;
/**
 * Below the European amount for works, title 3 of the Act of 2016 and its decree leave out some
 * buyers in the special sectors (art. 94, 2°; decree of 18 June 2017, arts. 4 and 11).
 */
const EUROPEAN_WORKS_CENTS = 540_400_000;
/** The amount above is read for these two years; it is set again every two years. */
const AMOUNTS_FROM = '2026-01-01';
const AMOUNTS_UNTIL = '2027-12-31';

export type TenderDateId = 'errors' | 'bound' | 'price' | 'reasons' | 'suspension';
/** Why a date is not shown. */
export type Missing =
  | 'procedure-unknown'
  | 'sector-unknown'
  | 'negotiated'
  | 'documents'
  | 'estimate-unknown'
  | 'award-unknown'
  | 'amounts-unknown'
  | 'low-value'
  | 'comes-with-letter'
  | 'no-reasons';

export interface TenderDate {
  readonly id: TenderDateId;
  readonly date: string | null;
  readonly missing: Missing | null;
  /** The last working day before a backward date that is none, or the ten-day claim. */
  readonly other: string | null;
}
const shown = (id: TenderDateId, date: string, other: string | null = null): TenderDate => ({
  id,
  date,
  missing: null,
  other: other === date ? null : other,
});
const absent = (id: TenderDateId, missing: Missing): TenderDate => ({
  id,
  date: null,
  missing,
  other: null,
});

function errorsDate({ procedure }: Tender, closesOn: string): TenderDate {
  if (procedure === 'unknown') return absent('errors', 'procedure-unknown');
  // Art. 81 is in the title on open and restricted procedures.
  if (procedure !== 'open' && procedure !== 'restricted') return absent('errors', 'negotiated');
  const date = shiftDays(closesOn, -ERROR_DAYS);
  return shown('errors', date, workingDay(date, -1));
}

function boundDate({ procedure, bindingDays }: Tender, closesOn: string): TenderDate {
  if (procedure === 'unknown') return absent('bound', 'procedure-unknown');
  if (procedure === 'negotiated-without-notice') return absent('bound', 'negotiated');
  return shown('bound', lastDayAfter(closesOn, bindingDays));
}

function priceDate(tender: Tender, questionOn: string): TenderDate {
  const { procedure, estimateCents, priceCheck, priceAnswerDays, specialSectors } = tender;
  if (procedure === 'unknown') return absent('price', 'procedure-unknown');
  const always = procedure === 'open' || procedure === 'restricted' || priceCheck === 'yes';
  if (!always) {
    if (estimateCents === null) return absent('price', 'estimate-unknown');
    if (estimateCents < PRICE_CHECK_FROM_CENTS[specialSectors === 'yes' ? 'yes' : 'no'])
      return absent('price', 'documents');
    if (specialSectors === 'unknown' && estimateCents < PRICE_CHECK_FROM_CENTS.yes)
      return absent('price', 'sector-unknown');
  }
  return shown('price', lastDayAfter(questionOn, priceAnswerDays));
}

function reasonsDate(tender: Tender, refusedOn: string): TenderDate {
  const { estimateCents, awardCents, specialSectors } = tender;
  if (estimateCents !== null && estimateCents < LOW_VALUE_BELOW_CENTS)
    return absent('reasons', 'low-value');
  if (refusedOn < AMOUNTS_FROM || refusedOn > AMOUNTS_UNTIL)
    return absent('reasons', 'amounts-unknown');
  if (awardCents === null) return absent('reasons', 'award-unknown');
  if (awardCents > REASONS_COME_ABOVE_CENTS[specialSectors === 'no' ? 'no' : 'yes'])
    return absent('reasons', 'comes-with-letter');
  if (specialSectors === 'unknown' && awardCents > REASONS_COME_ABOVE_CENTS.no)
    return absent('reasons', 'sector-unknown');
  if (estimateCents === null) return absent('reasons', 'estimate-unknown');
  return shown('reasons', lastDayAfter(refusedOn, REASONS_DAYS));
}

function suspensionDate({ reasonsSentOn }: Tender, refusedOn: string): TenderDate {
  // Art. 23, § 1: the periods run from the last sending, and only once reasons were given.
  if (reasonsSentOn === null) return absent('suspension', 'no-reasons');
  const from = reasonsSentOn > refusedOn ? reasonsSentOn : refusedOn;
  return shown(
    'suspension',
    lastDayAfter(from, SUSPENSION_DAYS),
    lastDayAfter(from, SUSPENSION_DAYS_SHORT),
  );
}

/** The dates the recorded days give, in the order they come up. */
export function tenderDates(tender: Tender): TenderDate[] {
  const { closesOn, priceQuestionOn, refusedOn } = tender;
  return [
    ...(closesOn === null ? [] : [errorsDate(tender, closesOn), boundDate(tender, closesOn)]),
    ...(priceQuestionOn === null ? [] : [priceDate(tender, priceQuestionOn)]),
    ...(refusedOn === null
      ? []
      : [reasonsDate(tender, refusedOn), suspensionDate(tender, refusedOn)]),
  ];
}

/**
 * Whether the dates hold only for some buyers: in the special sectors below the European amount, or
 * while the estimate is not known.
 */
export const buyerDecides = ({ specialSectors, estimateCents }: Tender): boolean =>
  specialSectors === 'yes' && (estimateCents === null || estimateCents < EUROPEAN_WORKS_CENTS);

export interface TenderReminder {
  readonly id: Exclude<TenderDateId, 'bound'> | 'closes';
  readonly date: string;
}
/** Days ahead a date is on the Overview, and days a missed answer stays there. */
const AHEAD_DAYS = 14;
const MISSED_DAYS = 7;

/** What the office still has to do for a tender in the coming two weeks, or just missed. */
export function tenderReminders(tender: Tender, today: string): TenderReminder[] {
  const until = shiftDays(today, AHEAD_DAYS);
  const open: TenderReminder[] = [];
  const add = (id: TenderReminder['id'], date: string | null, from: string): void => {
    if (date !== null && date >= from && date <= until) open.push({ id, date });
  };
  for (const { id, date } of tenderDates(tender)) {
    if (id === 'errors' || id === 'suspension') add(id, date, today);
    if (id === 'price' && tender.priceAnsweredOn === null)
      add(id, date, shiftDays(today, -MISSED_DAYS));
    if (id === 'reasons' && tender.reasonsAskedOn === null && tender.reasonsSentOn === null)
      add(id, date, shiftDays(today, -MISSED_DAYS));
  }
  add('closes', tender.closesOn, today);
  return open.sort((a, b) => a.date.localeCompare(b.date));
}

/** The latest tender of a project that was not refused, to begin its public contract with. */
export const tenderFor = (
  tenders: readonly ListedTender[],
  projectId: string,
): ListedTender | null =>
  tenders.find((tender) => tender.projectId === projectId && tender.refusedOn === null) ?? null;
