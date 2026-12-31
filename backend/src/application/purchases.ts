/**
 * Purchase requests, orders and deliveries (BC13, ADR 0086). A supervisor asks for material for a
 * site they supervise today; an administrator orders it from a supplier; a worker of the site, its
 * supervisor or an administrator records what arrived, with a photo of the delivery note. The
 * browser chooses every id, so a resend from a phone is a replay, counted once.
 *
 * Prices leave the server for administrators only: `orderView` removes them for anyone else. The
 * photo is handled as an expense receipt's is (ADR 0037): checked from its bytes, stored privately
 * under a random key, in the same storage budget. Another site's or person's id is not-found.
 */
import { isLocalDate, startOfLocalDay, type LocalDate } from '../domain/dates';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  RESERVATION_TTL_MS,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import {
  isPurchaseId,
  noteKey,
  readDelivery,
  readPurchaseDecision,
  readPurchaseOrder,
  readPurchaseRequest,
  readWithdrawal,
  type DeliveredLine,
  type DeliveryInput,
  type DeliveryState,
  type OrderLine,
  type OrderState,
  type PurchaseLine,
  type RequestState,
} from '../domain/purchases';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoDeps } from './photos';
import type { StoredObject } from './ports';
import type { OrderInvoice, PurchaseInvoiceStore } from './purchase-invoices';
import type { RetentionStore } from './retention-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import { visibleOrder } from './work-orders';

export interface PurchaseRequestRow {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly neededOn: LocalDate | null;
  readonly note: string | null;
  readonly requestSha256: string;
  readonly state: RequestState;
  readonly requestedBy: string;
  readonly requestedByName: string;
  readonly requestedAt: string;
  readonly reason: string | null;
  readonly decidedBy: string | null;
  readonly decidedByName: string | null;
  readonly decidedAt: string | null;
  readonly version: number;
  readonly lines: readonly PurchaseLine[];
}

export interface DeliveryRow {
  readonly id: string;
  readonly orderId: string;
  readonly deliveredOn: LocalDate;
  readonly noteNumber: string | null;
  readonly note: string | null;
  readonly requestSha256: string | null;
  readonly objectKey: string | null;
  readonly contentType: PhotoType | null;
  readonly sizeBytes: number | null;
  readonly state: DeliveryState;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly withdrawnReason: string | null;
  readonly withdrawnByName: string | null;
  readonly withdrawnAt: string | null;
  /** Reported as damaged or incomplete (BC116, ADR 0225). */
  readonly damaged: boolean;
  /** Photos added to that report, by id. */
  readonly damagePhotos: readonly string[];
  readonly lines: readonly DeliveredLine[];
}

export interface PurchaseOrderRow {
  readonly id: string;
  readonly requestId: string | null;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly supplierName: string;
  readonly supplierNumber: string | null;
  readonly reference: string | null;
  readonly orderedOn: LocalDate;
  readonly expectedOn: LocalDate | null;
  readonly requestSha256: string;
  readonly state: OrderState;
  readonly orderedBy: string;
  readonly orderedByName: string;
  readonly createdAt: string;
  readonly reason: string | null;
  readonly closedBy: string | null;
  readonly closedByName: string | null;
  readonly closedAt: string | null;
  readonly version: number;
  readonly lines: readonly OrderLine[];
  /** Recorded and withdrawn ones, oldest first; a reservation is not listed. */
  readonly deliveries: readonly DeliveryRow[];
}

export interface NewPurchaseRequest {
  readonly id: string;
  readonly worksiteId: string;
  readonly workOrderId: string | null;
  readonly neededOn: LocalDate | null;
  readonly note: string | null;
  readonly requestSha256: string;
  readonly requestedBy: string;
  readonly at: string;
  readonly lines: readonly PurchaseLine[];
}

export interface NewPurchaseOrder {
  readonly id: string;
  readonly requestId: string | null;
  readonly requestVersion: number | null;
  readonly completesRequest: boolean;
  readonly worksiteId: string;
  readonly workOrderId: string | null;
  readonly supplierName: string;
  readonly supplierNumber: string | null;
  readonly reference: string | null;
  readonly orderedOn: LocalDate;
  readonly expectedOn: LocalDate | null;
  readonly requestSha256: string;
  readonly orderedBy: string;
  readonly at: string;
  readonly lines: readonly OrderLine[];
}

export interface NewDelivery extends DeliveryInput {
  readonly id: string;
  readonly orderId: string;
  readonly noteKey: string | null;
  readonly requestSha256: string;
  readonly image: {
    readonly objectKey: string;
    readonly contentType: PhotoType;
    readonly sizeBytes: number;
  } | null;
  readonly recordedBy: string;
  readonly at: string;
}

/** The sites a list covers: 'all' for an administrator. */
export type SiteScope = readonly string[] | 'all';

export interface StaleReservation {
  readonly id: string;
  readonly objectKey: string | null;
}

export interface MaintenanceDue {
  /** Orders closed or cancelled before the instant, with the photos of their deliveries. */
  readonly orders: readonly { readonly id: string; readonly objectKeys: readonly string[] }[];
  /** Whether a request decided before it, without an order, can go. */
  readonly requests: boolean;
  /** Deliveries whose photo never finished storing. */
  readonly reservations: readonly StaleReservation[];
}

export interface PurchaseStore {
  getRequest(id: string): Promise<PurchaseRequestRow | null>;
  getOrder(id: string): Promise<PurchaseOrderRow | null>;
  /** The orders with these ids that exist, in no order. */
  getOrders(ids: readonly string[]): Promise<PurchaseOrderRow[]>;
  getDelivery(id: string): Promise<DeliveryRow | null>;
  /** Open requests, and those decided in the period; newest first. */
  listRequests(
    sites: SiteScope,
    from: string,
    before: string,
    limit: number,
  ): Promise<PurchaseRequestRow[]>;
  /**
   * Orders still expected, those closed or cancelled in the period, those with a delivery dated
   * between the two days, and those of a request `listRequests` gives; newest first. Prices are included: the caller removes them.
   */
  listOrders(
    sites: SiteScope,
    from: string,
    before: string,
    days: { readonly from: LocalDate; readonly to: LocalDate },
    limit: number,
  ): Promise<PurchaseOrderRow[]>;
  /** Orders still expected on these sites, the one expected first on top. */
  listExpected(sites: SiteScope, limit: number): Promise<PurchaseOrderRow[]>;
  /** Orders made for this work order that were not cancelled, oldest first. */
  listForWorkOrder(workOrderId: string, limit: number): Promise<PurchaseOrderRow[]>;
  countOpenRequests(userId: string): Promise<number>;
  createRequest(request: NewPurchaseRequest): Promise<'created' | 'duplicate-id'>;
  /**
   * Inserts the order with its lines and, for one that answers a request, moves the request to its
   * next version, in one batch. 'request-changed' when the request is no longer open at the
   * version seen, so two administrators never order the same request twice unseen.
   */
  createOrder(order: NewPurchaseOrder): Promise<'created' | 'duplicate-id' | 'request-changed'>;
  /** False when the request is no longer open at the version. */
  decideRequest(
    id: string,
    version: number,
    state: Exclude<RequestState, 'open'>,
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /**
   * Closes, reopens or cancels an order at the version. A cancellation needs an order without a
   * delivery, and opens again a request that was done. False when nothing matched.
   */
  changeOrder(
    id: string,
    version: number,
    to: OrderState,
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /**
   * Reserves a delivery on an order that is not cancelled. 'duplicate-note' when another delivery
   * of the order holds the same note number.
   */
  reserveDelivery(
    delivery: NewDelivery,
  ): Promise<'reserved' | 'duplicate-id' | 'duplicate-note' | 'order-cancelled'>;
  /** Counts a reserved delivery from now on, with its audit event, in one batch. */
  markDelivered(id: string, actorId: string, at: string): Promise<void>;
  /** False when the delivery is not recorded, or its order no longer expects anything. */
  withdrawDelivery(id: string, reason: string, actorId: string, at: string): Promise<boolean>;
  staleReservations(before: string, limit: number): Promise<StaleReservation[]>;
  deleteReservation(id: string): Promise<void>;
  /** What the daily run has to do, in one query. */
  maintenanceDue(before: string, staleBefore: string, limit: number): Promise<MaintenanceDue>;
  /** Deletes finished orders with their deliveries, lines and audit events. */
  deleteOrders(ids: readonly string[]): Promise<void>;
  /** Deletes requests decided before the instant that no order refers to; how many. */
  deleteExpiredRequests(before: string, limit: number): Promise<number>;
}

export interface PurchaseDeps extends PhotoDeps {
  readonly purchases: PurchaseStore;
  readonly purchaseInvoices: Pick<PurchaseInvoiceStore, 'ofOrders'>;
  readonly retention: Pick<RetentionStore, 'getPolicy'>;
}

export const PURCHASES_PER_LIST = 300;
export const PURCHASE_PERIOD_MAX_DAYS = 366;
/** Requests one person may have open, so a phone cannot flood the office. */
export const OPEN_REQUESTS_PER_PERSON = 50;
export const DELIVERIES_PER_ORDER = 50;

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

export type PurchaseRequestView = Omit<
  PurchaseRequestRow,
  'requestSha256' | 'requestedBy' | 'decidedBy'
> & { readonly mine: boolean };

export type DeliveryView = Omit<
  DeliveryRow,
  | 'requestSha256'
  | 'objectKey'
  | 'contentType'
  | 'sizeBytes'
  | 'recordedBy'
  | 'recordedByName'
  | 'state'
> & {
  readonly state: 'recorded' | 'withdrawn';
  readonly hasImage: boolean;
  readonly mine: boolean;
  /** Null for a reader who is neither the site's supervisor nor an administrator. */
  readonly recordedByName: string | null;
};

export type PurchaseOrderView = Omit<
  PurchaseOrderRow,
  'requestSha256' | 'orderedBy' | 'closedBy' | 'deliveries' | 'orderedByName' | 'closedByName'
> & {
  readonly orderedByName: string | null;
  readonly closedByName: string | null;
  readonly deliveries: readonly DeliveryView[];
};

function requestView(row: PurchaseRequestRow, actor: Actor): PurchaseRequestView {
  return {
    id: row.id,
    worksiteId: row.worksiteId,
    worksiteLabel: row.worksiteLabel,
    projectId: row.projectId,
    projectLabel: row.projectLabel,
    workOrderId: row.workOrderId,
    workOrderTitle: row.workOrderTitle,
    neededOn: row.neededOn,
    note: row.note,
    state: row.state,
    requestedByName: row.requestedByName,
    requestedAt: row.requestedAt,
    reason: row.reason,
    decidedByName: row.decidedByName,
    decidedAt: row.decidedAt,
    version: row.version,
    lines: row.lines,
    mine: row.requestedBy === actor.userId,
  };
}

/**
 * An order as this reader may see it. Prices only for an administrator; names, notes and reasons
 * only for the office (`office`), with a worker's own deliveries complete.
 */
export function purchaseOrderView(
  row: PurchaseOrderRow,
  actor: Actor,
  office: boolean,
): PurchaseOrderView {
  const prices = hasPermission(actor.role, 'sites:manage');
  return {
    id: row.id,
    requestId: row.requestId,
    worksiteId: row.worksiteId,
    worksiteLabel: row.worksiteLabel,
    projectId: row.projectId,
    projectLabel: row.projectLabel,
    workOrderId: row.workOrderId,
    workOrderTitle: row.workOrderTitle,
    supplierName: row.supplierName,
    supplierNumber: row.supplierNumber,
    reference: row.reference,
    orderedOn: row.orderedOn,
    expectedOn: row.expectedOn,
    state: row.state,
    createdAt: row.createdAt,
    closedAt: row.closedAt,
    version: row.version,
    orderedByName: office ? row.orderedByName : null,
    closedByName: office ? row.closedByName : null,
    reason: office ? row.reason : null,
    lines: row.lines.map((line) => (prices ? line : { ...line, unitPriceCents: null })),
    deliveries: row.deliveries.flatMap((delivery) => {
      if (delivery.state === 'reserved') return [];
      const mine = delivery.recordedBy === actor.userId;
      return [
        {
          id: delivery.id,
          orderId: delivery.orderId,
          deliveredOn: delivery.deliveredOn,
          noteNumber: delivery.noteNumber,
          note: office || mine ? delivery.note : null,
          state: delivery.state,
          recordedByName: office ? delivery.recordedByName : null,
          recordedAt: delivery.recordedAt,
          withdrawnReason: office || mine ? delivery.withdrawnReason : null,
          withdrawnByName: office ? delivery.withdrawnByName : null,
          withdrawnAt: delivery.withdrawnAt,
          damaged: delivery.damaged,
          damagePhotos: office || mine ? delivery.damagePhotos : [],
          lines: delivery.lines,
          hasImage: delivery.objectKey !== null && (office || mine),
          mine,
        },
      ];
    }),
  };
}

const isAdmin = (actor: Actor): boolean => hasPermission(actor.role, 'sites:manage');

/** The sites whose purchases the actor manages: all, or those they supervise today; null if none. */
async function officeScope(deps: PurchaseDeps, actor: Actor): Promise<SiteScope | null> {
  if (isAdmin(actor)) return 'all';
  if (!hasPermission(actor.role, 'sites:read-supervised')) return null;
  return deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
}

const inScope = (scope: SiteScope | null, worksiteId: string): boolean =>
  scope !== null && (scope === 'all' || scope.includes(worksiteId));

const nowIso = (deps: PurchaseDeps): string => new Date(deps.clock.now()).toISOString();
const hashOf = (deps: PurchaseDeps, value: unknown): Promise<string> =>
  deps.sha256Hex(new TextEncoder().encode(JSON.stringify(value)));

export interface PurchaseList {
  readonly from: LocalDate;
  readonly to: LocalDate;
  /** False when a list stopped at its limit; a shorter period or one site shows the rest. */
  readonly complete: boolean;
  readonly requests: readonly PurchaseRequestView[];
  readonly orders: readonly PurchaseOrderView[];
  /** The invoices matched to these orders; for an administrator only, empty for others. */
  readonly invoices: readonly OrderInvoice[];
}

/**
 * What the office follows: every open request and expected order of the reader's sites, and what
 * was decided, closed or delivered in the period. Administrators see every site, supervisors the
 * sites they supervise today; workers are refused.
 */
export async function listPurchases(
  deps: PurchaseDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
  worksiteId: string | null,
): Promise<Result<PurchaseList>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const scope = await officeScope(deps, actor);
  if (scope === null) return fail({ kind: 'forbidden' });
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  if (addDays(from, PURCHASE_PERIOD_MAX_DAYS) < to)
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  let sites = scope;
  if (worksiteId !== null) {
    const site = isPurchaseId(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
    if (site === null || !inScope(scope, site.id)) return fail({ kind: 'not-found' });
    sites = [site.id];
  }
  if (sites !== 'all' && sites.length === 0)
    return ok({ from, to, complete: true, requests: [], orders: [], invoices: [] });
  const timeZone = await deps.companyTimeZone();
  const start = startOfLocalDay(from, timeZone);
  const end = startOfLocalDay(addDays(to, 1), timeZone);
  const [requests, orders] = await Promise.all([
    deps.purchases.listRequests(sites, start, end, PURCHASES_PER_LIST + 1),
    deps.purchases.listOrders(sites, start, end, { from, to }, PURCHASES_PER_LIST + 1),
  ]);
  const listed = orders.slice(0, PURCHASES_PER_LIST);
  return ok({
    from,
    to,
    complete: requests.length <= PURCHASES_PER_LIST && orders.length <= PURCHASES_PER_LIST,
    requests: requests.slice(0, PURCHASES_PER_LIST).map((row) => requestView(row, actor)),
    orders: listed.map((row) => purchaseOrderView(row, actor, true)),
    invoices: isAdmin(actor)
      ? await deps.purchaseInvoices.ofOrders(listed.map((row) => row.id))
      : [],
  });
}

/**
 * The orders still expected on the reader's sites of today, for the page that records a delivery.
 * A worker sees what was ordered and what arrived, never a price or who else recorded it.
 */
export async function expectedOrders(
  deps: PurchaseDeps,
  actor: Actor | null,
): Promise<Result<PurchaseOrderView[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const office = await officeScope(deps, actor);
  const sites: SiteScope =
    office === 'all' ? 'all' : await deps.store.worksiteIdsForUser(actor.userId, await today(deps));
  if (sites !== 'all' && sites.length === 0) return ok([]);
  const rows = await deps.purchases.listExpected(sites, PURCHASES_PER_LIST);
  return ok(rows.map((row) => purchaseOrderView(row, actor, inScope(office, row.worksiteId))));
}

/** One delivered line of an order made for a work order, to book as material used there. */
export interface DeliveredMaterial {
  /**
   * The id its booking takes. It follows from the delivery, the line and the work order, so a line
   * taken over on two phones is one row in the ledger (ADR 0026).
   */
  readonly bookingId: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: OrderLine['unit'];
  readonly deliveredOn: LocalDate;
  readonly supplierName: string;
}

async function bookingId(deps: PurchaseDeps, ...parts: readonly string[]): Promise<string> {
  const hex = await hashOf(deps, ['delivered-material', ...parts]);
  // Shaped as a UUID of version 8, which is meant for ids an application derives itself.
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    `8${hex.slice(13, 16)}`,
    `8${hex.slice(17, 20)}`,
    hex.slice(20, 32),
  ].join('-');
}

/**
 * What arrived for a work order (BC13, ADR 0086), for whoever may see that order. Never a price,
 * a note or who recorded it. A withdrawn delivery and a line of which nothing came are left out.
 */
export async function deliveredForWorkOrder(
  deps: PurchaseDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<DeliveredMaterial[]>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const orders = await deps.purchases.listForWorkOrder(found.value.order.id, PURCHASES_PER_LIST);
  const delivered: DeliveredMaterial[] = [];
  for (const order of orders)
    for (const delivery of order.deliveries) {
      if (delivery.state !== 'recorded') continue;
      for (const { orderLine, quantityThousandths } of delivery.lines) {
        const line = order.lines[orderLine - 1];
        if (line === undefined || quantityThousandths === 0) continue;
        delivered.push({
          bookingId: await bookingId(deps, found.value.order.id, delivery.id, String(orderLine)),
          item: line.item,
          quantityThousandths,
          unit: line.unit,
          deliveredOn: delivery.deliveredOn,
          supplierName: order.supplierName,
        });
      }
    }
  return ok(delivered);
}

/** The site if it is active; the work order must be on it. */
async function siteProblem(
  deps: PurchaseDeps,
  worksiteId: string,
  workOrderId: string | null,
): Promise<Result<true>> {
  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return fail({ kind: 'not-found' });
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  if (workOrderId !== null && (await deps.workOrders.get(workOrderId))?.worksiteId !== worksiteId)
    return fail({ kind: 'not-found' });
  return ok(true);
}

/** Asks for material for a site: its supervisor of today or an administrator, also from offline. */
export async function createPurchaseRequest(
  deps: PurchaseDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ request: PurchaseRequestView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const scope = await officeScope(deps, actor);
  if (scope === null) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const id = body['id'];
  if (!isPurchaseId(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readPurchaseRequest(body);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const input = read.value;
  const requestSha256 = await hashOf(deps, input);

  const replay = async (): Promise<Result<{
    request: PurchaseRequestView;
    replayed: boolean;
  }> | null> => {
    const existing = await deps.purchases.getRequest(id);
    if (existing === null) return null;
    return existing.requestedBy === actor.userId && existing.requestSha256 === requestSha256
      ? ok({ request: requestView(existing, actor), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;

  if (!inScope(scope, input.worksiteId)) return fail({ kind: 'not-found' });
  const site = await siteProblem(deps, input.worksiteId, input.workOrderId);
  if (!site.ok) return site;
  if ((await deps.purchases.countOpenRequests(actor.userId)) >= OPEN_REQUESTS_PER_PERSON)
    return fail({ kind: 'conflict', reason: 'too-many-requests' });
  const created = await deps.purchases.createRequest({
    id,
    ...input,
    requestSha256,
    requestedBy: actor.userId,
    at: nowIso(deps),
  });
  if (created === 'duplicate-id')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.purchases.getRequest(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ request: requestView(stored, actor), replayed: false });
}

/**
 * Ends an open request without an order: an administrator declines it with a reason or marks it
 * done (for example from the company's own stock); whoever asked withdraws it.
 */
export async function decidePurchaseRequest(
  deps: PurchaseDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ request: PurchaseRequestView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const scope = await officeScope(deps, actor);
  if (scope === null) return fail({ kind: 'forbidden' });
  const row = isPurchaseId(id) ? await deps.purchases.getRequest(id) : null;
  const mine = row?.requestedBy === actor.userId;
  if (row === null || (!mine && !inScope(scope, row.worksiteId)))
    return fail({ kind: 'not-found' });
  const read = readPurchaseDecision(asBody(raw), ['decline', 'done', 'withdraw'] as const, [
    'decline',
  ]);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const { action, version, reason } = read.value;
  if (action === 'withdraw' ? !mine : !isAdmin(actor)) return fail({ kind: 'forbidden' });
  const state = ({ decline: 'declined', done: 'done', withdraw: 'withdrawn' } as const)[action];
  if (
    row.state === state &&
    row.decidedBy === actor.userId &&
    row.reason === reason &&
    row.version === version + 1
  )
    return ok({ request: requestView(row, actor), replayed: true });
  if (row.state !== 'open') return fail({ kind: 'conflict', reason: 'already-decided' });
  if (
    row.version !== version ||
    !(await deps.purchases.decideRequest(id, version, state, reason, actor.userId, nowIso(deps)))
  )
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const stored = await deps.purchases.getRequest(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ request: requestView(stored, actor), replayed: false });
}

/**
 * Records an order the office placed with a supplier, for a request or on its own. Flie sends
 * nothing to the supplier. Administrators only: it may hold prices.
 */
export async function createPurchaseOrder(
  deps: PurchaseDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ order: PurchaseOrderView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor)) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const id = body['id'];
  if (!isPurchaseId(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readPurchaseOrder(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const input = read.value;
  const requestSha256 = await hashOf(deps, input);

  const replay = async (): Promise<Result<{
    order: PurchaseOrderView;
    replayed: boolean;
  }> | null> => {
    const existing = await deps.purchases.getOrder(id);
    if (existing === null) return null;
    return existing.orderedBy === actor.userId && existing.requestSha256 === requestSha256
      ? ok({ order: purchaseOrderView(existing, actor, true), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;

  let worksiteId = input.worksiteId ?? '';
  let workOrderId = input.workOrderId;
  if (input.requestId !== null) {
    const request = await deps.purchases.getRequest(input.requestId);
    if (request === null) return fail({ kind: 'not-found' });
    if (request.state !== 'open') return fail({ kind: 'conflict', reason: 'already-decided' });
    if (request.version !== input.requestVersion)
      return fail({ kind: 'conflict', reason: 'version-mismatch' });
    if (input.lines.some((line) => (line.requestLine ?? 1) > request.lines.length))
      return fail({ kind: 'invalid', field: 'lines', reason: 'request-line' });
    ({ worksiteId, workOrderId } = request);
  }
  const site = await siteProblem(deps, worksiteId, workOrderId);
  if (!site.ok) return site;
  const created = await deps.purchases.createOrder({
    ...input,
    id,
    worksiteId,
    workOrderId,
    requestSha256,
    orderedBy: actor.userId,
    at: nowIso(deps),
  });
  if (created === 'request-changed') return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (created === 'duplicate-id')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.purchases.getOrder(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ order: purchaseOrderView(stored, actor, true), replayed: false });
}

/**
 * Closes an order (nothing more is expected; a reason may explain a difference), opens it again,
 * or cancels one of which nothing arrived. Administrators only.
 */
export async function changePurchaseOrder(
  deps: PurchaseDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ order: PurchaseOrderView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor)) return fail({ kind: 'forbidden' });
  const row = isPurchaseId(id) ? await deps.purchases.getOrder(id) : null;
  if (row === null) return fail({ kind: 'not-found' });
  const read = readPurchaseDecision(asBody(raw), ['close', 'reopen', 'cancel'] as const, [
    'cancel',
  ]);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const { action, version } = read.value;
  const to = ({ close: 'closed', reopen: 'ordered', cancel: 'cancelled' } as const)[action];
  const reason = action === 'reopen' ? null : read.value.reason;
  if (row.state === to && row.reason === reason && row.version === version + 1)
    return ok({ order: purchaseOrderView(row, actor, true), replayed: true });
  if (row.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (action === 'reopen' ? row.state !== 'closed' : row.state !== 'ordered')
    return fail({ kind: 'conflict', reason: 'already-decided' });
  if (action === 'cancel' && row.deliveries.some((delivery) => delivery.state === 'recorded'))
    return fail({ kind: 'conflict', reason: 'has-deliveries' });
  if (!(await deps.purchases.changeOrder(id, version, to, reason, actor.userId, nowIso(deps))))
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const stored = await deps.purchases.getOrder(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ order: purchaseOrderView(stored, actor, true), replayed: false });
}

export interface DeliveryImage {
  readonly declaredType: string | null;
  readonly bytes: Uint8Array;
}

/**
 * Records what arrived for an order, with the photo of the delivery note when there is one. The
 * site's supervisor of today, an administrator, or whoever was assigned to the site on the day of
 * the delivery. The record is reserved first and counts once its photo is stored; a resend
 * completes or replays it, and the same delivery note from a second phone is refused. An order
 * closed meanwhile still takes it: what arrived is a fact, and the office sees it.
 */
export async function recordDelivery(
  deps: PurchaseDeps,
  actor: Actor | null,
  orderId: string,
  raw: unknown,
  image: DeliveryImage | null,
): Promise<Result<{ order: PurchaseOrderView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const body = asBody(raw);
  const id = body['id'];
  if (!isPurchaseId(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readDelivery(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const input = read.value;
  let type: PhotoType | null = null;
  if (image !== null) {
    if (image.bytes.byteLength === 0 || image.bytes.byteLength > PHOTO_MAX_BYTES)
      return fail({ kind: 'invalid', field: 'image', reason: 'size' });
    type = sniffPhotoType(image.bytes);
    if (type === null || !isPhotoType(image.declaredType) || image.declaredType !== type)
      return fail({ kind: 'invalid', field: 'image', reason: 'type' });
  }
  const requestSha256 = await hashOf(deps, [
    orderId,
    input,
    image === null ? null : await deps.sha256Hex(image.bytes),
  ]);

  const finish = async (
    delivery: { readonly id: string; readonly objectKey: string | null },
    replayed: boolean,
  ): Promise<Result<{ order: PurchaseOrderView; replayed: boolean }>> => {
    if (delivery.objectKey !== null && image !== null && type !== null)
      await deps.objects.put(delivery.objectKey, image.bytes, { contentType: type });
    await deps.purchases.markDelivered(delivery.id, actor.userId, nowIso(deps));
    return answer(replayed);
  };
  const answer = async (
    replayed: boolean,
  ): Promise<Result<{ order: PurchaseOrderView; replayed: boolean }>> => {
    const order = await deps.purchases.getOrder(orderId);
    if (order === null) return fail({ kind: 'not-found' });
    const office = inScope(await officeScope(deps, actor), order.worksiteId);
    return ok({ order: purchaseOrderView(order, actor, office), replayed });
  };
  const replay = async (): Promise<Result<{
    order: PurchaseOrderView;
    replayed: boolean;
  }> | null> => {
    const existing = await deps.purchases.getDelivery(id);
    if (existing === null) return null;
    if (existing.recordedBy !== actor.userId || existing.requestSha256 !== requestSha256)
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    // An earlier attempt stopped after reserving: write the photo again and finish.
    return existing.state === 'reserved' ? finish(existing, true) : answer(true);
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;

  const order = isPurchaseId(orderId) ? await deps.purchases.getOrder(orderId) : null;
  if (order === null) return fail({ kind: 'not-found' });
  const allowed =
    inScope(await officeScope(deps, actor), order.worksiteId) ||
    (await deps.store.worksiteIdsForUser(actor.userId, input.deliveredOn)).includes(
      order.worksiteId,
    );
  if (!allowed) return fail({ kind: 'not-found' });
  if (input.lines.some((line) => line.orderLine > order.lines.length))
    return fail({ kind: 'invalid', field: 'lines', reason: 'order-line' });
  if (order.state === 'cancelled') return fail({ kind: 'conflict', reason: 'order-cancelled' });
  if (order.deliveries.length >= DELIVERIES_PER_ORDER)
    return fail({ kind: 'conflict', reason: 'too-many-deliveries' });
  if (image !== null) {
    // The same budget as work-order photos (ADR 0010): refuse before it is reached, never after.
    const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
    if (exceedsBudget(usage.bytes, image.bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
      return fail({ kind: 'conflict', reason: 'storage-budget' });
  }
  const now = nowIso(deps);
  await releaseReservations(deps, await deps.purchases.staleReservations(staleBefore(now), 5));
  const delivery: NewDelivery = {
    ...input,
    id,
    orderId,
    noteKey: noteKey(input.noteNumber),
    requestSha256,
    image:
      image === null || type === null
        ? null
        : {
            objectKey: newObjectKey('deliveries', () => deps.random.uuid()),
            contentType: type,
            sizeBytes: image.bytes.byteLength,
          },
    recordedBy: actor.userId,
    at: now,
  };
  const reserved = await deps.purchases.reserveDelivery(delivery);
  if (reserved === 'duplicate-id')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (reserved === 'duplicate-note')
    return fail({ kind: 'conflict', reason: 'delivery-already-recorded' });
  if (reserved === 'order-cancelled') return fail({ kind: 'conflict', reason: reserved });
  return finish({ id, objectKey: delivery.image?.objectKey ?? null }, false);
}

/** The delivery with its order, if the reader recorded it or manages the site's purchases. */
export async function visibleDelivery(
  deps: PurchaseDeps,
  actor: Actor,
  id: string,
): Promise<{ delivery: DeliveryRow; office: boolean } | null> {
  const delivery = isPurchaseId(id) ? await deps.purchases.getDelivery(id) : null;
  if (delivery === null || delivery.state === 'reserved') return null;
  const order = await deps.purchases.getOrder(delivery.orderId);
  if (order === null) return null;
  const office = inScope(await officeScope(deps, actor), order.worksiteId);
  return office || delivery.recordedBy === actor.userId ? { delivery, office } : null;
}

/** Withdraws a delivery recorded by mistake, with a reason; it stays readable and stops counting. */
export async function withdrawDelivery(
  deps: PurchaseDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ order: PurchaseOrderView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const found = await visibleDelivery(deps, actor, id);
  if (found === null) return fail({ kind: 'not-found' });
  const { delivery, office } = found;
  const read = readWithdrawal(asBody(raw));
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const replayed = delivery.state === 'withdrawn' && delivery.withdrawnReason === read.value;
  if (delivery.state === 'withdrawn' && !replayed)
    return fail({ kind: 'conflict', reason: 'already-decided' });
  if (
    !replayed &&
    !(await deps.purchases.withdrawDelivery(id, read.value, actor.userId, nowIso(deps)))
  )
    return fail({ kind: 'conflict', reason: 'order-closed' });
  const order = await deps.purchases.getOrder(delivery.orderId);
  return order === null
    ? fail({ kind: 'not-found' })
    : ok({ order: purchaseOrderView(order, actor, office), replayed });
}

/** The photo of a delivery note: whoever recorded it, the site's supervisor or an administrator. */
export async function readDeliveryImage(
  deps: PurchaseDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ contentType: string; sizeBytes: number; object: StoredObject }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const delivery = (await visibleDelivery(deps, actor, id))?.delivery;
  if (!delivery?.objectKey || delivery.contentType === null || delivery.sizeBytes === null)
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(delivery.objectKey);
  return object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: delivery.contentType, sizeBytes: delivery.sizeBytes, object });
}

/** Removes reservations whose upload never finished, with any object they wrote. */
const staleBefore = (now: string): string =>
  new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString();

async function releaseReservations(
  deps: PurchaseDeps,
  stale: readonly StaleReservation[],
): Promise<void> {
  for (const delivery of stale) {
    if (delivery.objectKey !== null) await deps.objects.delete(delivery.objectKey);
    await deps.purchases.deleteReservation(delivery.id);
  }
}

/**
 * The daily run: finished orders with their deliveries and photos, and finished requests, go after
 * the period the company keeps decided expense receipts (ADR 0037: whole years after the year they
 * were closed or decided). An open request or an expected order is never deleted by age. Objects
 * go first, so a failure leaves the records for the next run. One query finds all the work, so a
 * night without any costs one: a Worker run may make only a limited number of them.
 */
export async function purchaseMaintenance(
  deps: PurchaseDeps,
  now: string,
  /** The instant before which finished purchases are past their period. */
  before: string,
  maxPerRun = 200,
): Promise<{ orders: number; requests: number; reservations: number }> {
  const due = await deps.purchases.maintenanceDue(before, staleBefore(now), maxPerRun);
  for (const key of due.orders.flatMap((order) => order.objectKeys)) await deps.objects.delete(key);
  await deps.purchases.deleteOrders(due.orders.map((order) => order.id));
  await releaseReservations(deps, due.reservations);
  return {
    orders: due.orders.length,
    // Deleting an order can leave its request without any.
    requests:
      due.requests || due.orders.length > 0
        ? await deps.purchases.deleteExpiredRequests(before, maxPerRun)
        : 0,
    reservations: due.reservations.length,
  };
}
