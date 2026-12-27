/**
 * Sending an issued invoice or credit note over Peppol through the provider the administrator
 * chose (BC38, ADR 0184, ADR 0205), for administrators only; anyone else gets 404. The browser makes
 * the file; the server checks that it states the invoice as issued, writes the send down before it
 * calls the provider, and lets an invoice go out once. When no answer comes, nobody claims it was
 * sent: the same file is offered again under the same id where the provider takes a repeat once, and
 * anywhere else the office looks at the provider and says what happened.
 */
import { MAX_FILE_LENGTH, readInvoiceFile } from '../domain/e-invoice-file';
import { hasPermission } from '../domain/roles';
import type {
  EInvoiceProvider,
  InvoiceSend,
  InvoiceSendStore,
  ListedSend,
  NextStep,
  ProviderKind,
  SendAnswer,
  StatusAnswer,
  StoredSend,
} from './e-invoice-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

export interface EInvoiceSendDeps extends Pick<SiteDeps, 'clock'> {
  readonly sends: InvoiceSendStore;
  /** Null unless one was chosen. */
  readonly provider: EInvoiceProvider | null;
}

export interface InvoiceSends {
  /** Null while none is chosen. */
  readonly provider: {
    readonly label: string;
    readonly kind: ProviderKind;
    readonly test: boolean;
  } | null;
  readonly sends: readonly InvoiceSend[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const nowOf = (deps: EInvoiceSendDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'not-found' });
}

/** The reference of a send whose outcome a person looked up; no provider knows it. */
const SETTLED = 'said-by-office';

/** What can be done about a send, given the provider chosen now. */
export function nextStep(send: ListedSend, provider: EInvoiceProvider | null): NextStep | null {
  if (send.state === 'delivered' || send.state === 'refused') return null;
  const same = provider?.name === send.provider;
  if (send.state === 'sent')
    return same && provider.asks && send.providerReference !== SETTLED ? 'ask' : 'return';
  // These two answers say that the provider did not look at the document at all.
  const untouched = send.failure === 'unauthorized' || send.failure === 'rate-limited';
  return same && (provider.repeatSafe || untouched) ? 'retry' : 'check';
}

const shown = (value: ListedSend, provider: EInvoiceProvider | null): InvoiceSend => ({
  id: value.id,
  invoiceId: value.invoiceId,
  provider: value.provider,
  test: value.test,
  state: value.state,
  failure: value.failure,
  createdAt: value.createdAt,
  updatedAt: value.updatedAt,
  next: nextStep(value, provider),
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
  const { provider } = deps;
  const sends = await deps.sends.list(invoiceId);
  return ok({
    provider:
      provider === null
        ? null
        : { label: provider.label, kind: provider.kind, test: provider.test },
    sends: sends.map((send) => shown(send, provider)),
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
      number: issued.number,
      xml: send.xml,
      ...parties,
    });
  }
  const next = after(send, answer, nowOf(deps));
  if (await deps.sends.answer(next, send.state, actor.userId)) return ok(shown(next, provider));
  const latest = await deps.sends.get(send.id);
  return latest === null ? fail({ kind: 'not-found' }) : ok(shown(latest, provider));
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
      ? ok({ send: shown(existing, deps.provider), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const read = readInvoiceFile(xml, issued);
  if ('problem' in read) return fail({ kind: 'invalid', field: 'xml', reason: read.problem });
  const at = nowOf(deps);
  const send: StoredSend = {
    id,
    invoiceId,
    provider: deps.provider.name,
    test: deps.provider.test,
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
  if (send.state === 'delivered' || send.state === 'refused') return ok(shown(send, deps.provider));
  if (deps.provider === null) return fail({ kind: 'conflict', reason: 'switched-off' });
  // Another provider knows nothing about it, and would send the invoice a second time.
  if (deps.provider.name !== send.provider)
    return fail({ kind: 'conflict', reason: 'other-provider' });
  // Offered again, this provider could send it twice; or it has no way to say what happened.
  const next = nextStep(send, deps.provider);
  if (next !== 'retry' && next !== 'ask') return fail({ kind: 'conflict', reason: 'look-first' });
  return ask(deps, deps.provider, allowed.value, send);
}

/**
 * Writes down what the office found at the provider: that an unanswered send went out, or that one
 * did not arrive, after which the invoice can be sent again. Only where Flie cannot find out.
 */
export async function settleSend(
  deps: EInvoiceSendDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<InvoiceSend>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const send = UUID.test(id) ? await deps.sends.get(id) : null;
  if (send === null) return fail({ kind: 'not-found' });
  const outcome = ((raw ?? {}) as Record<string, unknown>)['outcome'];
  if (outcome !== 'sent' && outcome !== 'refused')
    return fail({ kind: 'invalid', field: 'outcome', reason: 'format' });
  const next = nextStep(send, deps.provider);
  if (next !== 'check' && !(next === 'return' && outcome === 'refused'))
    return fail({ kind: 'conflict', reason: 'not-open' });
  const value: StoredSend = {
    ...send,
    state: outcome,
    failure: null,
    providerReference: outcome === 'sent' ? SETTLED : send.providerReference,
    updatedAt: nowOf(deps),
  };
  return (await deps.sends.answer(value, send.state, allowed.value.userId))
    ? ok(shown(value, deps.provider))
    : fail({ kind: 'conflict', reason: 'not-open' });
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
