/**
 * Shifts planned while the customer can still withdraw, without a recorded request to start or
 * without a day for the withdrawal information (BC79, ADR 0145). The company may plan them: when
 * either is missing, a customer who withdraws bears no cost for that work (Economic Law Code, arts.
 * VI.65, § 2, and VI.71, § 4, 1°, a and b). While no day is recorded for the information, the customer
 * can withdraw for twelve months more (art. VI.68). Pure functions.
 */
import { longestWithdrawal, withdrawalEnd, type WithdrawalDays } from './contract-check-rules';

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

/** One line per contract, site and missing fact, with the last day to withdraw and the days planned before it. */
export interface EarlyStart {
  /**
   * What is not recorded; the request is named first. `never-informed`: the first period is over,
   * and only the missing information keeps the right to withdraw alive.
   */
  readonly missing: 'request' | 'information' | 'never-informed';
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
    const longest =
      contract.withdrawalInfoOn === null ? longestWithdrawal(contract.signedOn) : until;
    const open = shifts.filter(
      ({ worksiteId, date }) =>
        contract.worksiteIds.includes(worksiteId) && date >= contract.signedOn && date <= longest,
    );
    const early = open.filter(({ date }) => date <= until);
    const requested = ({ date }: EarlyShift): boolean => asked !== null && asked <= date;
    const lines = (missing: EarlyStart['missing'], days: readonly EarlyShift[]): EarlyStart[] => {
      const sites = new Map(days.map((shift) => [shift.worksiteId, shift.worksiteLabel]));
      return [...sites].map(([worksiteId, worksiteLabel]) => ({
        missing,
        quotationId: contract.quotationId,
        projectLabel: contract.projectLabel,
        worksiteId,
        worksiteLabel,
        until: missing === 'never-informed' ? longest : until,
        days: [
          ...new Set(days.filter((s) => s.worksiteId === worksiteId).map((s) => s.date)),
        ].sort(),
      }));
    };
    return [
      ...lines(
        'request',
        early.filter((shift) => !requested(shift)),
      ),
      ...lines('information', contract.withdrawalInfoOn === null ? early.filter(requested) : []),
      ...lines(
        'never-informed',
        open.filter(({ date }) => date > until),
      ),
    ];
  });
}
