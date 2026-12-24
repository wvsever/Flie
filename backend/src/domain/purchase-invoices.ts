/**
 * A received invoice against its purchase order (BC13, ADR 0086 amendment): what was invoiced next
 * to what arrived, and the amount next to the order's prices. Pure functions, no I/O.
 */
import type { DeliveredLine, OrderLine } from './purchases';
import type { SupplierInvoiceKind } from './supplier-invoices';

export type InvoiceMatchState = 'open' | 'approved';

export interface MatchedDocument {
  readonly kind: SupplierInvoiceKind;
  readonly netCents: number;
  /** The quantities charged, or credited, per order line. */
  readonly lines: readonly DeliveredLine[];
}

export interface InvoiceComparison {
  /** Order lines of which more was invoiced, less what was credited, than arrived. */
  readonly lines: readonly {
    readonly orderLine: number;
    readonly invoicedThousandths: number;
    readonly receivedThousandths: number;
  }[];
  /** What this document's quantities cost at the order's prices; null while a price is missing. */
  readonly expectedCents: number | null;
  /** Whether the document asks another amount than that. */
  readonly amountDiffers: boolean;
}

const total = (lines: readonly DeliveredLine[], orderLine: number): number =>
  lines.reduce(
    (sum, line) => (line.orderLine === orderLine ? sum + line.quantityThousandths : sum),
    0,
  );

/**
 * Compares one document with its order. The quantities count every document of the order, so a
 * credit note for what never came settles the invoice that charged it. A cent per line may differ
 * by rounding.
 */
export function compareInvoice(
  document: MatchedDocument,
  others: readonly MatchedDocument[],
  order: { readonly lines: readonly OrderLine[] },
  delivered: readonly DeliveredLine[],
): InvoiceComparison {
  const lines =
    document.kind === 'credit-note'
      ? []
      : order.lines.flatMap((_, index) => {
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
  let expectedCents: number | null = 0;
  for (const line of document.lines) {
    const price = order.lines[line.orderLine - 1]?.unitPriceCents ?? null;
    expectedCents =
      expectedCents === null || price === null
        ? null
        : expectedCents + Math.round((line.quantityThousandths * price) / 1000);
  }
  return {
    lines,
    expectedCents,
    amountDiffers:
      expectedCents !== null && Math.abs(document.netCents - expectedCents) > document.lines.length,
  };
}

/** Whether approving needs a reason. */
export const invoiceDiffers = (comparison: InvoiceComparison): boolean =>
  comparison.lines.length > 0 || comparison.amountDiffers;

type Read<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly field: string; readonly reason: string };
type Body = Readonly<Record<string, unknown>>;

const readVersion = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

/** The order and quantities a person chose; version 0 for a document without an order yet. */
export function readInvoiceMatch(body: Body): Read<{
  readonly orderId: string;
  readonly version: number;
  readonly lines: readonly DeliveredLine[];
}> {
  const { orderId, version, lines } = body;
  if (typeof orderId !== 'string') return { ok: false, field: 'orderId', reason: 'required' };
  if (!readVersion(version)) return { ok: false, field: 'version', reason: 'integer' };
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
  return {
    ok: true,
    value: { orderId, version, lines: read.sort((a, b) => a.orderLine - b.orderLine) },
  };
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
