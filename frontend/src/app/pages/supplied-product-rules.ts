/**
 * A product the company supplied that breaks down (BC95, ADR 0220): what follows from the days the
 * office typed. Flie never says that the guarantee applies. Pure functions.
 */
import { addMonths } from './maintenance-rules';

export const PRODUCT_TEXTS = [
  'product',
  'serial',
  'supplier',
  'orderReference',
  'deliveryNote',
] as const;
export const PRODUCT_DAYS = [
  'deliveredOn',
  'foundOn',
  'toldOn',
  'remedyOn',
  'earlierRepairOn',
] as const;
export const PRODUCT_CENTS = ['ownWorkCents', 'materialsCents'] as const;

export type SuppliedProduct = Readonly<
  Record<(typeof PRODUCT_TEXTS)[number], string | null> &
    Record<(typeof PRODUCT_DAYS)[number], string | null> &
    Record<(typeof PRODUCT_CENTS)[number], number | null>
> & {
  readonly buyer: 'private' | 'business' | null;
  readonly job: 'sale' | 'contracting' | null;
  readonly remedy: 'repair' | 'replacement' | null;
  readonly ownMinutes: number | null;
  readonly version: number;
};
export interface ProductOrder {
  readonly id: string;
  readonly supplier: string;
  readonly reference: string | null;
  readonly orderedOn: string;
  readonly items: string;
  readonly deliveryNote: string | null;
}
export interface ProductDevice {
  readonly id: string;
  readonly name: string;
  readonly serial: string | null;
}
export interface ProductMaterial {
  readonly id: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: string;
  /** Per unit, without VAT; null when no order in Flie has a price for it. */
  readonly priceCents: number | null;
}
export interface SuppliedProductPage {
  readonly enabled: boolean;
  readonly recorded: boolean;
  readonly reportedOn?: string;
  readonly supplier?: string | null;
  readonly supplierReference?: string | null;
  readonly description?: string;
  readonly product?: SuppliedProduct | null;
  readonly suggestions?: {
    readonly orders: readonly ProductOrder[];
    readonly devices: readonly ProductDevice[];
    readonly materials: readonly ProductMaterial[];
  };
}

/** Arts. 14 and 15 of the Act of 22 July 2026: the extra year, and telling the customer to choose. */
export const CHOICE_RULES_FROM = '2026-10-03';

export type ProductNote =
  | 'business'
  | 'contracting'
  | 'askBuyer'
  | 'askJob'
  | 'noDelivery'
  | 'twoYears'
  | 'reported'
  | 'reportedOne'
  | 'reportedSame'
  | 'noFound'
  | 'foundWithin'
  | 'foundAfter'
  | 'tell'
  | 'told'
  | 'noRemedyDay'
  | 'reportBy'
  | 'reportLate'
  | 'claimBy'
  | 'extended'
  | 'extendedIf'
  | 'extendedBefore'
  | 'repairBefore'
  | 'replacement'
  | 'soldBefore';
export interface ProductLine {
  readonly note: ProductNote;
  readonly date?: string;
  readonly days?: number;
  readonly warn?: boolean;
}

const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

/** What to show for the stored facts; the days only count if the job counts as a sale. */
export function productLines(product: SuppliedProduct, reportedOn: string): ProductLine[] {
  const { buyer, job, deliveredOn, foundOn, toldOn, remedy, remedyOn, earlierRepairOn } = product;
  if (buyer === 'business') return [{ note: 'business' }];
  if (job === 'contracting') return [{ note: 'contracting' }];
  const lines: ProductLine[] = [];
  if (buyer === null) lines.push({ note: 'askBuyer' });
  if (job === null) lines.push({ note: 'askJob' });
  if (lines.length > 0) return lines;

  if (deliveredOn === null) lines.push({ note: 'noDelivery', warn: true });
  else lines.push({ note: 'twoYears', date: addMonths(deliveredOn, 24) });
  if (foundOn === null) lines.push({ note: 'noFound' });
  else {
    const days = daysBetween(foundOn, reportedOn);
    lines.push({
      note: days === 0 ? 'reportedSame' : days === 1 ? 'reportedOne' : 'reported',
      days,
    });
    // Two months to report, one year to claim (art. 1649quater, §§ 2 and 3).
    const report = addMonths(foundOn, 2);
    lines.push(
      reportedOn <= report
        ? { note: 'reportBy', date: report }
        : { note: 'reportLate', date: report, warn: true },
      { note: 'claimBy', date: addMonths(foundOn, 12) },
    );
  }

  const yearBefore = earlierRepairOn !== null && earlierRepairOn >= CHOICE_RULES_FROM;
  const end = deliveredOn === null ? null : addMonths(deliveredOn, yearBefore ? 36 : 24);
  if (end !== null && foundOn !== null)
    lines.push(
      foundOn <= end
        ? { note: 'foundWithin', date: end }
        : { note: 'foundAfter', date: end, warn: true },
    );

  if (toldOn !== null) lines.push({ note: 'told', date: toldOn });
  else if (remedyOn === null || remedyOn >= CHOICE_RULES_FROM)
    lines.push({ note: 'tell', warn: true });

  const longer = deliveredOn === null ? null : addMonths(deliveredOn, 36);
  if (yearBefore) {
    if (longer !== null) lines.push({ note: 'extendedBefore', date: longer });
  } else if (remedy === 'repair') {
    if (remedyOn === null) lines.push({ note: 'noRemedyDay', warn: true });
    else if (remedyOn < CHOICE_RULES_FROM) lines.push({ note: 'repairBefore' });
    else if (longer !== null)
      // After the two years there is nothing left to extend, unless they stood still.
      lines.push({
        note: end !== null && foundOn !== null && foundOn > end ? 'extendedIf' : 'extended',
        date: longer,
      });
  } else if (remedy === 'replacement') lines.push({ note: 'replacement' });
  if (
    deliveredOn !== null &&
    deliveredOn < CHOICE_RULES_FROM &&
    lines.some(({ note }) => note.startsWith('extended'))
  )
    lines.push({ note: 'soldBefore' });
  return lines;
}

/** The customer's paper names the extra year only when nothing stored speaks against it. */
export function promisesYear(product: SuppliedProduct): boolean {
  const { deliveredOn, foundOn, earlierRepairOn } = product;
  return (
    deliveredOn !== null &&
    deliveredOn >= CHOICE_RULES_FROM &&
    earlierRepairOn === null &&
    (foundOn === null || foundOn <= addMonths(deliveredOn, 24))
  );
}

/** Hours as typed, such as 1.5 or 1,5, in whole minutes; null when that is no number of hours. */
export function minutesOf(typed: string): number | null {
  if (!/^\d{1,3}([.,]\d{1,2})?$/.test(typed)) return null;
  return Math.round(Number(typed.replace(',', '.')) * 60);
}
export const hoursText = (minutes: number): string => String(Math.round(minutes / 0.6) / 100);

/** What a line cost, without VAT; null without a price. */
export const materialCents = (line: ProductMaterial): number | null =>
  line.priceCents === null ? null : Math.round((line.quantityThousandths * line.priceCents) / 1000);
/** The lines with a price added up; null when none has one. */
export function materialsTotal(lines: readonly ProductMaterial[]): number | null {
  const known = lines.map(materialCents).filter((cents) => cents !== null);
  return known.length === 0 ? null : known.reduce((sum, cents) => sum + cents, 0);
}
