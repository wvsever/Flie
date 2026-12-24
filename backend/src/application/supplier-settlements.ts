/**
 * Supplier invoices to pay, and what settled them (BC70, ADR 0135), for administrators only. The
 * browser sorts them by due day beside the withholding checks; the server keeps each link once and
 * refuses one that settles more than the invoice asks or than the payment or credit note holds.
 * Flie pays nothing and prepares no transfer.
 */
import type { LocalDate } from '../domain/dates';
import { localDateIn } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { SupplierInvoice, SupplierInvoiceKind } from '../domain/supplier-invoices';
import {
  readSettlement,
  sameSettlement,
  type Settlement,
  type SettlementFields,
} from '../domain/supplier-settlements';
import type { Actor } from './identity-ports';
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

export interface SettlementStore {
  documents(limit: number): Promise<PayableDocument[]>;
  settlements(): Promise<ListedSettlement[]>;
  unlinkedPayments(): Promise<UnlinkedPayment[]>;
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
  const [documents, settlements, payments] = await Promise.all([
    deps.settlements.documents(SUPPLIER_INVOICES_LIMIT + 1),
    deps.settlements.settlements(),
    deps.settlements.unlinkedPayments(),
  ]);
  return ok({
    documents: documents.slice(0, SUPPLIER_INVOICES_LIMIT),
    settlements,
    payments,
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
    ? invalid('amountCents', 'over-invoice')
    : null;
}

/** Links one payment or credit note to an invoice, once. */
export async function addSettlement(
  deps: SettlementDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<{ readonly settlement: Settlement; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const invoice = UUID.test(invoiceId) ? await deps.supplierInvoices.get(invoiceId) : null;
  if (invoice?.kind !== 'invoice') return fail({ kind: 'not-found' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const now = new Date(deps.clock.now());
  const read = readSettlement(body, localDateIn(now, await deps.companyTimeZone()));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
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
