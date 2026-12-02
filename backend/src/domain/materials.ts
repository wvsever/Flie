/**
 * Materials booked on a work order (E1, ADR 0026): an append-only ledger. A booking is a
 * positive quantity of one item in one unit; a mistake is undone by a reversal row with the
 * opposite quantity, never by editing. Quantities are whole thousandths of the unit. Pure
 * functions, no I/O.
 */
export const MATERIAL_UNITS = [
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
] as const;
export type MaterialUnit = (typeof MATERIAL_UNITS)[number];

export const ITEM_MAX = 80;
/**
 * Rows per order, bookings and reversals together, unless the installation sets
 * MATERIAL_ROWS_PER_ORDER. The default keeps the nightly retention run within the free tier's
 * row guard; a company on a paid plan may raise it.
 */
export const MATERIAL_ROWS_PER_ORDER = 40;

/** A whole-number setting from the installation, within bounds; the default otherwise. */
export function countSetting(raw: string | undefined, fallback: number, max = 1000): number {
  if (raw === undefined || !/^\d{1,4}$/.test(raw.trim())) return fallback;
  const value = Number(raw.trim());
  return value >= 1 && value <= max ? value : fallback;
}
/** 1,000,000 units, in thousandths. */
export const QUANTITY_MAX_THOUSANDTHS = 1_000_000_000;

export interface MaterialRow {
  readonly id: string;
  readonly workOrderId: string;
  readonly item: string;
  /** Positive for a booking, negative for a reversal. */
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
  /** The row this one reverses; null for a booking. */
  readonly reversesId: string | null;
  readonly bookedBy: string;
  readonly bookedAt: string;
}

export function isMaterialUnit(value: unknown): value is MaterialUnit {
  return typeof value === 'string' && (MATERIAL_UNITS as readonly string[]).includes(value);
}

/** Material is booked on work being done or done, never before it starts or once accepted. */
export function acceptsMaterial(state: string): boolean {
  return state === 'in-progress' || state === 'completed';
}

export type Booking =
  | {
      readonly kind: 'booking';
      readonly item: string;
      readonly quantityThousandths: number;
      readonly unit: MaterialUnit;
    }
  | { readonly kind: 'reversal'; readonly reverses: string };

export type BookingProblem = { readonly field: string; readonly reason: string };

/** Reads what a request asks to book; the item is trimmed and its inner spaces collapsed. */
export function readBooking(body: Readonly<Record<string, unknown>>): Booking | BookingProblem {
  const reverses = body['reverses'];
  if (reverses !== undefined && reverses !== null) {
    if (typeof reverses !== 'string') return { field: 'reverses', reason: 'required' };
    return { kind: 'reversal', reverses };
  }
  const rawItem = body['item'];
  const item = typeof rawItem === 'string' ? rawItem.trim().replace(/\s+/g, ' ') : '';
  if (item === '' || item.length > ITEM_MAX) return { field: 'item', reason: 'required' };
  const quantity = body['quantityThousandths'];
  if (
    typeof quantity !== 'number' ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1 ||
    quantity > QUANTITY_MAX_THOUSANDTHS
  )
    return { field: 'quantityThousandths', reason: 'range' };
  const unit = body['unit'];
  if (!isMaterialUnit(unit)) return { field: 'unit', reason: 'unknown-unit' };
  return { kind: 'booking', item, quantityThousandths: quantity, unit };
}

/** Why a row cannot be reversed, or null when it can. */
export function reversalProblem(
  target: MaterialRow,
  rows: readonly MaterialRow[],
): 'not-reversible' | 'already-reversed' | null {
  if (target.reversesId !== null) return 'not-reversible';
  return rows.some((row) => row.reversesId === target.id) ? 'already-reversed' : null;
}

/** True when a stored row is what a repeated request asks for. */
export function sameBooking(stored: MaterialRow, wanted: MaterialRow): boolean {
  return (
    stored.workOrderId === wanted.workOrderId &&
    stored.bookedBy === wanted.bookedBy &&
    stored.item === wanted.item &&
    stored.quantityThousandths === wanted.quantityThousandths &&
    stored.unit === wanted.unit &&
    stored.reversesId === wanted.reversesId
  );
}
