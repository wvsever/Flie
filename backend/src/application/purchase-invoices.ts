/**
 * Matching a received invoice to its purchase order (BC13, ADR 0086 amendment), for administrators
 * only, as supplier invoices are. A person chooses the orders and the quantities; the server
 * compares them with what arrived and with the orders' prices. A document stays unapproved until a
 * person approves it, with a reason when something differs. Flie pays and books nothing with it.
 */
import {
  compareInvoice,
  invoiceDiffers,
  readInvoiceApproval,
  readInvoiceMatch,
  type ChosenOrder,
  type Excess,
  type InvoiceMatchState,
} from '../domain/purchase-invoices';
import { isPurchaseId, type DeliveredLine } from '../domain/purchases';
import { hasPermission } from '../domain/roles';
import type { SupplierInvoice, SupplierInvoiceKind } from '../domain/supplier-invoices';
import type { Actor } from './identity-ports';
import { purchaseOrderView, type PurchaseOrderView, type PurchaseStore } from './purchases';
import { fail, ok, type Result } from './result';
import type { SupplierInvoiceStore } from './supplier-invoices';

/** One invoice or credit note, with what it charges on one of its orders. */
export interface OrderInvoice {
  readonly invoiceId: string;
  readonly orderId: string;
  readonly kind: SupplierInvoiceKind;
  readonly number: string;
  readonly issuedOn: string;
  readonly netCents: number;
  readonly state: InvoiceMatchState;
  readonly reason: string | null;
  readonly approvedByName: string | null;
  readonly approvedAt: string | null;
  readonly version: number;
  readonly lines: readonly DeliveredLine[];
}

export interface PurchaseInvoiceStore {
  /** The documents matched to these orders, oldest first. */
  ofOrders(orderIds: readonly string[]): Promise<OrderInvoice[]>;
  /** The document on each of its orders, the first chosen order first; empty without one. */
  match(invoiceId: string): Promise<OrderInvoice[]>;
  /** Sets the orders and quantities and opens it again; false when the version is another. */
  save(
    match: {
      readonly invoiceId: string;
      readonly orders: readonly ChosenOrder[];
    },
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  decide(
    invoiceId: string,
    version: number,
    to: InvoiceMatchState,
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** Takes the document off its orders; false when the version is another. */
  clear(invoiceId: string, version: number, actorId: string, at: string): Promise<boolean>;
}

export interface PurchaseInvoiceDeps {
  readonly purchaseInvoices: PurchaseInvoiceStore;
  readonly supplierInvoices: Pick<SupplierInvoiceStore, 'get'>;
  readonly purchases: Pick<PurchaseStore, 'getOrders'>;
  readonly clock: { now(): string };
}

export interface InvoiceMatchView {
  readonly invoice: SupplierInvoice;
  /** The state of the whole document; null until a person chose an order. */
  readonly match: Pick<
    OrderInvoice,
    'state' | 'reason' | 'approvedByName' | 'approvedAt' | 'version'
  > | null;
  readonly orders: readonly {
    readonly order: PurchaseOrderView;
    /** What this document charges on it. */
    readonly lines: readonly DeliveredLine[];
    /** Lines of which more was invoiced in all than arrived. */
    readonly excess: readonly Excess[];
    /** The order's other documents. */
    readonly others: readonly OrderInvoice[];
  }[];
  /** The amount against the prices of all its orders. */
  readonly amount: {
    readonly expectedCents: number | null;
    readonly differs: boolean;
  } | null;
  /** Whether approving it now needs a reason. */
  readonly needsReason: boolean;
}

const asBody = (raw: unknown): Readonly<Record<string, unknown>> =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : {};

async function documentFor(
  deps: PurchaseInvoiceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ actor: Actor; invoice: SupplierInvoice }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const invoice = isPurchaseId(id) ? await deps.supplierInvoices.get(id) : null;
  return invoice === null ? fail({ kind: 'not-found' }) : ok({ actor, invoice });
}

async function viewOf(
  deps: PurchaseInvoiceDeps,
  actor: Actor,
  invoice: SupplierInvoice,
): Promise<InvoiceMatchView> {
  const nothing = { invoice, match: null, orders: [], amount: null, needsReason: false };
  const matches = await deps.purchaseInvoices.match(invoice.id);
  const [head] = matches;
  if (head === undefined) return nothing;
  const ids = matches.map((each) => each.orderId);
  const [found, documents] = await Promise.all([
    deps.purchases.getOrders(ids),
    deps.purchaseInvoices.ofOrders(ids),
  ]);
  const parts = matches.flatMap(({ orderId, lines }) => {
    const order = found.find((each) => each.id === orderId);
    if (order === undefined) return [];
    const delivered = order.deliveries.flatMap((delivery) =>
      delivery.state === 'recorded' ? delivery.lines : [],
    );
    const others = documents.filter(
      (each) => each.orderId === orderId && each.invoiceId !== invoice.id,
    );
    return [{ lines, order, delivered, others }];
  });
  if (parts.length === 0) return nothing;
  const comparison = compareInvoice(invoice, parts);
  const { state, reason, approvedByName, approvedAt, version } = head;
  return {
    invoice,
    match: { state, reason, approvedByName, approvedAt, version },
    orders: parts.map(({ lines, order, others }, index) => ({
      order: purchaseOrderView(order, actor, true),
      lines,
      excess: comparison.excess[index] ?? [],
      others,
    })),
    amount: { expectedCents: comparison.expectedCents, differs: comparison.amountDiffers },
    needsReason: invoiceDiffers(comparison),
  };
}

export async function readInvoiceOrder(
  deps: PurchaseInvoiceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<InvoiceMatchView>> {
  const found = await documentFor(deps, actor, id);
  return found.ok ? ok(await viewOf(deps, found.value.actor, found.value.invoice)) : found;
}

/** The same orders, in any order, with the same quantities. */
const sameOrders = (a: readonly ChosenOrder[], b: readonly ChosenOrder[]): boolean =>
  a.length === b.length &&
  a.every((one) =>
    b.some((other) => other.orderId === one.orderId && sameLines(one.lines, other.lines)),
  );

const sameLines = (a: readonly DeliveredLine[], b: readonly DeliveredLine[]): boolean =>
  a.length === b.length &&
  a.every(
    (line, index) =>
      line.orderLine === b[index]?.orderLine &&
      line.quantityThousandths === b[index].quantityThousandths,
  );

/** Chooses the orders and what was invoiced of each line. A change opens an approved document again. */
export async function matchInvoice(
  deps: PurchaseInvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<InvoiceMatchView>> {
  const found = await documentFor(deps, actor, id);
  if (!found.ok) return found;
  const { actor: admin, invoice } = found.value;
  const read = readInvoiceMatch(asBody(raw));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { version, orders } = read.value;
  const ids = orders.map(({ orderId }) => orderId);
  const known = ids.every(isPurchaseId) ? await deps.purchases.getOrders(ids) : [];
  for (const { orderId, lines } of orders) {
    const order = known.find((each) => each.id === orderId);
    if (order === undefined || order.state === 'cancelled')
      return fail({ kind: 'invalid', field: 'orderId', reason: 'unknown' });
    if (lines.some((line) => line.orderLine > order.lines.length))
      return fail({ kind: 'invalid', field: 'lines', reason: 'order-line' });
  }
  const current = await deps.purchaseInvoices.match(id);
  const [head] = current;
  const replay =
    head?.version === version + 1 && head.state === 'open' && sameOrders(current, orders);
  if (!replay) {
    if ((head?.version ?? 0) !== version)
      return fail({ kind: 'conflict', reason: 'version-mismatch' });
    const at = new Date(deps.clock.now()).toISOString();
    const match = { invoiceId: id, orders };
    if (!(await deps.purchaseInvoices.save(match, version, admin.userId, at)))
      return fail({ kind: 'conflict', reason: 'version-mismatch' });
  }
  return ok(await viewOf(deps, admin, invoice));
}

/** Approves the document, or takes the approval back. A difference needs a reason. */
export async function decideInvoice(
  deps: PurchaseInvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<InvoiceMatchView>> {
  const found = await documentFor(deps, actor, id);
  if (!found.ok) return found;
  const { actor: admin, invoice } = found.value;
  const read = readInvoiceApproval(asBody(raw));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { action, version, reason } = read.value;
  const view = await viewOf(deps, admin, invoice);
  if (view.match === null) return fail({ kind: 'conflict', reason: 'no-order' });
  const to = action === 'approve' ? 'approved' : 'open';
  if (view.match.version === version + 1 && view.match.state === to && view.match.reason === reason)
    return ok(view);
  if (view.match.version !== version || view.match.state === to)
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (action === 'approve' && reason === null && view.needsReason)
    return fail({ kind: 'invalid', field: 'reason', reason: 'differs' });
  const at = new Date(deps.clock.now()).toISOString();
  if (!(await deps.purchaseInvoices.decide(id, version, to, reason, admin.userId, at)))
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return ok(await viewOf(deps, admin, invoice));
}

/** Takes the document off its orders, for one matched to the wrong order. */
export async function clearInvoiceOrder(
  deps: PurchaseInvoiceDeps,
  actor: Actor | null,
  id: string,
  version: number,
): Promise<Result<InvoiceMatchView>> {
  const found = await documentFor(deps, actor, id);
  if (!found.ok) return found;
  const { actor: admin, invoice } = found.value;
  if ((await deps.purchaseInvoices.match(id)).length > 0) {
    const at = new Date(deps.clock.now()).toISOString();
    if (!(await deps.purchaseInvoices.clear(id, version, admin.userId, at)))
      return fail({ kind: 'conflict', reason: 'version-mismatch' });
  }
  return ok(await viewOf(deps, admin, invoice));
}
