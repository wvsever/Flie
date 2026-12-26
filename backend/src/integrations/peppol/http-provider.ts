/**
 * The one connector behind every provider with an interface (ADR 0205): it follows a recipe and
 * knows no provider. Three rules hold whatever the recipe says. Only a public https address is
 * called, and a redirect is not followed. Secrets go only into the sign-in part of a call. And an
 * answer that leaves open whether a document went out is never read as a refusal or as a success.
 */
import type {
  DocumentAnswer,
  EInvoiceDocument,
  EInvoiceProvider,
  InboxAnswer,
  InboxDocument,
  InboxFailure,
  SendAnswer,
  StatusAnswer,
} from '../../application/e-invoice-ports';
import type { Auth, Body, Call, Condition, InboxList, Json, Recipe } from './recipe';

export type Fetch = (input: string, init: RequestInit) => Promise<Response>;

/** What the connection gives a recipe to work with. */
export interface Connection {
  /** How sends and inbox documents of this connection are recorded. */
  readonly name: string;
  readonly label: string;
  readonly test: boolean;
  readonly baseUrl: string;
  /** Values that are not secret; every call may name them. */
  readonly values: Readonly<Record<string, string>>;
  readonly secrets: Readonly<Record<string, string>>;
}

const TIMEOUT_MS = 20_000;
/** A received invoice travels with its attachments; base64 makes them a third larger. */
export const ANSWER_MAX_BYTES = 15 * 1024 * 1024;

/**
 * Whether Flie may call an address: https on its usual port, a public name, no address in numbers
 * and nothing before an @. It keeps a mistyped setting inside the internet's public names.
 */
export function isPublicHttps(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  const host = url.hostname.toLowerCase();
  return (
    url.protocol === 'https:' &&
    url.port === '' &&
    url.username === '' &&
    url.password === '' &&
    /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:[a-z]{2,}|xn--[a-z0-9-]+)$/.test(host) &&
    !/\.(?:local|localhost|internal|intranet|lan|home|corp|arpa|onion|test)$/.test(host)
  );
}

type Values = Readonly<Record<string, string>>;

const PLACEHOLDER = /\{([A-Za-z0-9_]+(?:\.[A-Za-z0-9_-]+)*)\}/g;

/** Fills a text in one pass, so that a value holding braces is never read as a placeholder. */
const fill = (
  template: string,
  values: Values,
  escape = (value: string): string => value,
): string =>
  template.replace(PLACEHOLDER, (whole, name: string) =>
    Object.hasOwn(values, name) ? escape(values[name] ?? '') : whole,
  );

const fillJson = (value: Json, values: Values): Json => {
  if (typeof value === 'string') return fill(value, values);
  if (typeof value !== 'object' || value === null) return value;
  if (Array.isArray(value)) return (value as readonly Json[]).map((each) => fillJson(each, values));
  return Object.fromEntries(
    Object.entries(value).map(([name, each]) => [name, fillJson(each, values)]),
  );
};

/** The value at `a.b.0.c`; the whole for an empty path. */
function at(value: unknown, path: string): unknown {
  if (path === '') return value;
  return path
    .split('.')
    .reduce<unknown>(
      (from, name) =>
        typeof from === 'object' && from !== null && Object.hasOwn(from, name)
          ? (from as Record<string, unknown>)[name]
          : undefined,
      value,
    );
}

const scalar = (value: unknown): string | null =>
  typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'
    ? String(value)
    : null;

/** Fills `{answer.id}` or `{item.id}` too; null when the answer lacks something it names. */
function reference(template: string, from: string, value: unknown, values: Values): string | null {
  const missing: string[] = [];
  const text = template.replace(PLACEHOLDER, (whole, name: string) => {
    const found =
      name === from || name.startsWith(`${from}.`)
        ? scalar(at(value, name.slice(from.length + 1)))
        : (values[name] ?? null);
    if (found === null || found === '') missing.push(name);
    return found ?? whole;
  });
  return missing.length > 0 || text.length > 200 ? null : text;
}

const matches = (answer: unknown, condition: Condition | undefined): boolean => {
  if (condition === undefined) return false;
  const found = scalar(at(answer, condition.field))?.trim().toLowerCase();
  return (
    found !== undefined && condition.values.some((value) => value.trim().toLowerCase() === found)
  );
};

const contains = (item: unknown, field: string, words: readonly string[]): boolean => {
  const found = (scalar(at(item, field)) ?? '').toLowerCase();
  return words.some((word) => found.includes(word.toLowerCase()));
};

function parsed(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function base64Of(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let start = 0; start < bytes.length; start += 0x8000)
    binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000));
  return btoa(binary);
}

function textOf(base64: string): string | null {
  try {
    const binary = atob(base64.replace(/\s/g, ''));
    return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
  } catch {
    return null;
  }
}

/** The Belgian company number in `0208:0123456789`, `iso6523-…::9925:be0123456789` or alone. */
const companyNumber = (value: string | null): string | null =>
  /(?:^|:)(?:BE)?\s?([01]\d{9})$/i.exec((value ?? '').trim().replace(/(\d)\.(?=\d)/g, '$1'))?.[1] ??
  null;

const dayOf = (value: string | null): string | null =>
  /^\d{4}-\d{2}-\d{2}/.exec((value ?? '').trim())?.[0] ?? null;

interface Answer {
  readonly status: number;
  readonly ok: boolean;
  readonly text: string;
}

/** Why a call gave no answer that can be read. */
type Lost = 'unauthorized' | 'rate-limited' | 'unavailable' | 'too-large';
const isLost = (value: unknown): value is Lost => typeof value === 'string';

/** Reads at most `ANSWER_MAX_BYTES`; null when there is more. */
async function readText(response: Response): Promise<string | null> {
  if (Number(response.headers.get('content-length') ?? 0) > ANSWER_MAX_BYTES) {
    await response.body?.cancel();
    return null;
  }
  if (response.body === null) return '';
  const reader = (response.body as ReadableStream<Uint8Array>).getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > ANSWER_MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** What a failed answer says, for a call that is not a send. */
const lost = ({ status }: Answer): InboxFailure =>
  status === 401 || status === 403
    ? 'unauthorized'
    : status === 429
      ? 'rate-limited'
      : 'unavailable';

/** Statuses after which nobody knows whether the document was taken. */
const OPEN = new Set([408, 409, 425]);

export class HttpEInvoiceProvider implements EInvoiceProvider {
  readonly kind = 'api';
  readonly name: string;
  readonly label: string;
  readonly test: boolean;
  readonly repeatSafe: boolean;
  readonly asks: boolean;
  readonly receives: boolean;
  private signedIn: Promise<Readonly<Record<string, string>> | Lost> | null = null;

  constructor(
    private readonly connection: Connection,
    private readonly recipe: Recipe,
    private readonly fetchImpl: Fetch,
  ) {
    this.name = connection.name;
    this.label = connection.label;
    this.test = connection.test;
    this.repeatSafe = recipe.repeatSafe;
    this.asks = recipe.status !== undefined;
    this.receives = recipe.inbox !== undefined;
  }

  async send(document: EInvoiceDocument): Promise<SendAnswer> {
    const step = this.recipe.send;
    const root = document.kind === 'credit-note' ? 'CreditNote' : 'Invoice';
    const values: Values = {
      ...this.connection.values,
      id: document.idempotencyKey,
      sender: document.sender,
      receiver: document.receiver,
      number: document.number,
      resource: step.resources?.[document.kind] ?? '',
      documentType: `urn:oasis:names:specification:ubl:schema:xsd:${root}-2::${root}##urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0::2.1`,
      xml: document.xml,
      xmlBase64: base64Of(document.xml),
    };
    const answer = await this.call(
      document.kind === 'credit-note' ? (step.creditNoteCall ?? step.call) : step.call,
      values,
    );
    if (isLost(answer))
      return { ok: false, reason: answer === 'too-large' ? 'unavailable' : answer };
    const body = parsed(answer.text);
    if (step.taken?.status === answer.status) {
      const known = reference(step.taken.reference, 'answer', body, values);
      if (known !== null) return { ok: true, reference: known };
    }
    if (!answer.ok) return this.refusal(answer);
    if (matches(body, step.refused)) return this.refusal({ ...answer, status: 422 });
    // Taken, but without the name it was taken under: somebody has to look at the provider.
    const taken = reference(step.reference, 'answer', body, values);
    if (taken === null) return { ok: false, reason: 'unavailable' };
    if (step.then === undefined) return { ok: true, reference: taken };

    const sent = await this.call(step.then, { ...values, ...parts(taken) });
    // Without an answer the document may be on its way: its status tells.
    if (sent === 'unavailable' || sent === 'too-large') return { ok: true, reference: taken };
    if (isLost(sent)) return { ok: false, reason: sent };
    if (sent.ok) return { ok: true, reference: taken };
    const refused = this.refusal(sent);
    return !refused.ok && refused.reason === 'unavailable'
      ? { ok: true, reference: taken }
      : refused;
  }

  private refusal(answer: Answer): SendAnswer {
    const { status } = answer;
    const text = answer.text.replace(/\s/g, '');
    const says = (words: readonly string[] | undefined): boolean =>
      (words ?? []).some((word) => text.includes(word));
    if (says(this.recipe.send.uncertain)) return { ok: false, reason: 'unavailable' };
    if (says(this.recipe.send.unknownReceiver)) return { ok: false, reason: 'unknown-receiver' };
    const reason = lost(answer);
    return {
      ok: false,
      reason:
        reason !== 'unavailable' || status < 400 || status >= 500 || OPEN.has(status)
          ? reason
          : 'rejected',
    };
  }

  async status(taken: string): Promise<StatusAnswer> {
    const step = this.recipe.status;
    if (step === undefined) return { ok: true, state: 'sent' };
    const answer = await this.call(step.call, { ...this.connection.values, ...parts(taken) });
    // A question that fails says nothing about the document, so it never becomes a refusal.
    if (isLost(answer))
      return { ok: false, reason: answer === 'too-large' ? 'unavailable' : answer };
    if (!answer.ok) return { ok: false, reason: lost(answer) };
    const body = parsed(answer.text);
    if (body === undefined) return { ok: false, reason: 'unavailable' };
    const is = (values: readonly string[]): boolean => matches(body, { field: step.field, values });
    return {
      ok: true,
      state: is(step.refused) ? 'refused' : is(step.delivered) ? 'delivered' : 'sent',
    };
  }

  async inbox(): Promise<InboxAnswer> {
    const documents: InboxDocument[] = [];
    for (const list of this.recipe.inbox?.lists ?? []) {
      const answer = await this.call(list.call, this.connection.values);
      if (isLost(answer))
        return { ok: false, reason: answer === 'too-large' ? 'unavailable' : answer };
      if (!answer.ok) return { ok: false, reason: lost(answer) };
      if (answer.status === 204) continue;
      const items = at(parsed(answer.text), list.items);
      if (!Array.isArray(items)) return { ok: false, reason: 'unavailable' };
      documents.push(...items.flatMap((item: unknown) => this.waiting(list, item)));
    }
    return {
      ok: true,
      documents: documents.sort((a, b) => (b.receivedOn ?? '').localeCompare(a.receivedOn ?? '')),
    };
  }

  private waiting(list: InboxList, item: unknown): InboxDocument[] {
    if (list.only !== undefined && !contains(item, list.only.field, list.only.words)) return [];
    if (list.except !== undefined && contains(item, list.except.field, list.except.words))
      return [];
    const name = reference(list.reference, 'item', item, this.connection.values);
    if (name === null) return [];
    const text = (field: string | undefined): string | null =>
      field === undefined ? null : scalar(at(item, field));
    return [
      {
        reference: name,
        sender: companyNumber(text(list.sender)),
        receivedOn: dayOf(text(list.date)),
      },
    ];
  }

  async document(name: string): Promise<DocumentAnswer> {
    const step = this.recipe.inbox?.document;
    if (step === undefined) return { ok: false, reason: 'not-found' };
    const answer = await this.call(step.call, { ...this.connection.values, ...parts(name) });
    if (isLost(answer)) return { ok: false, reason: answer };
    if (answer.status === 404 || answer.status === 410) return { ok: false, reason: 'not-found' };
    if (!answer.ok) return { ok: false, reason: lost(answer) };
    if (step.in === 'body') return xmlAnswer(answer.text);
    const value = scalar(at(parsed(answer.text), step.field ?? ''));
    if (value === null) return { ok: false, reason: 'unavailable' };
    if (step.in === 'field') return xmlAnswer(value);
    if (step.in === 'base64') return xmlAnswer(textOf(value));
    // A temporary link carries its own permission; the company's key stays out of it.
    const file = await this.fetch(value, { method: 'GET' });
    if (isLost(file)) return { ok: false, reason: file };
    return file.ok ? xmlAnswer(file.text) : { ok: false, reason: 'unavailable' };
  }

  async done(name: string): Promise<void> {
    const call = this.recipe.inbox?.done;
    if (call !== undefined) await this.call(call, { ...this.connection.values, ...parts(name) });
  }

  private address(path: string): string {
    return path.startsWith('https://') ? path : `${this.connection.baseUrl}${path}`;
  }

  /** The headers that sign a call in; a token is asked for once. */
  private signIn(): Promise<Readonly<Record<string, string>> | Lost> {
    this.signedIn ??= this.authorize(this.recipe.auth);
    return this.signedIn;
  }

  private async authorize(auth: Auth): Promise<Readonly<Record<string, string>> | Lost> {
    const values: Values = { ...this.connection.values, ...this.connection.secrets };
    if (auth.kind === 'headers') return filled(auth.headers, values);
    if (auth.kind === 'basic')
      return {
        authorization: `Basic ${base64Of(`${fill(auth.user, values)}:${fill(auth.password, values)}`)}`,
      };
    const fields = filled(auth.fields, values);
    const answer = await this.fetch(this.address(auth.url), {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type':
          auth.form === 'json' ? 'application/json' : 'application/x-www-form-urlencoded',
      },
      body: auth.form === 'json' ? JSON.stringify(fields) : new URLSearchParams(fields).toString(),
    });
    if (isLost(answer)) return answer;
    // A token request that is refused is a wrong key, whichever 4xx the provider picks.
    if (!answer.ok)
      return answer.status >= 400 && answer.status < 429 ? 'unauthorized' : lost(answer);
    const token = scalar(at(parsed(answer.text), auth.token));
    return token === null || token === '' ? 'unavailable' : { authorization: `Bearer ${token}` };
  }

  private async call(call: Call, values: Values): Promise<Answer | Lost> {
    const signedIn = await this.signIn();
    if (isLost(signedIn)) return signedIn;
    const url = new URL(this.address(fill(call.path, values, encodeURIComponent)));
    for (const [name, value] of Object.entries(call.query ?? {}))
      url.searchParams.set(name, fill(value, values));
    const { body, type } = this.body(call.body, values);
    return this.fetch(url.href, {
      method: call.method,
      headers: {
        ...filled(this.recipe.headers ?? {}, values),
        ...filled(call.headers ?? {}, values),
        ...(type === null ? {} : { 'content-type': type }),
        ...signedIn,
      },
      ...(body === null ? {} : { body }),
    });
  }

  private body(
    body: Body | undefined,
    values: Values,
  ): { readonly body: string | FormData | null; readonly type: string | null } {
    if (body === undefined) return { body: null, type: null };
    if (body.form === 'xml')
      return { body: values['xml'] ?? '', type: body.contentType ?? 'application/xml' };
    if (body.form === 'json')
      return { body: JSON.stringify(fillJson(body.value, values)), type: 'application/json' };
    const form = new FormData();
    for (const [name, value] of Object.entries(body.fields ?? {}))
      for (const each of typeof value === 'string' ? [value] : value)
        form.append(name, fill(each, values));
    form.append(
      body.file,
      new File([values['xml'] ?? ''], `${values['id'] ?? 'invoice'}.xml`, {
        type: 'application/xml',
      }),
    );
    return { body: form, type: null };
  }

  private async fetch(address: string, init: RequestInit): Promise<Answer | Lost> {
    if (!isPublicHttps(address)) return 'unavailable';
    try {
      const response = await this.fetchImpl(address, {
        ...init,
        headers: { 'user-agent': 'flie/1.0', ...(init.headers as Record<string, string>) },
        redirect: 'manual',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const text = await readText(response);
      return text === null ? 'too-large' : { status: response.status, ok: response.ok, text };
    } catch {
      return 'unavailable';
    }
  }
}

const filled = (texts: Values, values: Values): Record<string, string> =>
  Object.fromEntries(Object.entries(texts).map(([name, text]) => [name, fill(text, values)]));

/** A reference and its parts between colons, as `{reference}`, `{1}` and `{2}`. */
const parts = (name: string): Record<string, string> => ({
  reference: name,
  ...Object.fromEntries(name.split(':').map((part, index) => [String(index + 1), part])),
});

/** A document, or nothing usable: a page of a website is not passed on as an invoice. */
const xmlAnswer = (text: string | null): DocumentAnswer =>
  text !== null &&
  text
    .trimStart()
    .replace(/^\uFEFF/, '')
    .startsWith('<') &&
  !/^\s*<!doctype html/i.test(text)
    ? { ok: true, xml: text.replace(/^\uFEFF/, '') }
    : { ok: false, reason: 'unavailable' };
