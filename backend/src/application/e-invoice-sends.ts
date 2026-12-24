/**
 * Sending an issued invoice or credit note over Peppol through the provider the installation
 * configured (BC38, ADR 0184), for administrators only; anyone else gets 404. The browser makes
 * the file; the server checks that it states the invoice as issued, writes the send down before it
 * calls the provider, and lets an invoice go out once. When no answer comes, nobody claims it was
 * sent: the same file is offered again under the same id.
 */
import { MAX_FILE_LENGTH, readInvoiceFile } from '../domain/e-invoice-file';
import { hasPermission } from '../domain/roles';
import type {
  EInvoiceProvider,
  InvoiceSend,
  InvoiceSendStore,
  SendAnswer,
  StatusAnswer,
  StoredSend,
} from './e-invoice-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

export interface EInvoiceSendDeps extends Pick<SiteDeps, 'clock'> {
  readonly sends: InvoiceSendStore;
  /** Null unless the installation configured one. */
  readonly provider: EInvoiceProvider | null;
}

export interface InvoiceSends {
  /** The provider's name, or null while none is configured. */
  readonly provider: string | null;
  readonly sends: readonly InvoiceSend[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const nowOf = (deps: EInvoiceSendDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'not-found' });
}

const shown = (value: StoredSend): InvoiceSend => ({
  id: value.id,
  invoiceId: value.invoiceId,
  provider: value.provider,
  state: value.state,
  failure: value.failure,
  createdAt: value.createdAt,
  updatedAt: value.updatedAt,
});

export async function listInvoiceSends(
  deps: EInvoiceSendDeps,
  actor: Actor | null,
  invoiceId: string,
): Promise<Result<InvoiceSends>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(invoiceId) || (await deps.sends.issued(invoiceId)) === null)
    return fail({ kind: 'not-found' });
  return ok({
    provider: deps.provider?.name ?? null,
    sends: await deps.sends.list(invoiceId),
  });
}

/** What an answer makes of a send. Only a refusal ends it; any other failure leaves it open. */
function after(send: StoredSend, answer: SendAnswer | StatusAnswer, at: string): StoredSend {
  if (!answer.ok) {
    const refused = answer.reason === 'rejected' || answer.reason === 'unknown-receiver';
    return {
      ...send,
      state: refused ? 'refused' : send.state,
      failure: answer.reason,
      updatedAt: at,
    };
  }
  if ('reference' in answer)
    return {
      ...send,
      state: 'sent',
      failure: null,
      providerReference: answer.reference,
      updatedAt: at,
    };
  return {
    ...send,
    state: answer.state,
    failure: answer.state === 'refused' ? 'rejected' : null,
    updatedAt: at,
  };
}

/** Asks the provider and writes its answer down. */
async function ask(
  deps: EInvoiceSendDeps,
  provider: EInvoiceProvider,
  actor: Actor,
  send: StoredSend,
): Promise<Result<InvoiceSend>> {
  let answer: SendAnswer | StatusAnswer;
  if (send.state === 'sent' && send.providerReference !== null)
    answer = await provider.status(send.providerReference);
  else {
    const issued = await deps.sends.issued(send.invoiceId);
    const parties = issued === null ? null : readInvoiceFile(send.xml, issued);
    if (issued === null || parties === null || 'problem' in parties)
      return fail({ kind: 'conflict', reason: 'other-file' });
    answer = await provider.send({
      idempotencyKey: send.id,
      kind: issued.kind,
      xml: send.xml,
      ...parties,
    });
  }
  const next = after(send, answer, nowOf(deps));
  if (await deps.sends.answer(next, send.state, actor.userId)) return ok(shown(next));
  const latest = await deps.sends.get(send.id);
  return latest === null ? fail({ kind: 'not-found' }) : ok(shown(latest));
}

export async function sendInvoice(
  deps: EInvoiceSendDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<{ readonly send: InvoiceSend; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const issued = UUID.test(invoiceId) ? await deps.sends.issued(invoiceId) : null;
  if (issued === null) return fail({ kind: 'not-found' });
  if (deps.provider === null) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const { id, xml } = body;
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  if (typeof xml !== 'string' || xml === '' || xml.length > MAX_FILE_LENGTH)
    return fail({ kind: 'invalid', field: 'xml', reason: 'length' });

  const existing = await deps.sends.get(id);
  if (existing !== null)
    return existing.invoiceId === invoiceId && existing.xml === xml
      ? ok({ send: shown(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const read = readInvoiceFile(xml, issued);
  if ('problem' in read) return fail({ kind: 'invalid', field: 'xml', reason: read.problem });
  const at = nowOf(deps);
  const send: StoredSend = {
    id,
    invoiceId,
    provider: deps.provider.name,
    state: 'unconfirmed',
    failure: null,
    providerReference: null,
    xml,
    createdAt: at,
    updatedAt: at,
  };
  if ((await deps.sends.add(send, allowed.value.userId)) === 'taken')
    return fail({ kind: 'conflict', reason: 'already-sent' });
  const asked = await ask(deps, deps.provider, allowed.value, send);
  return asked.ok ? ok({ send: asked.value, replayed: false }) : asked;
}

/** Offers an unconfirmed send again, or asks what became of one the provider took. */
export async function followUpSend(
  deps: EInvoiceSendDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<InvoiceSend>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const send = UUID.test(id) ? await deps.sends.get(id) : null;
  if (send === null) return fail({ kind: 'not-found' });
  if (send.state === 'delivered' || send.state === 'refused') return ok(shown(send));
  if (deps.provider === null) return fail({ kind: 'conflict', reason: 'switched-off' });
  // Another provider knows nothing about it, and would send the invoice a second time.
  if (deps.provider.name !== send.provider)
    return fail({ kind: 'conflict', reason: 'other-provider' });
  return ask(deps, deps.provider, allowed.value, send);
}

/** The file exactly as it was handed over. */
export async function readSentFile(
  deps: EInvoiceSendDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly xml: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const send = UUID.test(id) ? await deps.sends.get(id) : null;
  return send === null ? fail({ kind: 'not-found' }) : ok({ xml: send.xml });
}
