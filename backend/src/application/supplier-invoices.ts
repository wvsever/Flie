/**
 * Invoices received from suppliers (BC38, ADR 0080), for administrators only: a sole trader's
 * invoice is personal data. A document is recorded once and never changed, except for the project
 * a person links it to; a mistake is removed and recorded again.
 */
import { hasPermission } from '../domain/roles';
import {
  readSupplierInvoice,
  sameSupplierInvoice,
  type SupplierInvoice,
} from '../domain/supplier-invoices';
import { isInboxReference } from './e-invoice-inbox';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

/** At most this many are returned, latest invoice day first. */
export const SUPPLIER_INVOICES_LIMIT = 1000;

/** The document in the provider's inbox that an invoice was recorded from (ADR 0185). */
export interface ReceivedFrom {
  readonly provider: string;
  readonly reference: string;
}

export interface SupplierInvoiceStore {
  list(limit: number): Promise<SupplierInvoice[]>;
  get(id: string): Promise<SupplierInvoice | null>;
  /** 'duplicate' when the id exists, 'already-recorded' when the same document does. */
  add(
    value: SupplierInvoice,
    received: ReceivedFrom | null,
  ): Promise<'added' | 'duplicate' | 'already-recorded'>;
  /** Links it to a project, or to none; false when it is gone. */
  setProject(id: string, projectId: string | null, actorId: string, at: string): Promise<boolean>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface SupplierInvoiceDeps {
  readonly supplierInvoices: SupplierInvoiceStore;
  readonly store: Pick<SiteStore, 'getProject'>;
  readonly clock: { now(): string };
  readonly years: { counterpartyPaymentYears(): Promise<number> };
  /** The name of the configured Peppol provider, or null. */
  readonly provider: string | null;
  /** What people call it, and whether it is a test environment. */
  readonly providerLabel: string | null;
  readonly providerTest: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export interface SupplierInvoiceListing {
  readonly invoices: readonly SupplierInvoice[];
  /** Whether older ones were left out. */
  readonly truncated: boolean;
  /** How many years they are kept, as payments are. */
  readonly years: number;
  /** The Peppol provider whose inbox can be read, or null. */
  readonly provider: string | null;
  readonly providerLabel: string | null;
  readonly providerTest: boolean;
}

export async function listSupplierInvoices(
  deps: SupplierInvoiceDeps,
  actor: Actor | null,
): Promise<Result<SupplierInvoiceListing>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [invoices, years] = await Promise.all([
    deps.supplierInvoices.list(SUPPLIER_INVOICES_LIMIT + 1),
    deps.years.counterpartyPaymentYears(),
  ]);
  return ok({
    invoices: invoices.slice(0, SUPPLIER_INVOICES_LIMIT),
    truncated: invoices.length > SUPPLIER_INVOICES_LIMIT,
    years,
    provider: deps.provider,
    providerLabel: deps.providerLabel,
    providerTest: deps.providerTest,
  });
}

/** Undefined when the value names no project. */
async function readProject(
  deps: SupplierInvoiceDeps,
  value: unknown,
): Promise<string | null | undefined> {
  if (value === undefined || value === null) return null;
  return typeof value === 'string' &&
    UUID.test(value) &&
    (await deps.store.getProject(value)) !== null
    ? value
    : undefined;
}

/** Records a document once. The browser chooses the id, so a repeated request returns the same one. */
export async function recordSupplierInvoice(
  deps: SupplierInvoiceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ invoice: SupplierInvoice; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readSupplierInvoice(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // Whatever its project is now: a person may have linked it since the first request.
  const existing = await deps.supplierInvoices.get(id);
  if (existing !== null)
    return sameSupplierInvoice(existing, read.fields)
      ? ok({ invoice: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const projectId = await readProject(deps, body['projectId']);
  if (projectId === undefined)
    return fail({ kind: 'invalid', field: 'projectId', reason: 'unknown' });
  const reference = body['receivedReference'] ?? null;
  if (reference !== null && !isInboxReference(reference))
    return fail({ kind: 'invalid', field: 'receivedReference', reason: 'format' });
  if (reference !== null && deps.provider === null)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const invoice: SupplierInvoice = {
    id,
    ...read.fields,
    projectId,
    recordedBy: allowed.value.userId,
    recordedAt: new Date(deps.clock.now()).toISOString(),
  };
  const added = await deps.supplierInvoices.add(
    invoice,
    reference === null || deps.provider === null ? null : { provider: deps.provider, reference },
  );
  if (added === 'already-recorded') return fail({ kind: 'conflict', reason: 'already-recorded' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ invoice, replayed: false });
}

/** Links a document to a project, or to none. The last choice counts. */
export async function linkSupplierInvoice(
  deps: SupplierInvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ projectId: string | null }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const projectId = await readProject(deps, asBody(raw)['projectId']);
  if (projectId === undefined)
    return fail({ kind: 'invalid', field: 'projectId', reason: 'unknown' });
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) &&
    (await deps.supplierInvoices.setProject(id, projectId, allowed.value.userId, now))
    ? ok({ projectId })
    : fail({ kind: 'not-found' });
}

export async function removeSupplierInvoice(
  deps: SupplierInvoiceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.supplierInvoices.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
