import type { MaterialUnit } from '../api/models';
import { shiftDays } from '../shared/today';

/**
 * The careful last day to write to a carrier about damage (BC116, ADR 0225): the second day after
 * receipt for what could be seen or is missing, seven days without the day of receipt for the rest
 * (Economic Law Code, art. X.47). Transport by road follows the CMR convention, whose days are
 * longer or are no end of the claim, so a day that passed is never called too late. Not for goods on
 * the supplier's own lorry.
 */
export interface DeliveryDamage {
  readonly id: string;
  readonly version: number;
  readonly kind: 'visible' | 'hidden' | 'delay';
  readonly foundOn: string;
  readonly note: string | null;
  readonly broughtBy: 'carrier' | 'supplier' | null;
  readonly carrierName: string | null;
  readonly inspectionOffered: boolean;
  readonly sentOn: string | null;
  readonly hasImage: boolean;
  /** Photos added after the report, by id. */
  readonly photos: readonly string[];
  readonly orderId: string;
  readonly supplierName: string;
  readonly reference: string | null;
  readonly worksiteLabel: string;
  readonly deliveredOn: string;
  readonly noteNumber: string | null;
  readonly items: readonly {
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: MaterialUnit;
  }[];
}

export type LetterState =
  /** The rule for carriers does not apply. */
  | { readonly state: 'own-lorry' }
  /** The driver offered to look at the goods, which can weaken a claim for hidden damage. */
  | { readonly state: 'inspected' }
  | { readonly state: 'write' | 'passed'; readonly by: string }
  | { readonly state: 'sent' | 'sent-late'; readonly by: string; readonly sentOn: string };

export function letterState(
  damage: Pick<
    DeliveryDamage,
    'kind' | 'broughtBy' | 'inspectionOffered' | 'deliveredOn' | 'sentOn' | 'foundOn'
  >,
  today: string,
): LetterState {
  if (damage.broughtBy === 'supplier') return { state: 'own-lorry' };
  const by = shiftDays(damage.deliveredOn, damage.kind === 'visible' ? 2 : 7);
  if (damage.sentOn !== null)
    return { state: damage.sentOn > by ? 'sent-late' : 'sent', by, sentOn: damage.sentOn };
  if (damage.kind === 'hidden' && damage.inspectionOffered) return { state: 'inspected' };
  return { state: today > by || damage.foundOn > by ? 'passed' : 'write', by };
}
