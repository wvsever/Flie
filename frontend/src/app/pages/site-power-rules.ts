/**
 * What follows from a site's temporary electricity connection (BC112, ADR 0247): in Flanders the days
 * the operator is late against the agreed day, the last day to claim and the amount per day, and
 * everywhere the day of the next yearly check. Advice, from the texts named in the ADR (AI review, no
 * lawyer). Flie works out no total: the operator may show it could not prevent the delay.
 */
import type { SiteRegion } from '../api/models';
import type { LogPage, LogRecord } from './site-log-rules';
import { addYears } from './safety-rules';
import { shiftDays } from '../shared/today';

export const POWER_KINDS = ['temporary', 'other', 'study', 'dwelling'] as const;
export type PowerKind = (typeof POWER_KINDS)[number];
export interface PowerCard extends LogRecord {
  readonly kind: PowerKind | null;
  readonly reference: string | null;
  readonly askedOn: string | null;
  readonly promisedOn: string | null;
  readonly connectedOn: string | null;
  readonly claimedOn: string | null;
  readonly checkedOn: string | null;
  readonly report: string | null;
  readonly endAskedOn: string | null;
  readonly endedOn: string | null;
}
export interface PowerPage extends LogPage {
  readonly cards: readonly PowerCard[];
}

/** Euro per day of delay (Energy Decree, art. 4.1.11/3). */
export const DAY_AMOUNT: Readonly<Record<PowerKind, number>> = {
  temporary: 50,
  other: 50,
  study: 100,
  dwelling: 25,
};
/** Calendar days after the connection in which a claim is made (Energy Decision, art. 3.1.43). */
const CLAIM_DAYS = 30;

export interface PowerDelay {
  readonly days: number;
  /** Null while the connection is not there yet. */
  readonly claimBy: string | null;
  /** Null when the kind is not known. */
  readonly perDay: number | null;
}
/** The delay in Flanders against the agreed day; null without one, or on time, or elsewhere. */
export function powerDelay(
  card: Pick<PowerCard, 'kind' | 'promisedOn' | 'connectedOn'>,
  region: SiteRegion | null,
  today: string,
): PowerDelay | null {
  const { kind, promisedOn, connectedOn } = card;
  if (region !== 'flanders' || promisedOn === null) return null;
  const until = connectedOn ?? today;
  const days = Math.round((Date.parse(until) - Date.parse(promisedOn)) / 86_400_000);
  if (days <= 0) return null;
  return {
    days,
    claimBy: connectedOn === null ? null : shiftDays(connectedOn, CLAIM_DAYS),
    perDay: kind === null ? null : DAY_AMOUNT[kind],
  };
}

export const nextPowerCheck = (checkedOn: string): string => addYears(checkedOn, 1);
