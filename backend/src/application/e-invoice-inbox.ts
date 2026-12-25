/**
 * Invoices that suppliers sent over Peppol, read from the provider the installation configured
 * (BC38, ADR 0185), for administrators only. Flie asks when somebody presses, keeps no copy and
 * records nothing by itself: the browser reads the document, and a person saves it as any other
 * received invoice (ADR 0080). The server only remembers which documents were dealt with.
 */
import { hasPermission } from '../domain/roles';
import type { EInvoiceProvider, InboxDocument, ReceiptStore } from './e-invoice-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

export interface InboxDeps extends Pick<SiteDeps, 'clock'> {
  readonly receipts: ReceiptStore;
  /** Null unless the installation configured one. */
  readonly provider: EInvoiceProvider | null;
}

/** At most this many are offered at once; the rest follows as these are dealt with. */
export const INBOX_LIMIT = 50;

const REFERENCE = /^[A-Za-z0-9._:-]{1,200}$/;
export const isInboxReference = (value: unknown): value is string =>
  typeof value === 'string' && REFERENCE.test(value);

function access(deps: InboxDeps, actor: Actor | null): Result<EInvoiceProvider> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return deps.provider === null
    ? fail({ kind: 'conflict', reason: 'switched-off' })
    : ok(deps.provider);
}

export async function listInbox(
  deps: InboxDeps,
  actor: Actor | null,
): Promise<Result<{ readonly documents: readonly InboxDocument[]; readonly truncated: boolean }>> {
  const allowed = access(deps, actor);
  if (!allowed.ok) return allowed;
  const answer = await allowed.value.inbox();
  if (!answer.ok) return fail({ kind: 'unavailable', reason: answer.reason });
  // A reference Flie could not ask for again is no use to the office.
  const readable = answer.documents.filter((document) => isInboxReference(document.reference));
  const handled = await deps.receipts.handled(
    allowed.value.name,
    readable.map((document) => document.reference),
  );
  const open = readable.filter((document) => !handled.has(document.reference));
  return ok({ documents: open.slice(0, INBOX_LIMIT), truncated: open.length > INBOX_LIMIT });
}

export async function readInboxDocument(
  deps: InboxDeps,
  actor: Actor | null,
  reference: unknown,
): Promise<Result<{ readonly xml: string }>> {
  const allowed = access(deps, actor);
  if (!allowed.ok) return allowed;
  if (!isInboxReference(reference)) return fail({ kind: 'not-found' });
  const answer = await allowed.value.document(reference);
  if (answer.ok) return ok({ xml: answer.xml });
  return answer.reason === 'not-found'
    ? fail({ kind: 'not-found' })
    : fail({ kind: 'unavailable', reason: answer.reason });
}

/** Stops offering a document. Nothing is told to the supplier, and the provider keeps it. */
export async function setInboxDocumentAside(
  deps: InboxDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly setAside: true }>> {
  const allowed = access(deps, actor);
  if (!allowed.ok) return allowed;
  const reference = ((raw ?? {}) as Record<string, unknown>)['reference'];
  if (!isInboxReference(reference))
    return fail({ kind: 'invalid', field: 'reference', reason: 'format' });
  await deps.receipts.setAside(
    allowed.value.name,
    reference,
    new Date(deps.clock.now()).toISOString(),
  );
  return ok({ setAside: true });
}
