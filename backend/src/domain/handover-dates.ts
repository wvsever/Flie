/**
 * What the weekly office e-mail counts of work that was handed over (ADR 0137): amounts held back
 * that need attention (BC68, ADR 0131) and maintenance contracts with a day near (BC76, ADR 0132),
 * as the Overview shows them. The browser works that out in `held-rules.ts` and `contract-rules.ts`;
 * the nightly run has no browser, so the rules that decide whether there is a line stand here too,
 * and `handover-dates.test.ts` compares the two. The articles are explained in the browser's files.
 * Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import type { HeldFields, ReleaseFields } from './held-amounts';
import { monthsLater } from './maintenance-dates';
import type { ContractFields } from './maintenance-contracts';
import { addDays } from './timesheets';

/** Days ahead the end of a guarantee, and a day of a contract, are counted. */
const HELD_DAYS = 60;
const CONTRACT_DAYS = 45;

export type DatedHeld = Pick<HeldFields, 'rule' | 'amountCents' | 'endsOn'> & {
  readonly provisionalOn: LocalDate | null;
  readonly finalOn: LocalDate | null;
  readonly releases: readonly ReleaseFields[];
};

/** Whether a half of a Breyne deposit can be asked back that nobody asked for. */
function canAsk({ amountCents, provisionalOn, finalOn, releases }: DatedHeld): boolean {
  const left = amountCents - releases.reduce((sum, release) => sum + release.amountCents, 0);
  const open = (part: ReleaseFields['part'], since: LocalDate | null): boolean =>
    since !== null && !releases.some((release) => release.part === part);
  // Half of a single cent is nothing at the provisional acceptance.
  return (
    left > 0 && ((open('provisional', provisionalOn) && amountCents > 1) || open('final', finalOn))
  );
}

/** A half to ask back, a release that is late, or an end that is near or passed. */
export function heldNeedsLook(held: DatedHeld, today: LocalDate): boolean {
  const back = held.releases
    .filter(({ releasedOn }) => releasedOn !== null)
    .reduce((sum, release) => sum + release.amountCents, 0);
  if (back >= held.amountCents) return false;
  if (held.endsOn !== null && held.endsOn <= addDays(today, HELD_DAYS)) return true;
  if (held.rule !== 'breyne') return false;
  return (
    canAsk(held) ||
    held.releases.some(
      ({ part, askedOn, releasedOn }) =>
        part !== 'other' && releasedOn === null && addDays(askedOn, 15) < today,
    )
  );
}

export type DatedContract = Pick<
  ContractFields,
  | 'customerKind'
  | 'startsOn'
  | 'endsOn'
  | 'renewalMonths'
  | 'objectBy'
  | 'remindedOn'
  | 'endedOn'
  | 'visitMonths'
> & {
  /** The latest visit planned from the contract, also when it is still to come. */
  readonly lastVisitOn: LocalDate | null;
};

/** The next day of a contract that renews by itself; null for another one. */
function renewalDay(contract: DatedContract, today: LocalDate): LocalDate | null {
  const { customerKind, startsOn, endsOn, renewalMonths, objectBy, remindedOn } = contract;
  if (renewalMonths === null || endsOn === null) return null;
  if (endsOn < today || objectBy === null || objectBy < today) return endsOn;
  const reminds = customerKind === 'consumer' && endsOn >= monthsLater(startsOn, 1);
  return reminds && remindedOn === null ? addDays(objectBy, -15) : objectBy;
}

/** The day by which the next visit is due; null when it is planned, not promised or unknown. */
function visitDay(contract: DatedContract, today: LocalDate): LocalDate | null {
  const { startsOn, endsOn, renewalMonths, visitMonths, lastVisitOn } = contract;
  if (visitMonths === null || (lastVisitOn !== null && lastVisitOn >= today)) return null;
  const on = monthsLater(lastVisitOn ?? startsOn, visitMonths);
  if (renewalMonths === null && endsOn !== null && (on > endsOn || today > endsOn)) return null;
  return lastVisitOn === null && on < today ? null : on;
}

/** How many days of a contract are near or passed: its renewal and its next visit. */
export function contractDaysDue(contract: DatedContract, today: LocalDate): number {
  if (contract.endedOn !== null) return 0;
  const until = addDays(today, CONTRACT_DAYS);
  return [renewalDay(contract, today), visitDay(contract, today)].filter(
    (day) => day !== null && day <= until,
  ).length;
}
