import type { BillableSources } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { parseCents, parseMinutes, unbilledMinutes } from './invoice-rules';

/** An invoice holds at most this many lines; the server refuses more (`MAX_LINES`). */
export const MAX_INVOICE_LINES = 200;

export type OpenWeek = BillableSources['weeks'][number];
export type OpenMaterial = BillableSources['materials'][number];
export type OpenOrder = BillableSources['workOrders'][number];

export const weekKey = (week: OpenWeek): string => `week/${week.workerId}/${week.weekStart}`;
export const materialKey = (material: OpenMaterial): string => `material/${material.id}`;
export const orderKey = (order: OpenOrder): string => `order/${order.id}`;

export interface SeveralLine {
  /** The field it came from. */
  readonly key: string;
  readonly body: Record<string, unknown>;
}

export interface Filled {
  readonly weeks: readonly OpenWeek[];
  readonly materials: readonly OpenMaterial[];
  readonly orders: readonly OpenOrder[];
  /** What the office typed, by field: hours for a week, a price for the rest. */
  readonly typed: ReadonlyMap<string, string>;
  readonly rate: string;
  readonly taxCodeId: string;
  /** Lines already on the draft. */
  readonly existing: number;
  readonly describeWeek: (weekStart: string) => string;
}

/**
 * The invoice lines for what is filled in (BC96, ADR 0227): an empty field adds nothing, and no
 * price is ever proposed. A refusal is a message key with the field to correct.
 */
export function severalLines(
  filled: Filled,
): readonly SeveralLine[] | { readonly refused: MessageKey; readonly field: string } {
  const value = (key: string): string => (filled.typed.get(key) ?? '').trim();
  const lines: SeveralLine[] = [];
  const { taxCodeId } = filled;
  const rate = parseCents(filled.rate);
  for (const week of filled.weeks) {
    const key = weekKey(week);
    if (value(key) === '') continue;
    const minutes = parseMinutes(value(key));
    if (minutes === null) return { refused: 'invoices.hoursWrong', field: key };
    if (minutes > unbilledMinutes(week))
      return { refused: 'invoices.refused.over-cap', field: key };
    if (rate === null) return { refused: 'invoices.priceWrong', field: 'rate' };
    lines.push({
      key,
      body: {
        kind: 'labour',
        workerId: week.workerId,
        week: week.weekStart,
        minutes,
        unitPriceCents: rate,
        taxCodeId,
        description: filled.describeWeek(week.weekStart),
      },
    });
  }
  for (const material of filled.materials) {
    const key = materialKey(material);
    if (value(key) === '') continue;
    const unitPriceCents = parseCents(value(key));
    if (unitPriceCents === null) return { refused: 'invoices.priceWrong', field: key };
    lines.push({
      key,
      body: { kind: 'material', bookingId: material.id, unitPriceCents, taxCodeId },
    });
  }
  for (const order of filled.orders) {
    const key = orderKey(order);
    if (value(key) === '') continue;
    const unitPriceCents = parseCents(value(key));
    if (unitPriceCents === null) return { refused: 'invoices.priceWrong', field: key };
    lines.push({
      key,
      body: {
        kind: 'fixed',
        description: order.title,
        quantityThousandths: 1000,
        unit: 'lump-sum',
        unitPriceCents,
        taxCodeId,
        workOrderId: order.id,
      },
    });
  }
  if (lines.length === 0) return { refused: 'invoiceSeveral.nothing', field: '' };
  if (taxCodeId === '') return { refused: 'invoices.taxNeeded', field: 'tax' };
  if (filled.existing + lines.length > MAX_INVOICE_LINES)
    return { refused: 'invoices.refused.too-many-lines', field: '' };
  return lines;
}
