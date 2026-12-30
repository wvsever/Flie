/**
 * The periods of a public works contract, worked out in the browser (BC25, ADR 0082) from the royal
 * decree of 14 January 2013: arts. 25, 33, 92, 93 and 95, as in force since 1 January 2025.
 * Calendar days, counted as art. 167 of the Act of 17 June 2016 says (art. 4): by Regulation
 * 1182/71, so a last day on a Saturday, Sunday or public holiday moves to the next working day, and
 * a period counted backwards does not. The contractor's own last day is shown unmoved, the safe
 * one, while the moved one decides what is late. Advice only: the contract documents may set other
 * terms, and below an estimate of €30,000 the decree applies only through them (arts. 5 and 6).
 */
import { lastDayAfter, workingDay } from '../shared/last-day';
import { shiftDays } from '../shared/today';

/**
 * Who buys the works, as the contract documents say. `undertaking`: a public undertaking in water,
 * energy, transport or postal services, for which arts. 69 and 95 do not apply (art. 6, § 4).
 * `exempt`: a holder of special or exclusive rights, or a public undertaking outside its public
 * service, for which nearly the whole decree does not (art. 6, § 1, 7°, and § 2).
 */
export const BUYERS = ['unknown', 'authority', 'undertaking', 'exempt'] as const;
export type Buyer = (typeof BUYERS)[number];

export interface PublicContract {
  readonly projectId: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly guaranteeBasisPoints: number;
  readonly warrantyMonths: number;
  readonly processingDays: number;
  readonly estimatedValueCents: number | null;
  readonly orderedOn: string | null;
  readonly completedOn: string | null;
  readonly provisionalOn: string | null;
  readonly finalOn: string | null;
  /** The recognition category the contract documents name (BC31); null when not recorded. */
  readonly category: string | null;
  readonly concludedOn: string | null;
  readonly guaranteePostedOn: string | null;
  /** A separate checking period before 60 days of payment, for health care (art. 9, § 3/1). */
  readonly verificationDays: number | null;
  readonly buyer: Buyer;
  /** The company's share of the contract value in a temporary partnership; null without one (BC31). */
  readonly ownShareBasisPoints: number | null;
  readonly version: number;
}
export interface PublicClaim {
  readonly id: string;
  readonly projectId: string;
  readonly label: string;
  readonly amountCents: number;
  readonly receivedOn: string;
  readonly recordOn: string | null;
  readonly invoiceOn: string | null;
  readonly suspendedDays: number;
  readonly paidOn: string | null;
  /** The day the notice of slower or stopped works was sent (BC117); null for none. */
  readonly slowNoticeOn: string | null;
  readonly version: number;
}

/** Art. 95, § 2, 2°: days to send the invoice after the authority's record asks for it. */
export const INVOICE_DAYS = 5;
/** Art. 92, §§ 2 and 3. */
export const ACCEPTANCE_DAYS = 15;
/** Art. 25, § 6: below this award amount the authority may not ask for a guarantee. */
export const GUARANTEE_FROM_CENTS = 5_000_000;
/** Art. 27: days after the conclusion in which the contractor posts the guarantee. */
const POST_DAYS = 30;
/** Art. 33: days in which the authority releases the guarantee after an acceptance. */
const RELEASE_DAYS = 15;
/** Art. 5: below this estimate the decree does not apply by itself. */
const DECREE_FROM_CENTS = 3_000_000;
/** Public Procurement Act, art. 14/1, with the royal decree of 9 March 2022. */
const E_INVOICE_ABOVE_CENTS = 300_000;
const E_INVOICE_FROM = '2024-03-01';

/** Whether the decree applies to a contract of this buyer and estimate; `unknown` without one. */
export function decreeApplies({
  estimatedValueCents,
  buyer,
}: Pick<PublicContract, 'estimatedValueCents' | 'buyer'>): 'yes' | 'no' | 'unknown' {
  if (buyer === 'exempt') return 'no';
  if (estimatedValueCents === null) return 'unknown';
  return estimatedValueCents < DECREE_FROM_CENTS ? 'no' : 'yes';
}

const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

/** The same day some months later, or that month's last day. */
export function addMonths(date: string, months: number): string {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 1 + months, Math.min(day, last)))
    .toISOString()
    .slice(0, 10);
}

export interface ClaimPeriods {
  /** With a separate checking period: its last day. Null without one, or once the record arrived. */
  readonly checkBy: string | null;
  /** The safe last day; null until the authority's record arrived. */
  readonly invoiceDue: string | null;
  /** Days the invoice is, or was, past its period; they suspend the processing period. */
  readonly invoiceLateDays: number;
  /** The last day of the processing period with its suspensions so far. */
  readonly payBy: string;
  /** True while a missing invoice still moves `payBy` a day further each day. */
  readonly suspended: boolean;
  /** Days between `payBy` and the payment, or today while unpaid; 0 when not late. */
  readonly lateDays: number;
}

/** How long the authority has to check and pay. */
export type PaymentTerm = Pick<PublicContract, 'processingDays' | 'verificationDays'>;

export function claimPeriods(
  claim: Pick<PublicClaim, 'receivedOn' | 'recordOn' | 'invoiceOn' | 'suspendedDays' | 'paidOn'>,
  { processingDays, verificationDays }: PaymentTerm,
  today: string,
): ClaimPeriods {
  // Art. 9, § 3/1: the payment period begins when the check ends. A check that runs over its period
  // shortens the payment by as many days, so it never begins later than that last day.
  const checkEnds =
    verificationDays === null ? null : lastDayAfter(claim.receivedOn, verificationDays);
  const checked = claim.recordOn !== null && claim.recordOn < (checkEnds ?? '');
  const from = checked ? claim.recordOn : (checkEnds ?? claim.receivedOn);
  const invoiceDue = claim.recordOn === null ? null : shiftDays(claim.recordOn, INVOICE_DAYS);
  const until = claim.invoiceOn ?? claim.paidOn ?? today;
  const invoiceLateDays =
    invoiceDue === null ? 0 : Math.max(0, daysBetween(workingDay(invoiceDue, 1), until));
  const payBy = lastDayAfter(from, processingDays + claim.suspendedDays + invoiceLateDays);
  return {
    checkBy: claim.recordOn === null ? checkEnds : null,
    invoiceDue,
    invoiceLateDays,
    payBy,
    suspended: claim.invoiceOn === null && claim.paidOn === null && invoiceLateDays > 0,
    lateDays: Math.max(0, daysBetween(payBy, claim.paidOn ?? today)),
  };
}

/** Rounded to the next ten euro, as art. 25, § 5 asks for the guarantee and its partial returns. */
const roundUpToTenEuro = (cents: number): number => Math.ceil(cents / 1_000) * 1_000;

export interface Guarantee {
  readonly totalCents: number;
  /** Returned after the provisional acceptance; the whole sum with a single acceptance. */
  readonly firstCents: number;
  readonly secondCents: number;
  /** The authority may not ask for one: the value is below €50,000 and yet a percentage is set. */
  readonly belowThreshold: boolean;
}

/** Null without a contract value. Before what the contractor may owe the authority (art. 93). */
export function guaranteeOf(
  contract: Pick<PublicContract, 'guaranteeBasisPoints' | 'warrantyMonths'>,
  valueCents: number | null,
): Guarantee | null {
  if (valueCents === null) return null;
  const totalCents = roundUpToTenEuro((valueCents * contract.guaranteeBasisPoints) / 10_000);
  const firstCents = contract.warrantyMonths === 0 ? totalCents : roundUpToTenEuro(totalCents / 2);
  return {
    totalCents,
    firstCents,
    secondCents: totalCents - firstCents,
    belowThreshold: valueCents < GUARANTEE_FROM_CENTS && contract.guaranteeBasisPoints > 0,
  };
}

/**
 * The contractor's own last day to post the guarantee, unmoved as the safe one, and whether the
 * moved one has passed (art. 27). Null without the day of conclusion. The company's annual closing
 * and longer contract terms are not known here.
 */
export function postBy(
  concludedOn: string | null,
  today: string,
): { readonly day: string; readonly passed: boolean } | null {
  if (concludedOn === null) return null;
  const day = shiftDays(concludedOn, POST_DAYS);
  return { day, passed: today > workingDay(day, 1) };
}

/** The last day to release what the latest acceptance frees (art. 33); null before one. */
export function releaseBy(
  contract: Pick<PublicContract, 'provisionalOn' | 'finalOn'>,
): string | null {
  const accepted = contract.finalOn ?? contract.provisionalOn;
  return accepted === null ? null : lastDayAfter(accepted, RELEASE_DAYS);
}

export interface AcceptancePeriods {
  /** The record of provisional acceptance, or of its refusal, is due by this day. */
  readonly provisionalBy: string | null;
  readonly warrantyEnds: string | null;
  /** The record of final acceptance, or of its refusal, falls between this day and the end. */
  readonly finalFrom: string | null;
}

export function acceptancePeriods(
  contract: Pick<PublicContract, 'completedOn' | 'provisionalOn' | 'warrantyMonths'>,
): AcceptancePeriods {
  const { completedOn, provisionalOn, warrantyMonths } = contract;
  const warrantyEnds =
    provisionalOn === null || warrantyMonths === 0
      ? null
      : addMonths(provisionalOn, warrantyMonths);
  return {
    provisionalBy:
      completedOn === null || provisionalOn !== null
        ? null
        : lastDayAfter(completedOn, ACCEPTANCE_DAYS),
    warrantyEnds,
    finalFrom: warrantyEnds === null ? null : shiftDays(warrantyEnds, -ACCEPTANCE_DAYS),
  };
}

/** Whether an electronic invoice is expected; `unknown` while a fact is missing. */
export function eInvoice(
  contract: Pick<PublicContract, 'estimatedValueCents' | 'orderedOn'>,
): 'expected' | 'check' | 'unknown' {
  const { estimatedValueCents, orderedOn } = contract;
  if (estimatedValueCents === null || orderedOn === null) return 'unknown';
  return estimatedValueCents > E_INVOICE_ABOVE_CENTS && orderedOn >= E_INVOICE_FROM
    ? 'expected'
    : 'check';
}
