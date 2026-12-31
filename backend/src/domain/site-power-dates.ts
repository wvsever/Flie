/**
 * How many dates of a site's power connection the weekly office e-mail counts (BC112, ADR 0247): the
 * lines the Overview shows, which the browser works out in `site-power-rules.ts`. The nightly run has
 * no browser, so the rules stand here too; `site-power-dates.test.ts` compares the two. The articles
 * are named in the browser's file. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { monthsLater } from './maintenance-dates';
import type { SiteRegion } from './sites';
import { addDays } from './timesheets';

const CLAIM_DAYS = 30;
/** Days before the yearly check from which it is named: a choice, no legal period. */
const CHECK_AHEAD = 30;

export interface DatedPower {
  readonly region: SiteRegion | null;
  readonly promisedOn: LocalDate | null;
  readonly connectedOn: LocalDate | null;
  readonly claimedOn: LocalDate | null;
  readonly checkedOn: LocalDate | null;
  readonly endedOn: LocalDate | null;
}

/** A late connection in Flanders that can still be claimed for, and a yearly check near or past. */
export function powerDatesDue(card: DatedPower, today: LocalDate): number {
  const { region, promisedOn, connectedOn, claimedOn, checkedOn, endedOn } = card;
  const claim =
    region === 'flanders' &&
    claimedOn === null &&
    promisedOn !== null &&
    connectedOn !== null &&
    connectedOn > promisedOn &&
    addDays(connectedOn, CLAIM_DAYS) >= today;
  const check =
    endedOn === null &&
    checkedOn !== null &&
    monthsLater(checkedOn, 12) <= addDays(today, CHECK_AHEAD);
  return Number(claim) + Number(check);
}
