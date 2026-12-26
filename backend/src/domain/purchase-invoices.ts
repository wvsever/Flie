/**
 * A received invoice against its purchase order (BC13, ADR 0086 amendment): what was invoiced next
 * to what arrived, and the amount next to the order's prices. Pure functions, no I/O.
 */
import type { DeliveredLine, OrderLine } from './purchases';
import type { SupplierInvoiceKind } from './supplier-invoices';

export type InvoiceMatchState = 'open' | 'approved';

/** What one document charges, or credits, on one order. */
export interface OrderPart {
  readonly kind: SupplierInvoiceKind;
  readonly lines: readonly DeliveredLine[];
}
/** An order of the document, with the order's other documents and what arrived. */
export interface ComparedPart {
  readonly lines: readonly DeliveredLine[];
  readonly others: readonly OrderPart[];
  readonly order: { readonly lines: readonly OrderLine[] };
  readonly delivered: readonly DeliveredLine[];
}

export interface Excess {
  readonly orderLine: number;
  readonly invoicedThousandths: number;
  readonly receivedThousandths: number;
}
export interface InvoiceComparison {
  /** Per order: the lines of which more was invoiced, less what was credited, than arrived. */
  readonly excess: readonly (readonly Excess[])[];
  /** What the document's quantities cost at its orders' prices; null while a price is missing. */
  readonly expectedCents: number | null;
  /** Whether the document asks another amount than that. */
  readonly amountDiffers: boolean;
}

const total = (lines: readonly DeliveredLine[], orderLine: number): number =>
  lines.reduce(
    (sum, line) => (line.orderLine === orderLine ? sum + line.quantityThousandths : sum),
    0,
  );

function excessOf(document: OrderPart, { others, order, delivered }: ComparedPart): Excess[] {
  if (document.kind === 'credit-note') return [];
  return order.lines.flatMap((_, index) => {
    const orderLine = index + 1;
    if (total(document.lines, orderLine) === 0) return [];
    const invoicedThousandths = [document, ...others].reduce(
      (sum, each) => sum + (each.kind === 'invoice' ? 1 : -1) * total(each.lines, orderLine),
      0,
    );
    const receivedThousandths = total(delivered, orderLine);
    return invoicedThousandths > receivedThousandths
      ? [{ orderLine, invoicedThousandths, receivedThousandths }]
      : [];
  });
}

/**
 * Compares one document with its orders. The quantities count every document of an order, so a
 * credit note for what never came settles the invoice that charged it. The amount is one for the
 * whole document, so it is compared with all its orders together. A cent per line may differ by
 * rounding.
 */
export function compareInvoice(
  document: { readonly kind: SupplierInvoiceKind; readonly netCents: number },
  parts: readonly ComparedPart[],
): InvoiceComparison {
  let expectedCents: number | null = 0;
  let count = 0;
  for (const { lines, order } of parts)
    for (const line of lines) {
      const price = order.lines[line.orderLine - 1]?.unitPriceCents ?? null;
      expectedCents =
        expectedCents === null || price === null
          ? null
          : expectedCents + Math.round((line.quantityThousandths * price) / 1000);
      count += 1;
    }
  return {
    excess: parts.map((part) => excessOf({ kind: document.kind, lines: part.lines }, part)),
    expectedCents,
    amountDiffers: expectedCents !== null && Math.abs(document.netCents - expectedCents) > count,
  };
}

/** Whether approving needs a reason. */
export const invoiceDiffers = (comparison: InvoiceComparison): boolean =>
  comparison.excess.some((lines) => lines.length > 0) || comparison.amountDiffers;

type Read<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly field: string; readonly reason: string };
type Body = Readonly<Record<string, unknown>>;

const readVersion = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

export const ORDERS_PER_INVOICE = 20;

export interface ChosenOrder {
  readonly orderId: string;
  readonly lines: readonly DeliveredLine[];
}

function readLines(lines: unknown): Read<readonly DeliveredLine[]> {
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > 30)
    return { ok: false, field: 'lines', reason: 'count' };
  const read: DeliveredLine[] = [];
  for (const raw of lines as unknown[]) {
    const line = (typeof raw === 'object' && raw !== null ? raw : {}) as Body;
    const { orderLine, quantityThousandths } = line;
    if (
      typeof orderLine !== 'number' ||
      !Number.isSafeInteger(orderLine) ||
      orderLine < 1 ||
      read.some((each) => each.orderLine === orderLine)
    )
      return { ok: false, field: 'lines', reason: 'order-line' };
    if (
      typeof quantityThousandths !== 'number' ||
      !Number.isSafeInteger(quantityThousandths) ||
      quantityThousandths < 1 ||
      quantityThousandths > 1_000_000_000
    )
      return { ok: false, field: 'lines', reason: 'quantity' };
    read.push({ orderLine, quantityThousandths });
  }
  return { ok: true, value: read.sort((a, b) => a.orderLine - b.orderLine) };
}

/** The orders and quantities a person chose; version 0 for a document without an order yet. */
export function readInvoiceMatch(body: Body): Read<{
  readonly version: number;
  readonly orders: readonly ChosenOrder[];
}> {
  const { version, orders } = body;
  if (!readVersion(version)) return { ok: false, field: 'version', reason: 'integer' };
  if (!Array.isArray(orders) || orders.length < 1 || orders.length > ORDERS_PER_INVOICE)
    return { ok: false, field: 'orders', reason: 'count' };
  const read: ChosenOrder[] = [];
  for (const raw of orders as unknown[]) {
    const { orderId, lines } = (typeof raw === 'object' && raw !== null ? raw : {}) as Body;
    if (typeof orderId !== 'string') return { ok: false, field: 'orderId', reason: 'required' };
    if (read.some((each) => each.orderId === orderId))
      return { ok: false, field: 'orderId', reason: 'duplicate' };
    const found = readLines(lines);
    if (!found.ok) return found;
    read.push({ orderId, lines: found.value });
  }
  return { ok: true, value: { version, orders: read } };
}

export function readInvoiceApproval(body: Body): Read<{
  readonly action: 'approve' | 'reopen';
  readonly version: number;
  readonly reason: string | null;
}> {
  const { action, version } = body;
  if (action !== 'approve' && action !== 'reopen')
    return { ok: false, field: 'action', reason: 'unknown' };
  if (!readVersion(version)) return { ok: false, field: 'version', reason: 'integer' };
  const text = body['reason'] ?? null;
  if (text !== null && typeof text !== 'string')
    return { ok: false, field: 'reason', reason: 'text' };
  const reason = action === 'reopen' ? null : text?.trim().replace(/\s+/g, ' ') || null;
  if (reason !== null && reason.length > 300)
    return { ok: false, field: 'reason', reason: 'length' };
  return { ok: true, value: { action, version, reason } };
}
