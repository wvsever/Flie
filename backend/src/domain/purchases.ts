/**
 * Purchase requests, orders to suppliers and deliveries (BC13, ADR 0086). Reading and checking
 * what a request asks; quantities are whole thousandths of the unit, prices whole euro cents
 * without VAT. Totals and differences are made in the browser. Pure functions, no I/O.
 */
import { readCompanyNumber } from './chain';
import { isLocalDate, type LocalDate } from './dates';
import { isMaterialUnit, ITEM_MAX, QUANTITY_MAX_THOUSANDTHS, type MaterialUnit } from './materials';

export const PURCHASE_LINES_MAX = 30;
export const PURCHASE_NOTE_MAX = 300;
export const PURCHASE_REASON_MAX = 300;
export const SUPPLIER_MAX = 120;
export const REFERENCE_MAX = 60;
/** 100,000.00 euro per unit: a guard against a typing slip. */
export const UNIT_PRICE_MAX_CENTS = 10_000_000;
/** A delivery or an order may be recorded up to a year after its day, never for a later day. */
export const PURCHASE_MAX_AGE_DAYS = 366;

export type RequestState = 'open' | 'done' | 'declined' | 'withdrawn';
export type OrderState = 'ordered' | 'closed' | 'cancelled';
export type DeliveryState = 'reserved' | 'recorded' | 'withdrawn';

export interface PurchaseLine {
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
}

export interface OrderLine extends PurchaseLine {
  /** The position (from 1) of the request line it answers, if any. */
  readonly requestLine: number | null;
  readonly unitPriceCents: number | null;
}

export interface DeliveredLine {
  /** The position (from 1) of the order line. */
  readonly orderLine: number;
  /** Zero says that nothing of this line came along. */
  readonly quantityThousandths: number;
}

export interface RequestInput {
  readonly worksiteId: string;
  readonly workOrderId: string | null;
  readonly neededOn: LocalDate | null;
  readonly note: string | null;
  readonly lines: readonly PurchaseLine[];
}

export interface OrderInput {
  readonly requestId: string | null;
  /** The request's version the office saw; required with a request. */
  readonly requestVersion: number | null;
  /** Nothing more will be ordered for the request. */
  readonly completesRequest: boolean;
  /** Read only without a request, which names its own site and work order. */
  readonly worksiteId: string | null;
  readonly workOrderId: string | null;
  readonly supplierName: string;
  readonly supplierNumber: string | null;
  readonly reference: string | null;
  readonly orderedOn: LocalDate;
  readonly expectedOn: LocalDate | null;
  readonly lines: readonly OrderLine[];
}

export interface DeliveryInput {
  readonly deliveredOn: LocalDate;
  readonly noteNumber: string | null;
  readonly note: string | null;
  readonly lines: readonly DeliveredLine[];
}

export type PurchaseProblem = { readonly field: string; readonly reason: string };
type Body = Readonly<Record<string, unknown>>;
type Read<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly problem: PurchaseProblem };

const good = <T>(value: T): Read<T> => ({ ok: true, value });
const bad = (field: string, reason: string): { ok: false; problem: PurchaseProblem } => ({
  ok: false,
  problem: { field, reason },
});

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
// C0 and C1 control characters, and the line and paragraph separators: one line of text only.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;

export const isPurchaseId = (value: unknown): value is string =>
  typeof value === 'string' && UUID.test(value);

function optionalId(body: Body, field: string): Read<string | null> {
  const raw = body[field] ?? null;
  return raw === null || isPurchaseId(raw) ? good(raw) : bad(field, 'uuid');
}

function optionalDay(body: Body, field: string): Read<LocalDate | null> {
  const raw = body[field] ?? null;
  return raw === null || isLocalDate(raw) ? good(raw) : bad(field, 'date');
}

/** One line of text, trimmed, inner spaces collapsed; absent or blank is null. */
function optionalText(body: Body, field: string, max: number): Read<string | null> {
  const raw = body[field] ?? null;
  if (raw === null) return good(null);
  if (typeof raw !== 'string') return bad(field, 'text');
  const value = raw.trim().replace(/ +/g, ' ');
  if (value === '') return good(null);
  if (CONTROL.test(value)) return bad(field, 'control');
  return value.length > max ? bad(field, 'too-long') : good(value);
}

const daysBetween = (from: LocalDate, to: LocalDate): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

/** A day something happened: not later than today and at most a year back. */
function pastDay(body: Body, field: string, today: LocalDate): Read<LocalDate> {
  const raw = body[field];
  if (!isLocalDate(raw)) return bad(field, 'date');
  if (raw > today) return bad(field, 'future');
  return daysBetween(raw, today) > PURCHASE_MAX_AGE_DAYS ? bad(field, 'too-old') : good(raw);
}

const quantityOf = (value: unknown, min: number): number | null =>
  typeof value === 'number' &&
  Number.isSafeInteger(value) &&
  value >= min &&
  value <= QUANTITY_MAX_THOUSANDTHS
    ? value
    : null;

const asObject = (value: unknown): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : {};

/** The lines of a body, each read by `read`; between one and the most a form may hold. */
function readLines<T>(body: Body, read: (line: Body) => T | string): Read<T[]> {
  const raw = body['lines'];
  if (!Array.isArray(raw) || raw.length === 0) return bad('lines', 'required');
  if (raw.length > PURCHASE_LINES_MAX) return bad('lines', 'too-many');
  const lines: T[] = [];
  for (const entry of raw as unknown[]) {
    const line = read(asObject(entry));
    if (typeof line === 'string') return bad('lines', line);
    lines.push(line);
  }
  return good(lines);
}

function readLine(line: Body): PurchaseLine | string {
  const item = optionalText(line, 'item', ITEM_MAX);
  if (!item.ok || item.value === null) return 'item';
  const quantityThousandths = quantityOf(line['quantityThousandths'], 1);
  if (quantityThousandths === null) return 'quantity';
  const unit = line['unit'];
  return isMaterialUnit(unit) ? { item: item.value, quantityThousandths, unit } : 'unit';
}

export function readPurchaseRequest(body: Body): Read<RequestInput> {
  const worksiteId = body['worksiteId'];
  if (!isPurchaseId(worksiteId)) return bad('worksiteId', 'uuid');
  const workOrderId = optionalId(body, 'workOrderId');
  if (!workOrderId.ok) return workOrderId;
  const neededOn = optionalDay(body, 'neededOn');
  if (!neededOn.ok) return neededOn;
  const note = optionalText(body, 'note', PURCHASE_NOTE_MAX);
  if (!note.ok) return note;
  const lines = readLines(body, readLine);
  if (!lines.ok) return lines;
  return good({
    worksiteId,
    workOrderId: workOrderId.value,
    neededOn: neededOn.value,
    note: note.value,
    lines: lines.value,
  });
}

export function readPurchaseOrder(body: Body, today: LocalDate): Read<OrderInput> {
  const requestId = optionalId(body, 'requestId');
  if (!requestId.ok) return requestId;
  const version = body['requestVersion'] ?? null;
  if (requestId.value !== null && !isVersion(version)) return bad('requestVersion', 'integer');
  const completes = body['completesRequest'] ?? false;
  if (typeof completes !== 'boolean') return bad('completesRequest', 'boolean');
  const worksiteId = optionalId(body, 'worksiteId');
  if (!worksiteId.ok) return worksiteId;
  if (requestId.value === null && worksiteId.value === null) return bad('worksiteId', 'uuid');
  const workOrderId = optionalId(body, 'workOrderId');
  if (!workOrderId.ok) return workOrderId;
  const supplierName = optionalText(body, 'supplierName', SUPPLIER_MAX);
  if (!supplierName.ok) return supplierName;
  if (supplierName.value === null) return bad('supplierName', 'required');
  const typedNumber = optionalText(body, 'supplierNumber', 40);
  if (!typedNumber.ok) return typedNumber;
  const supplierNumber = typedNumber.value === null ? null : readCompanyNumber(typedNumber.value);
  if (typedNumber.value !== null && supplierNumber === null)
    return bad('supplierNumber', 'check-digits');
  const reference = optionalText(body, 'reference', REFERENCE_MAX);
  if (!reference.ok) return reference;
  const orderedOn = pastDay(body, 'orderedOn', today);
  if (!orderedOn.ok) return orderedOn;
  const expectedOn = optionalDay(body, 'expectedOn');
  if (!expectedOn.ok) return expectedOn;
  if (expectedOn.value !== null && expectedOn.value < orderedOn.value)
    return bad('expectedOn', 'before-order');
  const lines = readLines(body, (line): OrderLine | string => {
    const base = readLine(line);
    if (typeof base === 'string') return base;
    const price = line['unitPriceCents'] ?? null;
    if (
      price !== null &&
      (typeof price !== 'number' ||
        !Number.isInteger(price) ||
        price < 0 ||
        price > UNIT_PRICE_MAX_CENTS)
    )
      return 'price';
    const requestLine = line['requestLine'] ?? null;
    if (requestLine !== null && (requestId.value === null || !isLineNumber(requestLine)))
      return 'request-line';
    return { ...base, unitPriceCents: price, requestLine };
  });
  if (!lines.ok) return lines;
  return good({
    requestId: requestId.value,
    requestVersion: requestId.value === null ? null : (version as number),
    completesRequest: requestId.value !== null && completes,
    worksiteId: requestId.value === null ? worksiteId.value : null,
    workOrderId: requestId.value === null ? workOrderId.value : null,
    supplierName: supplierName.value,
    supplierNumber,
    reference: reference.value,
    orderedOn: orderedOn.value,
    expectedOn: expectedOn.value,
    lines: lines.value,
  });
}

const isLineNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= PURCHASE_LINES_MAX;

export const isVersion = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1;

/** What arrived: at least one line with something in it, each order line at most once. */
export function readDelivery(body: Body, today: LocalDate): Read<DeliveryInput> {
  const deliveredOn = pastDay(body, 'deliveredOn', today);
  if (!deliveredOn.ok) return deliveredOn;
  const noteNumber = optionalText(body, 'noteNumber', REFERENCE_MAX);
  if (!noteNumber.ok) return noteNumber;
  const note = optionalText(body, 'note', PURCHASE_NOTE_MAX);
  if (!note.ok) return note;
  const lines = readLines(body, (line): DeliveredLine | string => {
    const orderLine = line['orderLine'];
    if (!isLineNumber(orderLine)) return 'order-line';
    const quantityThousandths = quantityOf(line['quantityThousandths'], 0);
    return quantityThousandths === null ? 'quantity' : { orderLine, quantityThousandths };
  });
  if (!lines.ok) return lines;
  if (new Set(lines.value.map((line) => line.orderLine)).size !== lines.value.length)
    return bad('lines', 'repeated');
  if (lines.value.every((line) => line.quantityThousandths === 0)) return bad('lines', 'nothing');
  return good({
    deliveredOn: deliveredOn.value,
    noteNumber: noteNumber.value,
    note: note.value,
    lines: [...lines.value].sort((a, b) => a.orderLine - b.orderLine),
  });
}

/** A note's number in capitals, letters and digits only: "BL 2026-114" and "bl2026114" are one. */
export function noteKey(noteNumber: string | null): string | null {
  const key = (noteNumber ?? '').toUpperCase().replace(/[^\p{L}\p{N}]/gu, '');
  return key === '' ? null : key.slice(0, REFERENCE_MAX);
}

export interface PurchaseDecision<A extends string> {
  readonly action: A;
  readonly version: number;
  readonly reason: string | null;
}

/** An action on a request or order against the version seen; `needsReason` names those that do. */
export function readPurchaseDecision<A extends string>(
  body: Body,
  actions: readonly A[],
  needsReason: readonly A[],
): Read<PurchaseDecision<A>> {
  const action = actions.find((candidate) => candidate === body['action']);
  if (action === undefined) return bad('action', 'unknown');
  const version = body['version'];
  if (!isVersion(version)) return bad('version', 'integer');
  const reason = optionalText(body, 'reason', PURCHASE_REASON_MAX);
  if (!reason.ok) return reason;
  if (reason.value === null && needsReason.includes(action)) return bad('reason', 'required');
  return good({ action, version, reason: reason.value });
}

/** Why a delivery is withdrawn; always asked, since the record stays readable. */
export function readWithdrawal(body: Body): Read<string> {
  const reason = optionalText(body, 'reason', PURCHASE_REASON_MAX);
  if (!reason.ok) return reason;
  return reason.value === null ? bad('reason', 'required') : good(reason.value);
}
