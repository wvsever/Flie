/**
 * What follows from a site's temporary electricity connection (BC112, ADR 0247): in Flanders the days
 * the operator is late against the agreed day, the last day to claim and the amount per day, and
 * everywhere the day of the next yearly check. Advice, from the texts named in the ADR (AI review, no
 * lawyer). Flie works out no total: the operator may show it could not prevent the delay.
 */
import type { SiteRegion } from '../api/models';
import { addYears } from './safety-rules';
import { shiftDays } from '../shared/today';

export const POWER_KINDS = ['temporary', 'other', 'study', 'dwelling'] as const;
export const SUPPLIES = ['electricity', 'water'] as const;
export type Supply = (typeof SUPPLIES)[number];
export type PowerKind = (typeof POWER_KINDS)[number];
/** What a card holds, apart from what every record of a site has (`site-power-models.ts`). */
export interface PowerFacts {
  readonly supply: Supply;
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

/**
 * The decree's base amounts in euro per day of delay (Energy Decree, art. 4.1.11/3). They are indexed
 * every year since 2015 (art. 4.1.11/2), so more is due; the index figures are not stored here.
 */
export const DAY_AMOUNT: Readonly<Record<PowerKind, number>> = {
  temporary: 50,
  other: 50,
  study: 100,
  dwelling: 25,
};
/** Calendar days after the connection in which a claim is made (Energy Decision, art. 3.1.43). */
const CLAIM_DAYS = 30;
/** Calendar days after a complete claim in which the operator pays (the same article, § 4). */
const PAY_DAYS = 60;

export interface PowerDelay {
  readonly days: number;
  /** Null while the connection is not there yet. */
  readonly claimBy: string | null;
  /** Null when the kind is not known. */
  readonly perDay: number | null;
}
/** The delay in Flanders against the agreed day; null without one, or on time, or elsewhere. */
export function powerDelay(
  card: Pick<PowerFacts, 'kind' | 'promisedOn' | 'connectedOn'>,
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

/** In Flanders the last day to claim, for a connection without an agreed day to count a delay from. */
export const claimWithoutDay = (
  card: Pick<PowerFacts, 'promisedOn' | 'connectedOn' | 'claimedOn'>,
  region: SiteRegion | null,
): string | null =>
  region === 'flanders' &&
  card.promisedOn === null &&
  card.claimedOn === null &&
  card.connectedOn !== null
    ? shiftDays(card.connectedOn, CLAIM_DAYS)
    : null;

/** Whether a claim can still be made for this delay. */
export const mayClaim = (
  card: Pick<PowerFacts, 'kind' | 'promisedOn' | 'connectedOn' | 'claimedOn'>,
  region: SiteRegion | null,
  today: string,
): boolean => {
  const claimBy = powerDelay(card, region, today)?.claimBy ?? null;
  return card.claimedOn === null && claimBy !== null && claimBy >= today;
};

/** In Flanders the day by which the operator pays a complete claim. */
export const claimPaidBy = (
  card: Pick<PowerFacts, 'claimedOn'>,
  region: SiteRegion | null,
): string | null =>
  region === 'flanders' && card.claimedOn !== null ? shiftDays(card.claimedOn, PAY_DAYS) : null;

export const nextPowerCheck = (checkedOn: string): string => addYears(checkedOn, 1);

/** Days before the yearly check from which the Overview asks for it. */
const CHECK_AHEAD_DAYS = 30;
export type PowerLine =
  | { readonly asked: 'claim'; readonly day: string; readonly days: number }
  | { readonly asked: 'check' | 'checkPast'; readonly day: string };

/** What the Overview says about one card: a claim that is lost after a day, and the yearly check. */
export function powerLines(
  card: Pick<
    PowerFacts,
    'kind' | 'promisedOn' | 'connectedOn' | 'claimedOn' | 'checkedOn' | 'endedOn'
  >,
  region: SiteRegion | null,
  today: string,
): PowerLine[] {
  const delay = powerDelay(card, region, today);
  const next =
    card.checkedOn === null || card.endedOn !== null ? null : nextPowerCheck(card.checkedOn);
  return [
    ...(delay !== null && delay.claimBy !== null && mayClaim(card, region, today)
      ? [{ asked: 'claim' as const, day: delay.claimBy, days: delay.days }]
      : []),
    ...(next !== null && shiftDays(next, -CHECK_AHEAD_DAYS) <= today
      ? [{ asked: next < today ? ('checkPast' as const) : ('check' as const), day: next }]
      : []),
  ];
}
