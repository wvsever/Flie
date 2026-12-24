/**
 * Shifts planned while the customer can still withdraw, without a recorded request to start (BC79,
 * ADR 0145). The company may plan them: without the request, a customer who withdraws bears no cost
 * for that work (Economic Law Code, arts. VI.65, § 2, and VI.71, § 4, 1°). Pure functions.
 */
import { withdrawalEnd, type WithdrawalDays } from './contract-check-rules';

/** `GET /open-withdrawals`: signed contracts whose customer may still withdraw. */
export interface OpenWithdrawal extends WithdrawalDays {
  readonly quotationId: string;
  readonly projectLabel: string;
  readonly worksiteIds: readonly string[];
  readonly earlyStartAskedOn: string | null;
}

export interface EarlyShift {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

/** One line per contract and site, with the last day to withdraw and the days planned before it. */
export interface EarlyStart {
  readonly quotationId: string;
  readonly projectLabel: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly until: string;
  readonly days: readonly string[];
}

export function earlyStarts(
  contracts: readonly OpenWithdrawal[],
  shifts: readonly EarlyShift[],
): EarlyStart[] {
  return contracts.flatMap((contract) => {
    const until = withdrawalEnd(contract).date;
    const asked = contract.earlyStartAskedOn;
    const early = shifts.filter(
      ({ worksiteId, date }) =>
        contract.worksiteIds.includes(worksiteId) &&
        date >= contract.signedOn &&
        date <= until &&
        (asked === null || asked > date),
    );
    const sites = new Map(early.map((shift) => [shift.worksiteId, shift.worksiteLabel]));
    return [...sites].map(([worksiteId, worksiteLabel]) => ({
      quotationId: contract.quotationId,
      projectLabel: contract.projectLabel,
      worksiteId,
      worksiteLabel,
      until,
      days: [
        ...new Set(early.filter((s) => s.worksiteId === worksiteId).map((s) => s.date)),
      ].sort(),
    }));
  });
}
