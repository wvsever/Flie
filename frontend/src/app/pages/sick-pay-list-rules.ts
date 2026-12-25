/**
 * What still has to happen for a line of the sick-pay list (ADR 0141), with BC50's own dates.
 * Pure functions.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { DaysOff } from './economic-unemployment-rules';
import { refundDeadline, type RefundDeadline, type SickPayCase } from './sick-pay-refund-rules';

export const SICK_PAY_OUTCOMES = ['refunded', 'refused', 'not-asked'] as const;
export type SickPayOutcome = (typeof SICK_PAY_OUTCOMES)[number];

export interface SickPayClaim {
  readonly workerId: string;
  readonly firstDay: string;
  readonly kind: SickPayCase;
  readonly sentOn: string | null;
  readonly confirmedOn: string | null;
  readonly outcome: SickPayOutcome | null;
  readonly outcomeOn: string | null;
}

export type SickPayStep =
  /** To send, with the days worked out; `over` says which of them has passed. */
  | ({ readonly kind: 'send'; readonly over: 'safe' | 'latest' | null } & RefundDeadline)
  | { readonly kind: 'confirm' | 'refund' | 'done' };

export function nextStep(
  claim: Pick<SickPayClaim, 'firstDay' | 'kind'> & Partial<SickPayClaim>,
  today: string,
  holidays: DaysOff,
): SickPayStep {
  if ((claim.outcome ?? null) !== null) return { kind: 'done' };
  if ((claim.sentOn ?? null) !== null)
    return { kind: (claim.confirmedOn ?? null) === null ? 'confirm' : 'refund' };
  const deadline = refundDeadline(claim.firstDay, claim.kind, holidays);
  return {
    kind: 'send',
    over: today > deadline.latest ? 'latest' : today > deadline.safe ? 'safe' : null,
    ...deadline,
  };
}

/** Belgium's public holidays around a first sick day. */
export const holidaysAround = (firstDay: string): DaysOff => {
  const year = Number(firstDay.slice(0, 4));
  return new Map(
    [year, year + 1]
      .flatMap((one) => belgianPublicHolidays(one))
      .map(({ holiday, date }) => [date, holiday]),
  );
};

/** The first safe day among certificates still to send; null without any. */
export const firstSafeDay = (
  certificates: readonly Pick<SickPayClaim, 'firstDay' | 'kind'>[],
): string | null =>
  certificates
    .map(({ firstDay, kind }) => refundDeadline(firstDay, kind, holidaysAround(firstDay)).safe)
    .sort()[0] ?? null;

/**
 * Times a year without a certificate for the first day, since 1 January 2026 (Act of 3 July 1978,
 * art. 31, § 2/1); a company with fewer than 50 workers may depart from it. BC50's page tells what
 * the agreement itself still says.
 */
export const ONE_DAY_MOST = 2;
export const oneDayCount = (
  claims: readonly Pick<SickPayClaim, 'workerId' | 'firstDay' | 'kind'>[],
  workerId: string,
  year: string,
): number =>
  claims.filter(
    (claim) =>
      claim.workerId === workerId && claim.kind === 'one-day' && claim.firstDay.startsWith(year),
  ).length;
