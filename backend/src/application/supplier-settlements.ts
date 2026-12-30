/**
 * Supplier invoices to pay, and what settled them (BC70, ADR 0135), for administrators only. The
 * browser sorts them by due day beside the withholding checks; the server keeps each link once and
 * refuses one that settles more than the invoice asks or than the payment or credit note holds.
 * Flie pays nothing. A payment file for the bank is made in the browser; the server only remembers
 * which invoices went into one, never an account number (ADR 0179).
 */
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import { receiptMatches, type ComparedReceipt, type ReceiptMatch } from '../domain/receipt-matches';
import { hasPermission } from '../domain/roles';
import type { SupplierInvoice, SupplierInvoiceKind } from '../domain/supplier-invoices';
import {
  readSettlement,
  sameSettlement,
  type Settlement,
  type SettlementFields,
} from '../domain/supplier-settlements';
import { addDays } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { asBody } from './records';
import { fail, ok, type Result } from './result';
import { SUPPLIER_INVOICES_LIMIT, type SupplierInvoiceStore } from './supplier-invoices';

/** A link as listed. */
export interface ListedSettlement extends Settlement {
  /** The day of the payment or credit note it names, or the typed day. */
  readonly on: LocalDate;
  /** True once the payment it names was corrected to "not made": it settles nothing then. */
  readonly cancelled: boolean;
}

export interface PayableDocument {
  readonly id: string;
  readonly kind: SupplierInvoiceKind;
  readonly companyNumber: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: LocalDate;
  readonly dueOn: LocalDate | null;
  readonly projectId: string | null;
  readonly netCents: number;
  readonly vatCents: number;
  /** What an invoice still asks, or what a credit note still has to set off; with VAT. */
  readonly openCents: number;
  /** What the company holds back of it until a release (BC68); part of what is open. */
  readonly heldCents: number;
  /** What the company contested and is still in dispute (BC124); part of what is open. */
  readonly disputedCents: number;
  /** Whether a person approved it against its order (BC13); null without an order. */
  readonly approval: 'open' | 'approved' | null;
}

/** A recorded payment with an amount no invoice is linked to yet. */
export interface UnlinkedPayment {
  readonly paymentId: string;
  readonly companyNumber: string;
  readonly paidOn: LocalDate;
  readonly invoiceReference: string | null;
  /** What was paid and withheld together. */
  readonly totalCents: number;
  readonly leftCents: number;
}

/** An invoice that went into a payment file; whether the bank paid it is not known. */
export interface FiledInvoice {
  readonly fileId: string;
  readonly invoiceId: string;
  readonly amountCents: number;
  /** The day the bank was asked to pay. */
  readonly payOn: LocalDate;
  readonly madeAt: string;
}
/** An invoice can follow the purchase; one much later is not compared. */
const RECEIPT_DAYS = 60;
/** At most this many invoices in one payment file. */
export const PAYMENT_FILE_LINES_MAX = 200;

export interface SettlementStore {
  /** Invoices in a payment file, latest file first. */
  filed(): Promise<FiledInvoice[]>;
  file(fileId: string): Promise<FiledInvoice[]>;
  /** False when an invoice is gone, or the file was stored meanwhile. */
  addFile(lines: readonly FiledInvoice[], actorId: string): Promise<boolean>;
  /** False when there was nothing to remove. */
  removeFile(fileId: string, actorId: string, at: string): Promise<boolean>;
  documents(limit: number): Promise<PayableDocument[]>;
  settlements(): Promise<ListedSettlement[]>;
  unlinkedPayments(): Promise<UnlinkedPayment[]>;
  /** Receipts waiting or approved, spent on that day or later, latest first. */
  receipts(since: LocalDate): Promise<ComparedReceipt[]>;
  get(id: string): Promise<Settlement | null>;
  /** What an invoice still asks or a credit note still holds; null when there is none. */
  openCents(documentId: string): Promise<number | null>;
  /** The company of a recorded payment and what of it no invoice names; null when there is none. */
  payment(paymentId: string): Promise<Omit<UnlinkedPayment, 'paymentId'> | null>;
  /** 'refused' when the invoice, payment or credit note no longer has that much open. */
  add(value: Settlement, actorId: string): Promise<'added' | 'duplicate' | 'refused'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface SettlementDeps {
  readonly settlements: SettlementStore;
  readonly supplierInvoices: Pick<SupplierInvoiceStore, 'get'>;
  readonly clock: { now(): string };
  readonly companyTimeZone: () => Promise<string>;
}

export interface ToPay {
  /** Invoices and credit notes, latest first. */
  readonly documents: readonly PayableDocument[];
  readonly settlements: readonly ListedSettlement[];
  readonly payments: readonly UnlinkedPayment[];
  readonly filed: readonly FiledInvoice[];
  /** Receipts of workers that look like an invoice still open: a note, never a link (BC14). */
  readonly receipts: readonly ReceiptMatch[];
  /** Whether older documents were left out. */
  readonly truncated: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listToPay(deps: SettlementDeps, actor: Actor | null): Promise<Result<ToPay>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [documents, settlements, payments, filed] = await Promise.all([
    deps.settlements.documents(SUPPLIER_INVOICES_LIMIT + 1),
    deps.settlements.settlements(),
    deps.settlements.unlinkedPayments(),
    deps.settlements.filed(),
  ]);
  const open = documents
    .slice(0, SUPPLIER_INVOICES_LIMIT)
    .filter(({ kind, openCents }) => kind === 'invoice' && openCents > 0);
  const oldest = open.at(-1)?.issuedOn;
  const receipts =
    oldest === undefined
      ? []
      : receiptMatches(
          open.map((one) => ({ ...one, totalCents: one.netCents + one.vatCents })),
          await deps.settlements.receipts(addDays(oldest, -RECEIPT_DAYS)),
        );
  return ok({
    receipts,
    documents: documents.slice(0, SUPPLIER_INVOICES_LIMIT),
    settlements,
    payments,
    filed,
    truncated: documents.length > SUPPLIER_INVOICES_LIMIT,
  });
}

/** Why a link cannot be made, or null: another company's, or more than there is. */
async function refusal(
  deps: SettlementDeps,
  invoice: SupplierInvoice,
  { paymentId, creditNoteId, amountCents }: SettlementFields,
): Promise<Result<never> | null> {
  const invalid = (field: string, reason: string): Result<never> =>
    fail({ kind: 'invalid', field, reason });
  if (paymentId !== null) {
    const payment = await deps.settlements.payment(paymentId);
    if (payment === null) return invalid('paymentId', 'unknown');
    if (payment.companyNumber !== invoice.companyNumber)
      return invalid('paymentId', 'other-company');
    if (amountCents > payment.leftCents) return invalid('amountCents', 'over-payment');
  }
  if (creditNoteId !== null) {
    const note = await deps.supplierInvoices.get(creditNoteId);
    if (note?.kind !== 'credit-note') return invalid('creditNoteId', 'unknown');
    if (note.companyNumber !== invoice.companyNumber)
      return invalid('creditNoteId', 'other-company');
    if (amountCents > ((await deps.settlements.openCents(creditNoteId)) ?? 0))
      return invalid('amountCents', 'over-credit-note');
  }
  return amountCents > ((await deps.settlements.openCents(invoice.id)) ?? 0)
    ? invalid('amountCents', invoice.kind === 'invoice' ? 'over-invoice' : 'over-credit-note')
    : null;
}

/**
 * Links one payment or credit note to an invoice, once. A credit note itself takes only a typed day:
 * the day the supplier paid it back.
 */
export async function addSettlement(
  deps: SettlementDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<{ readonly settlement: Settlement; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const invoice = UUID.test(invoiceId) ? await deps.supplierInvoices.get(invoiceId) : null;
  if (invoice === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const now = new Date(deps.clock.now());
  const read = readSettlement(body, localDateIn(now, await deps.companyTimeZone()));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (invoice.kind === 'credit-note' && read.fields.paidOn === null)
    return fail({ kind: 'invalid', field: 'paidOn', reason: 'refund-day' });
  const existing = await deps.settlements.get(id);
  if (existing !== null)
    return existing.invoiceId === invoiceId && sameSettlement(existing, read.fields)
      ? ok({ settlement: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const refused = await refusal(deps, invoice, read.fields);
  if (refused !== null) return refused;
  const settlement: Settlement = {
    id,
    invoiceId,
    ...read.fields,
    recordedAt: now.toISOString(),
  };
  const added = await deps.settlements.add(settlement, allowed.value.userId);
  if (added === 'added') return ok({ settlement, replayed: false });
  return fail({
    kind: 'conflict',
    reason: added === 'duplicate' ? 'mutation-reused' : 'already-settled',
  });
}

export async function removeSettlement(
  deps: SettlementDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.settlements.remove(id, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/**
 * Remembers which invoices went into a payment file, before the browser hands it over. It pays
 * nothing and settles nothing: the payment itself is recorded once the bank made it.
 */
export async function addPaymentFile(
  deps: SettlementDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly fileId: string; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const invalid = (field: string, reason: string): Result<never> =>
    fail({ kind: 'invalid', field, reason });
  const body = asBody(raw);
  const { id: fileId, payOn, lines: asked } = body;
  if (typeof fileId !== 'string' || !UUID.test(fileId)) return invalid('id', 'uuid');
  const now = new Date(deps.clock.now());
  if (!isLocalDate(payOn)) return invalid('payOn', 'date');
  if (!Array.isArray(asked) || asked.length === 0 || asked.length > PAYMENT_FILE_LINES_MAX)
    return invalid('lines', 'range');
  const lines: FiledInvoice[] = [];
  for (const line of asked.map(asBody)) {
    const { invoiceId, amountCents } = line;
    if (typeof invoiceId !== 'string' || !UUID.test(invoiceId)) return invalid('invoiceId', 'uuid');
    if (lines.some((other) => other.invoiceId === invoiceId)) return invalid('lines', 'twice');
    if (typeof amountCents !== 'number' || !Number.isSafeInteger(amountCents) || amountCents < 1)
      return invalid('amountCents', 'range');
    lines.push({ fileId, invoiceId, amountCents, payOn, madeAt: now.toISOString() });
  }
  const stored = await deps.settlements.file(fileId);
  if (stored.length > 0)
    return stored.length === lines.length &&
      lines.every((line) =>
        stored.some(
          (other) =>
            other.invoiceId === line.invoiceId &&
            other.amountCents === line.amountCents &&
            other.payOn === line.payOn,
        ),
      )
      ? ok({ fileId, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (payOn < localDateIn(now, await deps.companyTimeZone())) return invalid('payOn', 'past');
  const open = new Map(
    (await deps.settlements.documents(SUPPLIER_INVOICES_LIMIT))
      .filter(({ kind }) => kind === 'invoice')
      .map((document) => [document.id, document.openCents]),
  );
  for (const { invoiceId, amountCents } of lines) {
    const cents = open.get(invoiceId);
    if (cents === undefined) return invalid('invoiceId', 'unknown');
    if (amountCents > cents) return invalid('amountCents', 'over-invoice');
  }
  return (await deps.settlements.addFile(lines, allowed.value.userId))
    ? ok({ fileId, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Forgets a payment file that was not given to the bank. */
export async function removePaymentFile(
  deps: SettlementDeps,
  actor: Actor | null,
  fileId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(fileId) && (await deps.settlements.removeFile(fileId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
