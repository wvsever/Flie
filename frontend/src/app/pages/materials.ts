/**
 * Arranging a work order's material ledger for reading (E1, ADR 0026). The server keeps the
 * rows and checks every booking; totals, parsing what a person typed and the order of the lines
 * are the page's work.
 */
import type { Material, MaterialUnit } from '../api/models';

export const MATERIAL_UNITS: readonly MaterialUnit[] = [
  'piece',
  'metre',
  'square-metre',
  'cubic-metre',
  'kilogram',
  'tonne',
  'litre',
  'bag',
  'roll',
  'box',
  'pack',
];

/** The largest quantity the server takes, in thousandths of the unit. */
const MAX_THOUSANDTHS = 1_000_000_000;

/**
 * What a person typed as a quantity, in thousandths of the unit: "2", "2.5" or "2,5", with at
 * most three decimals, more than zero. Null when it is not such a number.
 */
export function parseQuantity(text: string): number | null {
  const match = /^(\d{1,7})(?:[.,](\d{1,3}))?$/.exec(text.trim());
  if (match === null) return null;
  const whole = Number(match[1]);
  const fraction = Number((match[2] ?? '').padEnd(3, '0'));
  const thousandths = whole * 1000 + fraction;
  return thousandths > 0 && thousandths <= MAX_THOUSANDTHS ? thousandths : null;
}

export interface MaterialTotal {
  readonly item: string;
  readonly unit: MaterialUnit;
  readonly quantityThousandths: number;
}

/**
 * Net quantity per item and unit, reversals included, in the order items were first booked.
 * Items are matched ignoring case; one fully reversed nets to zero and is left out.
 */
export function totals(rows: readonly Material[]): MaterialTotal[] {
  const byKey = new Map<string, MaterialTotal>();
  for (const row of rows) {
    const key = `${row.item.toLocaleLowerCase()}|${row.unit}`;
    const total = byKey.get(key);
    byKey.set(key, {
      item: total?.item ?? row.item,
      unit: row.unit,
      quantityThousandths: (total?.quantityThousandths ?? 0) + row.quantityThousandths,
    });
  }
  return [...byKey.values()].filter((total) => total.quantityThousandths !== 0);
}

/** The items already booked on the order, for suggestions as a person types. */
export function knownItems(rows: readonly Material[]): string[] {
  const seen = new Map<string, string>();
  for (const row of rows)
    if (!seen.has(row.item.toLocaleLowerCase())) seen.set(row.item.toLocaleLowerCase(), row.item);
  return [...seen.values()];
}

/** Whether the reader may undo a row: never a reversal or a reversed row; a worker only theirs. */
export function canReverse(row: Material, reviewer: boolean): boolean {
  return row.reversesId === null && row.reversedById === null && (reviewer || row.mine);
}
