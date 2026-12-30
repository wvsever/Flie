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
  assignedPeriods,
  decidable,
  OPEN_RECEIPTS_PER_PERSON,
  readDecision,
  readReceiptDetails,
  readResubmission,
  receiptCutoffDay,
  RESUBMISSIONS_MAX,
  resubmissionFingerprint,
  resubmittable,
  sameDetails,
  SPENT_ON_MAX_AGE_DAYS,
  stateAfter,
  type ExpenseCategory,
  type ExpenseReceiptState,
  type InvoiceFieldName,
  type ReceiptDetails,
} from '../domain/expense-receipts';
import { isLocalDate, localDateIn, startOfLocalDay, type LocalDate } from '../domain/dates';
import { receiptMatches, type ComparedInvoice } from '../domain/receipt-matches';
import { addDays } from '../domain/timesheets';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoDeps } from './photos';
import type { RetentionStore } from './retention-ports';
import type { StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';

/** What the company recorded about paying the person back. */
export interface Repayment {
  /** The day the person was paid back, as an administrator recorded it; null when not recorded. */
  readonly repaidOn: string | null;
  /** The company paid it itself, as an administrator recorded it; never together with a day. */
  readonly repaymentNotNeeded: boolean;
}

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

/** One earlier rejection of a receipt that its submitter corrected and sent again. */
export interface ReceiptRejection {
  readonly round: number;
  readonly worksiteLabel: string;
  readonly spentOn: string;
  readonly amountCents: number;
  readonly category: ExpenseCategory;
  readonly reason: string;
  readonly decidedByName: string | null;
  readonly decidedAt: string;
  readonly resubmittedAt: string;
}

/** A receipt with the names a reader needs, joined when it is listed. */
export interface ExpenseReceiptRow extends ExpenseReceipt, Repayment {
  /** Earlier rejections, oldest first (ADR 0037 amendment). */
  readonly rejections: readonly ReceiptRejection[];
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
  /**
   * Approved receipts paid between the two days, by day and id, after the given one (ADR 0045
   * amendment): what an export of the invoices for a period reads.
   */
  listInvoices(
    from: LocalDate,
    to: LocalDate,
    after: InvoiceCursor | null,
    limit: number,
  ): Promise<InvoiceFile[]>;
  /** How many approved receipts were paid in the period, and the bytes of their files. */
  invoiceTotals(from: LocalDate, to: LocalDate): Promise<{ count: number; bytes: number }>;
  /** One audit event for an export of the invoices for a period, with the period and count. */
  recordInvoiceExport(
    actorId: string,
    at: string,
    from: LocalDate,
    to: LocalDate,
    count: number,
  ): Promise<void>;
  /** Receipts of the member that are reserved or waiting for a decision. */
  countOpen(userId: string): Promise<number>;
  /**
   * Receipts of the member still to follow: waiting for a decision or rejected (to correct). The
   * worker's phone keeps showing its receipts while there are any, even with the choice off.
   */
  countToFollow(userId: string): Promise<number>;
  /** Inserts a reservation; 'duplicate-id' when the id exists. */
  reserve(receipt: ExpenseReceipt): Promise<'reserved' | 'duplicate-id'>;
  /** Marks a reservation submitted, with its audit event, in one batch. */
  markSubmitted(id: string, actorId: string, at: string): Promise<void>;
  /**
   * Records a decision while the receipt is still waiting at `expectedVersion`, with its audit
   * event, in one batch. False when it changed meanwhile. An approval may set the invoice fields
   * in `corrections`; the audit event records each one changed with its value before and after.
   */
  decide(
    id: string,
    expectedVersion: number,
    state: 'approved' | 'rejected',
    reason: string | null,
    actorId: string,
    at: string,
    corrections: readonly InvoiceFieldCorrection[],
  ): Promise<boolean>;
  /** Approved receipts with nothing recorded about their repayment, oldest expense first. */
  listToRepay(limit: number): Promise<ExpenseReceiptRow[]>;
  /** Receipts recorded as paid back on that day or later, latest first. */
  listRepaidSince(since: LocalDate, limit: number): Promise<ExpenseReceiptRow[]>;
  /** Supplier invoices dated that day or later, settled or not, latest first. */
  supplierInvoicesSince(since: LocalDate): Promise<ComparedInvoice[]>;
  /**
   * Records the day these approved receipts were paid back, or that they need no repayment, or
   * clears both, with one audit event per receipt that changes, in one batch. Other receipts are
   * left alone.
   */
  setRepaid(
    ids: readonly string[],
    repayment: Repayment,
    actorId: string,
    at: string,
  ): Promise<void>;
  /** The state and day of these receipts, without the ones that do not exist. */
  statesOf(
    ids: readonly string[],
  ): Promise<{ id: string; state: ExpenseReceiptState; spentOn: LocalDate }[]>;
  /** The resubmission sent under this client mutation id, if any. */
  findResubmission(
    mutationId: string,
  ): Promise<{ receiptId: string; requestSha256: string } | null>;
  /**
   * Keeps the receipt's rejection in its history and puts the corrected details (and the new
   * image, when there is one) in its place, waiting for a decision at the next version, with its
   * audit event, in one batch. False when it is no longer rejected at `expectedVersion`.
   */
  resubmit(change: ResubmissionChange): Promise<boolean>;
  /**
   * Turns a waiting receipt that was never rejected back into a reservation the nightly sweep may
   * remove at once, and deletes its audit events, in one batch. False when it changed meanwhile.
   */
  withdraw(id: string, expectedVersion: number): Promise<boolean>;
  /** Reservations created before the instant, oldest first. */
  staleReservations(before: string, limit: number): Promise<ExpenseReceipt[]>;
  deleteReservation(id: string): Promise<void>;
  /** Decided receipts whose decision is older than the instant, oldest first. */
  /**
   * Decided receipts decided before the instant, except those the company's invoice archive
   * keeps after the given day (ADR 0045).
   */
  expired(before: string, today: LocalDate, limit: number): Promise<ExpenseReceipt[]>;
  /** Deletes receipts with their audit events (their objects were deleted first by the caller). */
  deleteReceipts(ids: readonly string[]): Promise<void>;
}

/** An invoice field an approver changed at approval, with its value before and after. */
export interface InvoiceFieldCorrection {
  readonly field: InvoiceFieldName;
  readonly from: string | null;
  readonly to: string | null;
}

/** A new image for a receipt, stored before the record points to it. */
export interface ReceiptImageRef {
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
}

export interface ResubmissionChange {
  readonly id: string;
  readonly submittedBy: string;
  readonly expectedVersion: number;
  readonly details: ReceiptDetails;
  readonly image: ReceiptImageRef | null;
  readonly mutationId: string;
  readonly requestSha256: string;
  readonly at: string;
}

export interface ExpenseReceiptDeps extends PhotoDeps {
  readonly expenseReceipts: ExpenseReceiptStore;
  /** The company's retention settings; decided receipts have a period of their own there. */
  readonly retention: Pick<RetentionStore, 'getPolicy'>;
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
  readonly supplierName: string | null;
  readonly invoiceNumber: string | null;
  readonly hasImage: boolean;
  readonly state: Exclude<ExpenseReceiptState, 'reserved'>;
  readonly decisionReason: string | null;
  readonly decidedByName: string | null;
  readonly decidedAt: string | null;
  /** The day the company paid the person back, as recorded; null when not recorded. */
  readonly repaidOn: string | null;
  /** The company paid it itself, so nothing is paid back. */
  readonly repaymentNotNeeded: boolean;
  readonly version: number;
  readonly submittedAt: string | null;
  readonly submitterName: string;
  readonly workerId: string | null;
  /** Submitted by the reader. */
  readonly mine: boolean;
  /** Earlier rejections, oldest first; empty for a receipt never sent again. */
  readonly rejections: readonly ReceiptRejection[];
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
    supplierName: row.supplierName,
    invoiceNumber: row.invoiceNumber,
    hasImage: row.objectKey !== null,
    state: row.state === 'reserved' ? 'submitted' : row.state,
    decisionReason: row.decisionReason,
    decidedByName: row.decidedByName,
    decidedAt: row.decidedAt,
    repaidOn: row.repaidOn,
    repaymentNotNeeded: row.repaymentNotNeeded,
    version: row.version,
    submittedAt: row.submittedAt,
    submitterName: row.submitterName,
    workerId: row.workerId,
    mine: row.submittedBy === actor.userId,
    rejections: row.rejections,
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
    repaidOn: null,
    repaymentNotNeeded: false,
    rejections: [],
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

/** Where the next page of an invoice export starts: after this day and receipt id. */
export interface InvoiceCursor {
  readonly afterDay: LocalDate;
  readonly afterId: string;
}

/**
 * One approved receipt as an export of the invoices for a period lists it (ADR 0045 amendment):
 * the SHA-256 recorded when its file was sent, so the browser can check the file it fetches
 * against it, and the day the company's invoice archive keeps it until. The object key stays on
 * the server; the file is fetched through the receipt's image route.
 */
export interface InvoiceFile {
  readonly id: string;
  readonly spentOn: LocalDate;
  readonly submitterName: string;
  readonly workerId: string | null;
  readonly category: ExpenseCategory;
  readonly amountCents: number;
  readonly worksiteLabel: string;
  readonly projectLabel: string | null;
  /** The supplier's name and invoice number, when the worker or the approver typed them. */
  readonly supplierName: string | null;
  readonly invoiceNumber: string | null;
  readonly hasFile: boolean;
  readonly contentType: PhotoType | null;
  readonly sizeBytes: number | null;
  readonly sha256: string | null;
  readonly archiveUntil: LocalDate | null;
  readonly decidedAt: string | null;
}

export interface InvoicePage {
  readonly from: LocalDate;
  readonly to: LocalDate;
  /** Every approved receipt paid in the period, and the bytes of their files. */
  readonly count: number;
  readonly bytes: number;
  readonly invoices: readonly InvoiceFile[];
  /** Where the next page starts; null on the last page. */
  readonly next: InvoiceCursor | null;
}

/** Invoices one page of an export lists; the browser asks for the next page itself. */
export const INVOICES_PER_PAGE = 200;

/**
 * The invoices Flie holds for a period, for an inspector's request (VAT Code art. 60 § 2;
 * ADR 0045 amendment): approved receipts paid between the two days, by day, a page at a time.
 * Administrators only, whether or not the company's invoice archive is switched on: it lists
 * what Flie holds. The first page of an export, the one without a cursor, records one audit
 * event with the period and the count; the files are fetched and checked in the browser.
 */
export async function invoicesForPeriod(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
  afterDay: string | null,
  afterId: string | null,
): Promise<Result<InvoicePage>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  const days = (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000;
  if (days > REVIEW_PERIOD_MAX_DAYS)
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  let after: InvoiceCursor | null = null;
  if (afterDay !== null || afterId !== null) {
    if (!isLocalDate(afterDay)) return fail({ kind: 'invalid', field: 'afterDay', reason: 'date' });
    if (afterId === null || !UUID.test(afterId))
      return fail({ kind: 'invalid', field: 'afterId', reason: 'uuid' });
    after = { afterDay, afterId };
  }
  const [totals, rows] = await Promise.all([
    deps.expenseReceipts.invoiceTotals(from, to),
    deps.expenseReceipts.listInvoices(from, to, after, INVOICES_PER_PAGE + 1),
  ]);
  if (after === null)
    await deps.expenseReceipts.recordInvoiceExport(
      actor.userId,
      new Date(deps.clock.now()).toISOString(),
      from,
      to,
      totals.count,
    );
  const invoices = rows.slice(0, INVOICES_PER_PAGE);
  const last = invoices.at(-1);
  return ok({
    from,
    to,
    count: totals.count,
    bytes: totals.bytes,
    invoices,
    next:
      rows.length > INVOICES_PER_PAGE && last !== undefined
        ? { afterDay: last.spentOn, afterId: last.id }
        : null,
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
 * An approval may fill in or correct the supplier's name and the invoice number, and only those
 * (ADR 0037 amendment of 6 December 2026); its audit event records what changed.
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
    receipt.version === input.version + 1 &&
    Object.entries(input.invoiceFields).every(
      ([field, value]) => receipt[field as InvoiceFieldName] === value,
    )
  )
    return ok({ receipt: view(receipt, me), replayed: true });
  if (!decidable(receipt.state)) return fail({ kind: 'conflict', reason: 'already-decided' });
  if (receipt.version !== input.version)
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const corrections = Object.entries(input.invoiceFields).flatMap(([name, to]) => {
    const field = name as InvoiceFieldName;
    const from = receipt[field];
    return from === to ? [] : [{ field, from, to: to ?? null }];
  });
  const decided = await deps.expenseReceipts.decide(
    receipt.id,
    input.version,
    stateAfter(input.decision),
    input.reason,
    me.userId,
    new Date(deps.clock.now()).toISOString(),
    corrections,
  );
  if (!decided) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const stored = await deps.expenseReceipts.get(receipt.id);
  if (stored === null) return fail({ kind: 'not-found' });
  return ok({ receipt: view(stored, me), replayed: false });
}

/** A supplier's invoice that looks like the purchase on a receipt (BC14, ADR 0135). */
export interface InvoiceLikeReceipt {
  readonly receiptId: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: LocalDate;
  /** With VAT. */
  readonly amountCents: number;
}
/** An invoice can be dated before the purchase was paid; one much older is not compared. */
const INVOICE_DAYS = 60;
/** How long what was paid back is named, so that a bank's file read again finds it (ADR 0178). */
const REPAID_DAYS = 100;
const REPAID_ROWS = 2_000;

/** What one person got back on one day. */
export interface RepaidTotal {
  readonly name: string;
  readonly repaidOn: LocalDate;
  readonly amountCents: number;
}
function repaidTotals(rows: readonly ExpenseReceiptRow[]): RepaidTotal[] {
  const totals = new Map<string, RepaidTotal>();
  for (const { submittedBy, submitterName: name, repaidOn, amountCents } of rows) {
    if (repaidOn === null) continue;
    const key = `${submittedBy}|${repaidOn}`;
    const known = totals.get(key)?.amountCents ?? 0;
    totals.set(key, { name, repaidOn, amountCents: known + amountCents });
  }
  return [...totals.values()];
}

/**
 * What is still to pay back, whatever the day of the expense (ADR 0037 amendment of 26 December
 * 2026): approved receipts with neither a day of repayment nor "no repayment needed", oldest
 * first. With them the supplier invoices that look like the same purchase, paid or not: a note, so
 * that the company doesn't pay twice (ADR 0135). `repaid` is what each person got back lately, per
 * day. Administrators only.
 */
export async function receiptsToRepay(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
): Promise<
  Result<{
    complete: boolean;
    receipts: ExpenseReceiptView[];
    invoices: InvoiceLikeReceipt[];
    repaid: RepaidTotal[];
  }>
> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const rows = await deps.expenseReceipts.listToRepay(RECEIPTS_PER_LIST + 1);
  const listed = rows.slice(0, RECEIPTS_PER_LIST);
  const oldest = listed[0]?.spentOn;
  const invoices =
    oldest === undefined
      ? []
      : await deps.expenseReceipts.supplierInvoicesSince(addDays(oldest, -INVOICE_DAYS));
  const byId = new Map(invoices.map((invoice) => [invoice.id, invoice]));
  return ok({
    complete: rows.length <= RECEIPTS_PER_LIST,
    receipts: listed.map((row) => view(row, actor)),
    invoices: receiptMatches(invoices, listed).flatMap(({ invoiceId, receiptId }) => {
      const invoice = byId.get(invoiceId);
      if (invoice === undefined) return [];
      const { supplierName, number, issuedOn, totalCents } = invoice;
      return [{ receiptId, supplierName, number, issuedOn, amountCents: totalCents }];
    }),
    repaid: repaidTotals(
      await deps.expenseReceipts.listRepaidSince(
        addDays(await today(deps), -REPAID_DAYS),
        REPAID_ROWS,
      ),
    ),
  });
}

/** Most receipts one repayment covers; a person rarely has more in a month. */
export const REPAYMENT_MAX_RECEIPTS = 200;

/**
 * Records that the company paid these approved receipts back on a day, or with `notNeeded` that
 * it paid them itself, or clears both with null (ADR 0037 amendments of 24 and 26 December 2026).
 * Administrators only. All or nothing: an unknown
 * receipt or one that is not approved changes none. Sending the same again changes nothing. Flie
 * makes no payment.
 */
export async function recordRepayment(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<
  Result<{ receiptIds: readonly string[]; repaidOn: LocalDate | null; notNeeded: boolean }>
> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const given = body['receiptIds'];
  if (
    !Array.isArray(given) ||
    given.length === 0 ||
    !given.every((id): id is string => typeof id === 'string' && UUID.test(id))
  )
    return fail({ kind: 'invalid', field: 'receiptIds', reason: 'uuid' });
  const receiptIds = [...new Set(given)];
  if (receiptIds.length > REPAYMENT_MAX_RECEIPTS)
    return fail({ kind: 'invalid', field: 'receiptIds', reason: 'too-many' });
  const repaidOn = body['repaidOn'];
  if (repaidOn !== null && !isLocalDate(repaidOn))
    return fail({ kind: 'invalid', field: 'repaidOn', reason: 'date' });
  const notNeeded = body['notNeeded'] ?? false;
  if (typeof notNeeded !== 'boolean' || (notNeeded && repaidOn !== null))
    return fail({ kind: 'invalid', field: 'notNeeded', reason: 'choice' });
  if (repaidOn !== null && repaidOn > (await today(deps)))
    return fail({ kind: 'invalid', field: 'repaidOn', reason: 'not-after-today' });
  const stored = await deps.expenseReceipts.statesOf(receiptIds);
  if (stored.length !== receiptIds.length || stored.some((one) => one.state === 'reserved'))
    return fail({ kind: 'not-found' });
  if (stored.some((one) => one.state !== 'approved'))
    return fail({ kind: 'conflict', reason: 'not-approved' });
  if (repaidOn !== null && stored.some((one) => one.spentOn > repaidOn))
    return fail({ kind: 'invalid', field: 'repaidOn', reason: 'before-expense' });
  await deps.expenseReceipts.setRepaid(
    receiptIds,
    { repaidOn, repaymentNotNeeded: notNeeded },
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  return ok({ receiptIds, repaidOn, notNeeded });
}

/**
 * Sends a rejected receipt again with corrected details and, optionally, a new photo (ADR 0037
 * amendment, 3 December 2026). Only the person who submitted it may, only while it is rejected and
 * at the version they saw; the day is checked against their assignments as on a first submission.
 * The rejection stays in the receipt's history. The client's mutation id makes a resend a replay;
 * the same id with anything else is refused as mutation-reused.
 */
export async function resubmitReceipt(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
  image: ReceiptImage | null,
): Promise<Result<{ receipt: ExpenseReceiptView; replayed: boolean }>> {
  const found = await visibleReceipt(deps, actor, id);
  if (!found.ok) return found;
  const { receipt, relation } = found.value;
  const me = found.value.actor;
  // A reviewer sees the receipt but may not change what the worker claims.
  if (!relation.owner) return fail({ kind: 'forbidden' });
  const input = readResubmission(asBody(raw), await today(deps));
  if (!('details' in input)) return fail({ kind: 'invalid', ...input });
  let type: PhotoType | null = null;
  if (image !== null) {
    if (image.bytes.byteLength === 0 || image.bytes.byteLength > PHOTO_MAX_BYTES)
      return fail({ kind: 'invalid', field: 'image', reason: 'size' });
    type = sniffPhotoType(image.bytes);
    if (type === null || !isPhotoType(image.declaredType) || image.declaredType !== type)
      return fail({ kind: 'invalid', field: 'image', reason: 'type' });
  }
  const imageSha = image === null ? null : await deps.sha256Hex(image.bytes);
  const requestSha256 = await deps.sha256Hex(
    new TextEncoder().encode(resubmissionFingerprint(input.details, imageSha)),
  );

  // A resend after a lost answer: the same receipt and the same request answer with the receipt.
  const earlier = await deps.expenseReceipts.findResubmission(input.mutationId);
  if (earlier !== null) {
    if (earlier.receiptId !== receipt.id || earlier.requestSha256 !== requestSha256)
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    return ok({ receipt: view(receipt, me), replayed: true });
  }
  if (!resubmittable(receipt.state)) return fail({ kind: 'conflict', reason: 'not-rejected' });
  if (receipt.version !== input.version)
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (receipt.rejections.length >= RESUBMISSIONS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-resubmissions' });

  const worker = await deps.store.findWorkerByUser(me.userId);
  if (worker === null) return fail({ kind: 'forbidden' });
  if (!worker.active) return fail({ kind: 'conflict', reason: 'worker-inactive' });
  const { details } = input;
  // As on a first submission: a site the person worked on that day, their own work order there.
  const assigned = await deps.store.worksiteIdsForUser(me.userId, details.spentOn);
  if (!assigned.includes(details.worksiteId)) return fail({ kind: 'not-found' });
  if (details.workOrderId !== null) {
    const order = await deps.workOrders.get(details.workOrderId);
    if (order?.worksiteId !== details.worksiteId || order.assigneeWorkerId !== worker.id)
      return fail({ kind: 'not-found' });
  }
  if ((await deps.expenseReceipts.countOpen(me.userId)) >= OPEN_RECEIPTS_PER_PERSON)
    return fail({ kind: 'conflict', reason: 'too-many-receipts' });

  let stored: ReceiptImageRef | null = null;
  if (image !== null && type !== null && imageSha !== null) {
    const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
    if (exceedsBudget(usage.bytes, image.bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
      return fail({ kind: 'conflict', reason: 'storage-budget' });
    stored = {
      objectKey: newObjectKey('receipts', () => deps.random.uuid()),
      contentType: type,
      sizeBytes: image.bytes.byteLength,
      sha256: imageSha,
    };
    await deps.objects.put(stored.objectKey, image.bytes, { contentType: type });
  }
  const changed = await deps.expenseReceipts.resubmit({
    id: receipt.id,
    submittedBy: me.userId,
    expectedVersion: input.version,
    details,
    image: stored,
    mutationId: input.mutationId,
    requestSha256,
    at: new Date(deps.clock.now()).toISOString(),
  });
  if (!changed) {
    if (stored !== null) await deps.objects.delete(stored.objectKey);
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  }
  // The rejected photo was replaced: it is no longer the receipt's and leaves the bucket.
  if (stored !== null && receipt.objectKey !== null) await deps.objects.delete(receipt.objectKey);
  const after = await deps.expenseReceipts.get(receipt.id);
  if (after === null) return fail({ kind: 'not-found' });
  return ok({ receipt: view(after, me), replayed: false });
}

/** The sites a person may file a receipt for, by day, over the days a receipt may cover. */
/**
 * Takes back a receipt sent by mistake, while nobody has decided about it (ADR 0037 amendment of
 * 26 December 2026). The receipt, its photo and its audit events go. One that was rejected before
 * stays, since its history says what somebody decided. Only the person who sent it.
 */
export async function withdrawReceipt(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly withdrawn: true }>> {
  const found = await visibleReceipt(deps, actor, id);
  if (!found.ok) return found;
  const { receipt, relation } = found.value;
  if (!relation.owner) return fail({ kind: 'forbidden' });
  const version = asBody(raw)['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (!decidable(receipt.state) || receipt.rejections.length > 0)
    return fail({ kind: 'conflict', reason: 'already-decided' });
  // From here nobody can decide about it any more, so the photo of a decided receipt never goes.
  if (!(await deps.expenseReceipts.withdraw(receipt.id, version)))
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (receipt.objectKey !== null) await deps.objects.delete(receipt.objectKey);
  await deps.expenseReceipts.deleteReservation(receipt.id);
  return ok({ withdrawn: true });
}

export interface ReceiptSites {
  readonly from: LocalDate;
  readonly to: LocalDate;
  /**
   * Whether the company asks workers for the supplier and the invoice number on the form (company
   * choice, off by default). The server accepts them either way.
   */
  readonly askInvoiceFields: boolean;
  readonly periods: readonly {
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly from: LocalDate;
    readonly to: LocalDate;
  }[];
}

/**
 * The reader's own assignment periods over the days a receipt may cover, so the phone can offer
 * the sites of the day the person paid, also offline. Only the reader's own; the server checks
 * the chosen day again when the receipt arrives.
 */
export async function receiptSites(
  deps: ExpenseReceiptDeps,
  actor: Actor | null,
  choices: CompanyChoicesStore,
): Promise<Result<ReceiptSites>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const to = await today(deps);
  const from = addDays(to, -SPENT_ON_MAX_AGE_DAYS);
  const askInvoiceFields = (await currentChoices(choices)).workerInvoiceFields;
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null || !worker.active) return ok({ from, to, askInvoiceFields, periods: [] });
  const [assignments, engagements] = await Promise.all([
    deps.store.listAssignmentsForWorker(worker.id),
    deps.store.listEngagements(worker.id),
  ]);
  const periods = assignedPeriods(assignments, engagements, from, to);
  const ids = [...new Set(periods.map((period) => period.worksiteId))];
  const labels = new Map(
    (ids.length === 0 ? [] : await deps.store.listWorksites(ids)).map((site) => [
      site.id,
      site.label,
    ]),
  );
  return ok({
    from,
    to,
    askInvoiceFields,
    periods: periods.map((period) => ({
      worksiteId: period.worksiteId,
      worksiteLabel: labels.get(period.worksiteId) ?? '',
      from: period.from,
      to: period.to,
    })),
  });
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

/** Today for the company, and the instant before which decided receipts are past their period. */
export interface ReceiptPeriod {
  readonly day: LocalDate;
  readonly before: string;
}

/** Read once a night and shared with the purchases that follow the same period (ADR 0086). */
export async function receiptPeriod(
  deps: Pick<ExpenseReceiptDeps, 'retention' | 'companyTimeZone'>,
  now: string,
): Promise<ReceiptPeriod> {
  const [policy, timeZone] = await Promise.all([
    deps.retention.getPolicy(),
    deps.companyTimeZone(),
  ]);
  const day = localDateIn(new Date(now), timeZone);
  return { day, before: startOfLocalDay(receiptCutoffDay(day, policy.receiptYears), timeZone) };
}

/**
 * Deletes decided receipts, image and record, after 31 December of the year that is the
 * receipt period (its own setting under Record retention, not the photos') after the year of the
 * decision, in the company's time zone. A receipt waiting for a decision is never deleted here,
 * nor one the company's invoice archive keeps until a later day (ADR 0045).
 * Objects go first, so a failure leaves the records for the next run. Safe to repeat.
 */
export async function sweepExpiredReceipts(
  deps: ExpenseReceiptDeps,
  { day, before }: ReceiptPeriod,
  maxPerRun = 200,
): Promise<number> {
  let removed = 0;
  while (removed < maxPerRun) {
    const batch = await deps.expenseReceipts.expired(
      before,
      day,
      Math.min(100, maxPerRun - removed),
    );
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
  period: ReceiptPeriod,
): Promise<{ expiredReceipts: number; receiptReservations: number }> {
  const expiredReceipts = await sweepExpiredReceipts(deps, period);
  const receiptReservations = await sweepReceiptReservations(deps, now, 100);
  return { expiredReceipts, receiptReservations };
}
