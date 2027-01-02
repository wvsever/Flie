/**
 * Letters that claim a worker's wage (BC82, ADR 0250), arranged in the browser. The last day for the
 * declaration is the same estimate as for a claim on a company (ADR 0158). Pure functions.
 */
import { declareBy } from './payment-hold-rules';

/** One record of `/wage-claims`, without its id. */
export interface WageClaim {
  readonly workerId: string;
  readonly receivedOn: string;
  readonly declaredOn: string | null;
  readonly payrollOn: string | null;
  readonly closedOn: string | null;
}

export const claimDeclareBy = ({ receivedOn }: Pick<WageClaim, 'receivedOn'>): string =>
  declareBy({ kind: 'hold', receivedOn }) ?? receivedOn;

/** What a claim that still runs asks of the office. */
export interface ClaimSteps {
  /** Null once declared, or once the claim ended. */
  readonly declareBy: string | null;
  readonly late: boolean;
  readonly tellPayroll: boolean;
  /** Claims of the same worker that run too and came before, or the same day. */
  readonly earlier: number;
}

export function claimSteps<C extends WageClaim>(
  claim: C,
  claims: readonly C[],
  today: string,
): ClaimSteps {
  const runs = claim.closedOn === null;
  const by = runs && claim.declaredOn === null ? claimDeclareBy(claim) : null;
  return {
    declareBy: by,
    late: by !== null && by < today,
    tellPayroll: runs && claim.payrollOn === null,
    earlier: runs ? earlierWageClaims(claim, claims).length : 0,
  };
}

/** Claims of the same worker that run too and came before this one, or the same day. */
export const earlierWageClaims = <C extends WageClaim>(claim: C, claims: readonly C[]): C[] =>
  claims.filter(
    (other) =>
      other !== claim &&
      other.workerId === claim.workerId &&
      other.closedOn === null &&
      other.receivedOn <= claim.receivedOn,
  );

/** Claims that run first, the oldest of them on top; then the ended ones, the newest on top. */
export const claimOrder = (a: WageClaim, b: WageClaim): number =>
  a.closedOn === null || b.closedOn === null
    ? Number(a.closedOn !== null) - Number(b.closedOn !== null) ||
      a.receivedOn.localeCompare(b.receivedOn)
    : b.closedOn.localeCompare(a.closedOn);
