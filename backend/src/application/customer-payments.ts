/**
 * What customers paid on issued invoices, and the reminders the office sent (BC66, ADR 0133), for
 * administrators only, while the company choice `customerPayments` is on. Like the invoices
 * themselves, anyone else gets 404. The browser works out what is open and how late it is; the
 * server keeps the entries, once each, and audits them without amounts. An entry is never changed:
 * a mistake is removed and recorded again. While the choice is off nothing is listed or added; an
 * entry can still be removed and the period keeps running.
 */
import {
  ENTRIES_PER_INVOICE,
  readCollection,
  readEntry,
  sameEntry,
  type Collection,
  type CustomerKind,
  type PaymentEntry,
} from '../domain/customer-payments';
import type { LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { checkCutoffDay } from '../domain/withholding-checks';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** At most this many invoices are returned, latest first. */
export const PAID_INVOICES_LIMIT = 1000;

/** An issued invoice with what a reminder letter needs from it. */
export interface CollectedInvoice {
  readonly id: string;
  readonly number: string;
  readonly projectLabel: string;
  readonly billToName: string;
  readonly billToAddress: string;
  readonly billToVatNumber: string | null;
  readonly customerReference: string | null;
  readonly issuedOn: LocalDate;
  readonly dueOn: LocalDate | null;
  readonly grossCents: number;
  /** What issued credit notes took off, as a positive amount. */
  readonly creditedCents: number;
  /** Money the customer holds back from it and has not released yet (BC68, ADR 0172). */
  readonly heldCents: number;
  readonly sellerName: string;
  readonly sellerAddress: string;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
  readonly customerKind: CustomerKind;
  readonly disputedSince: LocalDate | null;
  /** 0 until the office first said something about it. */
  readonly version: number;
  /** By day, oldest first. */
  readonly entries: readonly PaymentEntry[];
}

export interface CustomerPaymentStore {
  /** Issued invoices from `since` on, and older ones that still have an entry; latest first. */
  list(since: LocalDate, limit: number): Promise<CollectedInvoice[]>;
  /** The day an invoice was issued; null for a draft, a credit note or none. */
  issuedOn(invoiceId: string): Promise<LocalDate | null>;
  entry(id: string): Promise<PaymentEntry | null>;
  entryCount(invoiceId: string): Promise<number>;
  add(value: PaymentEntry, actorId: string): Promise<'added' | 'duplicate'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  collection(invoiceId: string): Promise<Collection | null>;
  /** Writes `value` over the version before it (none for version 1); false when that changed. */
  saveCollection(value: Collection, actorId: string, at: string): Promise<boolean>;
}

export interface CustomerPaymentDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly customerPayments: CustomerPaymentStore;
}

export interface CustomerPayments {
  readonly enabled: boolean;
  /** Years after an invoice its entries are kept. */
  readonly years: number;
  readonly invoices: readonly CollectedInvoice[];
  /** Whether older invoices were left out. */
  readonly truncated: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const nowOf = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'not-found' });
}

export async function listCustomerPayments(
  deps: CustomerPaymentDeps,
  actor: Actor | null,
): Promise<Result<CustomerPayments>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { customerPayments: enabled, paymentYears: years } = await currentChoices(deps.choices);
  const invoices = enabled
    ? await deps.customerPayments.list(
        checkCutoffDay(await today(deps), years),
        PAID_INVOICES_LIMIT + 1,
      )
    : [];
  return ok({
    enabled,
    years,
    invoices: invoices.slice(0, PAID_INVOICES_LIMIT),
    truncated: invoices.length > PAID_INVOICES_LIMIT,
  });
}

/** An administrator, the choice on, and an issued invoice: the day it was issued. */
async function issuedInvoice(
  deps: CustomerPaymentDeps,
  invoiceId: string,
): Promise<Result<LocalDate>> {
  const choices = await currentChoices(deps.choices);
  if (!choices.customerPayments) return fail({ kind: 'conflict', reason: 'switched-off' });
  const issuedOn = UUID.test(invoiceId) ? await deps.customerPayments.issuedOn(invoiceId) : null;
  return issuedOn === null ? fail({ kind: 'not-found' }) : ok(issuedOn);
}

/** Records money or a reminder once. The browser chooses the id, so a repeat returns the same one. */
export async function addPaymentEntry(
  deps: CustomerPaymentDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<{ readonly entry: PaymentEntry; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const issued = await issuedInvoice(deps, invoiceId);
  if (!issued.ok) return issued;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readEntry(body, issued.value, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.customerPayments.entry(id);
  if (existing !== null)
    return existing.invoiceId === invoiceId && sameEntry(existing, read.fields)
      ? ok({ entry: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.customerPayments.entryCount(invoiceId)) >= ENTRIES_PER_INVOICE)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const entry: PaymentEntry = { id, invoiceId, ...read.fields, recordedAt: nowOf(deps) };
  return (await deps.customerPayments.add(entry, allowed.value.userId)) === 'added'
    ? ok({ entry, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Removes an entry, also while the choice is off. */
export async function removePaymentEntry(
  deps: CustomerPaymentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) &&
    (await deps.customerPayments.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Saves what kind of customer it is and whether they dispute the invoice; a repeat answers alike. */
export async function saveCollection(
  deps: CustomerPaymentDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<Collection>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const issued = await issuedInvoice(deps, invoiceId);
  if (!issued.ok) return issued;
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readCollection(body, issued.value, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.customerPayments.collection(invoiceId);
  if (
    stored !== null &&
    stored.customerKind === read.fields.customerKind &&
    stored.disputedSince === read.fields.disputedSince &&
    (stored.version === version || stored.version === version + 1)
  )
    return ok(stored);
  const next: Collection = { invoiceId, ...read.fields, version: version + 1 };
  return (stored?.version ?? 0) === version &&
    (await deps.customerPayments.saveCollection(next, allowed.value.userId, nowOf(deps)))
    ? ok(next)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
