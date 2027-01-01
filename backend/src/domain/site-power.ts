/**
 * The temporary electricity or water connection of a site (BC112, ADR 0247): asked, promised, connected,
 * checked and ended. The reader only keeps a card valid; the delay, the last day to claim and the
 * next yearly check are worked out in the browser, as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import type { SiteRegion } from './sites';
import { day, oneOf, pastDay, reading, refuse, text, type Body, type Read } from './record-fields';

/**
 * What decides the amount per day of delay in Flanders (Energy Decree, art. 4.1.11/3): a temporary
 * connection, another simple one, one with a detailed study, or a simple one of a dwelling.
 */
export const POWER_KINDS = ['temporary', 'other', 'study', 'dwelling'] as const;

export const SUPPLIES = ['electricity', 'water'] as const;
/** What only an electricity card holds: no rule about a water connection was read. */
const ELECTRICITY_ONLY = ['kind', 'claimedOn', 'checkedOn', 'report'] as const;

export interface SitePowerCard {
  readonly supply: (typeof SUPPLIES)[number];
  readonly kind: (typeof POWER_KINDS)[number] | null;
  readonly reference: string | null;
  readonly askedOn: LocalDate | null;
  /** The day agreed with the operator. */
  readonly promisedOn: LocalDate | null;
  readonly connectedOn: LocalDate | null;
  readonly claimedOn: LocalDate | null;
  readonly checkedOn: LocalDate | null;
  readonly report: string | null;
  readonly endAskedOn: LocalDate | null;
  readonly endedOn: LocalDate | null;
}

export const readSitePower = (body: Body, today: LocalDate): Read<SitePowerCard> =>
  reading(() => {
    const askedOn = pastDay(body, 'askedOn', today);
    const connectedOn = pastDay(body, 'connectedOn', today);
    const endedOn = pastDay(body, 'endedOn', today);
    if (askedOn !== null && connectedOn !== null && connectedOn < askedOn)
      refuse('connectedOn', 'order');
    if (endedOn !== null && connectedOn !== null && endedOn < connectedOn)
      refuse('endedOn', 'order');
    const card: SitePowerCard = {
      // A page from before the choice sends none.
      supply: oneOf(body, 'supply', SUPPLIES) ?? 'electricity',
      kind: oneOf(body, 'kind', POWER_KINDS),
      reference: text(body, 'reference', 80),
      askedOn,
      promisedOn: day(body, 'promisedOn'),
      connectedOn,
      claimedOn: pastDay(body, 'claimedOn', today),
      checkedOn: pastDay(body, 'checkedOn', today),
      report: text(body, 'report', 120),
      endAskedOn: pastDay(body, 'endAskedOn', today),
      endedOn,
    };
    if (card.supply === 'water')
      for (const field of ELECTRICITY_ONLY) if (card[field] !== null) refuse(field, 'not-allowed');
    return card;
  });

/** A card with a claim that can still be made or a yearly check that comes near; the browser counts. */
export interface OpenPower extends Pick<
  SitePowerCard,
  'kind' | 'promisedOn' | 'connectedOn' | 'claimedOn' | 'checkedOn' | 'endedOn'
> {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly region: SiteRegion | null;
}

/** A connection somebody uses or waits for that day, with the check of its installation. */
export interface ReadyPower {
  readonly worksiteId: string;
  /** Null where no check is recorded; the browser counts the year. */
  readonly checkedOn: LocalDate | null;
}
