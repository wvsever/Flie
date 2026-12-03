/**
 * Expense receipts by photo (BC14 first slice, ADR 0037). A worker submits a receipt with its
 * photo for a site they were assigned to on the day they paid, also offline: the browser chooses
 * the id, so a resent submission is a replay, counted once. A supervisor of the site today, or an
 * administrator, approves or rejects it against its version; a rejection keeps its reason. The
 * photo is handled as work-order photos are (ADR 0010): checked from its bytes, stored privately
 * under a random key, counted in the same storage budget, and served only after the same check
 * as the receipt. Everyone else gets 404, so another site's or person's id reveals nothing.
 */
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
  decidable,
  OPEN_RECEIPTS_PER_PERSON,
  readDecision,
  readReceiptDetails,
  sameDetails,
  stateAfter,
  type ExpenseCategory,
  type ExpenseReceiptState,
  type ReceiptDetails,
} from '../domain/expense-receipts';
import { isLocalDate, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoDeps } from './photos';
import type { StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';

/** One receipt as stored. The image fields are null when it has no image (erased, or a demo row). */
export interface ExpenseReceipt extends ReceiptDetails {
  readonly id: string;
  readonly submittedBy: string;
  readonly objectKey: string | null;
  readonly contentType: PhotoType | null;
  readonly sizeBytes: number | null;
  readonly sha256: string | null;
  readonly state: ExpenseReceiptState;
  readonly decisionReason: string | null;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly version: number;
  readonly createdAt: string;
  readonly submittedAt: string | null;
}

/** A receipt with the names a reader needs, joined when it is listed. */
export interface ExpenseReceiptRow extends ExpenseReceipt {
  readonly submitterName: string;
  /** The submitter's worker record: the worker reference in the accountant's file. */
  readonly workerId: string | null;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderTitle: string | null;
  readonly decidedByName: string | null;
}

export interface ExpenseReceiptStore {
  get(id: string): Promise<ExpenseReceiptRow | null>;
  /** The member's receipts, newest day first, without reservations. */
  listBySubmitter(userId: string, limit: number): Promise<ExpenseReceiptRow[]>;
  /**
   * Receipts on these sites ('all' for every site): every one waiting for a decision, and the
   * decided ones paid between the two days. Newest day first, without reservations.
   */
  listForReview(
    sites: readonly string[] | 'all',
    from: LocalDate,
    to: LocalDate,
    limit: number,
  ): Promise<ExpenseReceiptRow[]>;
  /** Receipts of the member that are reserved or waiting for a decision. */
  countOpen(userId: string): Promise<number>;
  /** Inserts a reservation; 'duplicate-id' when the id exists. */
  reserve(receipt: ExpenseReceipt): Promise<'reserved' | 'duplicate-id'>;
  /** Marks a reservation submitted, with its audit event, in one batch. */
  markSubmitted(id: string, actorId: string, at: string): Promise<void>;
  /**
   * Records a decision while the receipt is still waiting at `expectedVersion`, with its audit
   * event, in one batch. False when it changed meanwhile.
   */
  decide(
    id: string,
    expectedVersion: number,
    state: 'approved' | 'rejected',
    reason: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** Reservations created before the instant, oldest first. */
  staleReservations(before: string, limit: number): Promise<ExpenseReceipt[]>;
  deleteReservation(id: string): Promise<void>;
  /** Decided receipts whose decision is older than the instant, oldest first. */
  expired(before: string, limit: number): Promise<ExpenseReceipt[]>;
  /** Deletes receipts with their audit events (their objects were deleted first by the caller). */
  deleteReceipts(ids: readonly string[]): Promise<void>;
}

export interface ExpenseReceiptDeps extends PhotoDeps {
  readonly expenseReceipts: ExpenseReceiptStore;
}

/** What clients see of a receipt; the object key and checksum stay on the server. */
export interface ExpenseReceiptView {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly spentOn: string;
  readonly amountCents: number;
  readonly category: ExpenseCategory;
  readonly note: string | null;
  readonly hasImage: boolean;
  readonly state: Exclude<ExpenseReceiptState, 'reserved'>;
  readonly decisionReason: string | null;
  readonly decidedByName: string | null;
  readonly decidedAt: string | null;
  readonly version: number;
  readonly submittedAt: string | null;
  readonly submitterName: string;
  readonly workerId: string | null;
  /** Submitted by the reader. */
  readonly mine: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** Most receipts one list answers with, so a request stays far below the row guard. */
export const RECEIPTS_PER_LIST = 500;
/** The longest period one review list covers. */
export const REVIEW_PERIOD_MAX_DAYS = 366;

function view(row: ExpenseReceiptRow, actor: Actor): ExpenseReceiptView {
  return {
    id: row.id,
    worksiteId: row.worksiteId,
    worksiteLabel: row.worksiteLabel,
    projectId: row.projectId,
    projectLabel: row.projectLabel,
    workOrderId: row.workOrderId,
    workOrderTitle: row.workOrderTitle,
    spentOn: row.spentOn,
    amountCents: row.amountCents,
    category: row.category,
    note: row.note,
    hasImage: row.objectKey !== null,
    state: row.state === 'reserved' ? 'submitted' : row.state,
    decisionReason: row.decisionReason,
    decidedByName: row.decidedByName,
    decidedAt: row.decidedAt,
    version: row.version,
    submittedAt: row.submittedAt,
    submitterName: row.submitterName,
    workerId: row.workerId,
    mine: row.submittedBy === actor.userId,
  };
}

/** How the reader relates to one receipt. Derived from role and today's site roles only. */
async function relationTo(
  deps: ExpenseReceiptDeps,
  actor: Actor,
  receipt: ExpenseReceiptRow,
): Promise<{ admin: boolean; supervises: boolean; owner: boolean }> {
  const admin = hasPermission(actor.role, 'sites:manage');
  const supervises =
    !admin &&
    hasPermission(actor.role, 'sites:read-supervised') &&
    (await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor')).includes(
      receipt.worksiteId,
    );
  return { admin, supervises, owner: receipt.submittedBy === actor.userId };
}

/** The receipt if the reader may see it; otherwise not-found, also for a reservation. */
async function visibleReceipt(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  id: string,
): Promise<
  Result<{
    receipt: ExpenseReceiptRow;
    actor: Actor;
    relation: { admin: boolean; supervises: boolean; owner: boolean };
  }>
> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const receipt = UUID.test(id) ? await deps.expenseReceipts.get(id) : null;
  if (receipt === null || receipt.state === 'reserved') return fail({ kind: 'not-found' });
  const relation = await relationTo(deps, actor, receipt);
  if (!relation.admin && !relation.supervises && !relation.owner)
    return fail({ kind: 'not-found' });
  return ok({ receipt, actor, relation });
}

export interface ReceiptImage {
  readonly declaredType: string | null;
  readonly bytes: Uint8Array;
}

/**
 * Stores a receipt and its photo. The record is reserved first and marked submitted once the
 * object is written; a resend of the same receipt completes or replays it, and anything else under
 * the same id is refused as mutation-reused.
 */
export async function submitReceipt(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  rawId: unknown,
  rawDetails: unknown,
  image: ReceiptImage | null,
): Promise<Result<{ receipt: ExpenseReceiptView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (typeof rawId !== 'string' || !UUID.test(rawId))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const id = rawId;
  const date = await today(deps);
  const details = readReceiptDetails(asBody(rawDetails), date);
  if (!('amountCents' in details)) return fail({ kind: 'invalid', ...details });
  if (image === null || image.bytes.byteLength === 0 || image.bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'image', reason: 'size' });
  const type = sniffPhotoType(image.bytes);
  if (type === null || !isPhotoType(image.declaredType) || image.declaredType !== type)
    return fail({ kind: 'invalid', field: 'image', reason: 'type' });

  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return fail({ kind: 'forbidden' });
  if (!worker.active) return fail({ kind: 'conflict', reason: 'worker-inactive' });

  const sha256 = await deps.sha256Hex(image.bytes);
  const existing = await deps.expenseReceipts.get(id);
  if (existing !== null) {
    const same =
      existing.submittedBy === actor.userId &&
      existing.sha256 === sha256 &&
      sameDetails(existing, details);
    if (!same) return fail({ kind: 'conflict', reason: 'mutation-reused' });
    // An earlier attempt stopped after reserving: write the object again and finish.
    if (existing.state === 'reserved') return store(deps, actor, existing, image.bytes, true);
    return ok({ receipt: view(existing, actor), replayed: true });
  }

  // Only a site the person worked on that day, and only their own work order on it.
  const assigned = await deps.store.worksiteIdsForUser(actor.userId, details.spentOn);
  if (!assigned.includes(details.worksiteId)) return fail({ kind: 'not-found' });
  if (details.workOrderId !== null) {
    const order = await deps.workOrders.get(details.workOrderId);
    if (order?.worksiteId !== details.worksiteId || order.assigneeWorkerId !== worker.id)
      return fail({ kind: 'not-found' });
  }
  if ((await deps.expenseReceipts.countOpen(actor.userId)) >= OPEN_RECEIPTS_PER_PERSON)
    return fail({ kind: 'conflict', reason: 'too-many-receipts' });
  // The same budget as work-order photos (ADR 0010): refuse before it is reached, never after.
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, image.bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });

  const now = new Date(deps.clock.now()).toISOString();
  await sweepReceiptReservations(deps, now, 5);
  const receipt: ExpenseReceiptRow = {
    id,
    submittedBy: actor.userId,
    ...details,
    objectKey: newObjectKey('receipts', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: image.bytes.byteLength,
    sha256,
    state: 'reserved',
    decisionReason: null,
    decidedBy: null,
    decidedAt: null,
    version: 1,
    createdAt: now,
    submittedAt: null,
    submitterName: actor.displayName,
    workerId: worker.id,
    worksiteLabel: '',
    projectId: null,
    projectLabel: null,
    workOrderTitle: null,
    decidedByName: null,
  };
  if ((await deps.expenseReceipts.reserve(receipt)) === 'duplicate-id')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return store(deps, actor, receipt, image.bytes, false);
}

async function store(
  deps: ExpenseReceiptDeps,
  actor: Actor,
  receipt: ExpenseReceipt,
  bytes: Uint8Array,
  replayed: boolean,
): Promise<Result<{ receipt: ExpenseReceiptView; replayed: boolean }>> {
  if (receipt.objectKey === null || receipt.contentType === null)
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  await deps.objects.put(receipt.objectKey, bytes, { contentType: receipt.contentType });
  await deps.expenseReceipts.markSubmitted(
    receipt.id,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  const stored = await deps.expenseReceipts.get(receipt.id);
  if (stored === null) return fail({ kind: 'not-found' });
  return ok({ receipt: view(stored, actor), replayed });
}

/** The reader's own receipts, newest first. */
export async function myReceipts(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
): Promise<Result<ExpenseReceiptView[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const rows = await deps.expenseReceipts.listBySubmitter(actor.userId, RECEIPTS_PER_LIST);
  return ok(rows.map((row) => view(row, actor)));
}

export interface ReviewList {
  readonly from: LocalDate;
  readonly to: LocalDate;
  /** False when the list stopped at its limit; a shorter period then shows the rest. */
  readonly complete: boolean;
  readonly receipts: readonly ExpenseReceiptView[];
}

/**
 * Receipts a supervisor or administrator may decide or account for: every receipt waiting for a
 * decision on their sites, and the decided ones paid in the period. Administrators see every site,
 * supervisors the sites they supervise today. Workers are refused.
 */
export async function reviewReceipts(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<ReviewList>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  const days = (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000;
  if (days > REVIEW_PERIOD_MAX_DAYS)
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  const sites = admin
    ? 'all'
    : await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
  const rows =
    sites !== 'all' && sites.length === 0
      ? []
      : await deps.expenseReceipts.listForReview(sites, from, to, RECEIPTS_PER_LIST + 1);
  return ok({
    from,
    to,
    complete: rows.length <= RECEIPTS_PER_LIST,
    receipts: rows.slice(0, RECEIPTS_PER_LIST).map((row) => view(row, actor)),
  });
}

/** The receipt's photo, with exactly the access of the receipt. */
export async function readReceiptImage(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ contentType: string; sizeBytes: number; object: StoredObject }>> {
  const found = await visibleReceipt(deps, actor, id);
  if (!found.ok) return found;
  const { receipt } = found.value;
  if (receipt.objectKey === null || receipt.contentType === null || receipt.sizeBytes === null)
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(receipt.objectKey);
  return object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: receipt.contentType, sizeBytes: receipt.sizeBytes, object });
}

/**
 * Approves or rejects a waiting receipt against the version the reviewer saw. A supervisor of the
 * receipt's site today or an administrator decides; nobody but an administrator decides their own.
 * The same decision sent again answers the stored receipt as a replay.
 */
export async function decideReceipt(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ receipt: ExpenseReceiptView; replayed: boolean }>> {
  const found = await visibleReceipt(deps, actor, id);
  if (!found.ok) return found;
  const { receipt, relation } = found.value;
  const me = found.value.actor;
  if (!relation.admin && !relation.supervises) return fail({ kind: 'forbidden' });
  if (relation.owner && !relation.admin) return fail({ kind: 'forbidden' });
  const input = readDecision(asBody(raw));
  if (!('decision' in input)) return fail({ kind: 'invalid', ...input });

  if (
    receipt.state === stateAfter(input.decision) &&
    receipt.decidedBy === me.userId &&
    receipt.decisionReason === input.reason &&
    receipt.version === input.version + 1
  )
    return ok({ receipt: view(receipt, me), replayed: true });
  if (!decidable(receipt.state)) return fail({ kind: 'conflict', reason: 'already-decided' });
  if (receipt.version !== input.version)
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const decided = await deps.expenseReceipts.decide(
    receipt.id,
    input.version,
    stateAfter(input.decision),
    input.reason,
    me.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  if (!decided) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const stored = await deps.expenseReceipts.get(receipt.id);
  if (stored === null) return fail({ kind: 'not-found' });
  return ok({ receipt: view(stored, me), replayed: false });
}

/** Removes reservations whose upload never finished, with any object they wrote. */
export async function sweepReceiptReservations(
  deps: ExpenseReceiptDeps,
  now: string,
  limit: number,
): Promise<number> {
  const before = new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString();
  const stale = await deps.expenseReceipts.staleReservations(before, limit);
  for (const receipt of stale) {
    if (receipt.objectKey !== null) await deps.objects.delete(receipt.objectKey);
    await deps.expenseReceipts.deleteReservation(receipt.id);
  }
  return stale.length;
}

/**
 * Deletes decided receipts, image and record, once the photo retention period has passed since
 * the decision. A receipt waiting for a decision is never deleted here. Objects go first, so a
 * failure leaves the records for the next run. Safe to repeat.
 */
export async function sweepExpiredReceipts(
  deps: ExpenseReceiptDeps,
  now: string,
  maxPerRun = 200,
): Promise<number> {
  const policy = (await deps.photos.getPolicy()) ?? DEFAULT_PHOTO_POLICY;
  const before = new Date(Date.parse(now) - policy.retentionDays * 86_400_000).toISOString();
  let removed = 0;
  while (removed < maxPerRun) {
    const batch = await deps.expenseReceipts.expired(before, Math.min(100, maxPerRun - removed));
    if (batch.length === 0) break;
    for (const receipt of batch)
      if (receipt.objectKey !== null) await deps.objects.delete(receipt.objectKey);
    await deps.expenseReceipts.deleteReceipts(batch.map((receipt) => receipt.id));
    removed += batch.length;
  }
  return removed;
}

/** The daily maintenance run for receipts, beside the photos' own. */
export async function receiptMaintenance(
  deps: ExpenseReceiptDeps,
  now: string,
): Promise<{ expiredReceipts: number; receiptReservations: number }> {
  const expiredReceipts = await sweepExpiredReceipts(deps, now);
  const receiptReservations = await sweepReceiptReservations(deps, now, 100);
  return { expiredReceipts, receiptReservations };
}
