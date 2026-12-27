/**
 * A provider Flie does not know by name, described by the administrator from that provider's own
 * documentation (ADR 0205). Read strictly and turned into a recipe; the connector then treats it
 * as any other.
 */
import type { OtherApi, OtherApiReading } from '../../application/e-invoice-connection';
import { isPublicHttps } from './http-provider';
import type { Auth, Body, Json, Recipe } from './recipe';

const EMPTY: OtherApi = {
  baseUrl: '',
  auth: 'bearer',
  headerName: '',
  secondHeaderName: '',
  tokenUrl: '',
  scope: '',
  headers: '',
  sendPath: '',
  creditNotePath: '',
  body: 'xml',
  bodyField: '',
  bodyExtra: '',
  referenceField: '',
  idempotencyHeader: '',
  statusPath: '',
  statusField: '',
  deliveredWords: '',
  refusedWords: '',
  inboxPath: '',
  inboxList: '',
  inboxReference: '',
  inboxSender: '',
  inboxDate: '',
  documentPath: '',
  documentIn: 'body',
  documentField: '',
  donePath: '',
  doneMethod: 'POST',
};

const CHOICES: Partial<Record<keyof OtherApi, readonly string[]>> = {
  auth: ['bearer', 'headers', 'basic', 'oauth'],
  body: ['xml', 'json', 'json-base64', 'multipart'],
  documentIn: ['body', 'field', 'base64', 'link'],
  doneMethod: ['POST', 'PUT', 'PATCH'],
};
const LINES: readonly (keyof OtherApi)[] = ['headers', 'bodyExtra'];
const HEADER = /^[A-Za-z0-9-]{1,64}$/;
/** Set by the connection itself, or able to change where a call ends up. */
const RESERVED = new Set(['host', 'content-length', 'content-type', 'cookie', 'transfer-encoding']);
const FIELD = /^[A-Za-z0-9_@-]+(?:\.[A-Za-z0-9_@-]+)*$/;
const CONTROL = /\p{Cc}/u;

const SENDING = ['account', 'id', 'sender', 'receiver', 'number'];
const ASKING = ['account', 'reference'];

const known = (text: string, names: readonly string[]): boolean =>
  [...text.matchAll(/\{([^{}]*)\}/g)].every((match) => names.includes(match[1] ?? ''));

/** A path on the provider's own address, which may carry a query. */
const isPath = (text: string, names: readonly string[]): boolean =>
  /^\/(?!\/)[^\s\\#]*$/.test(text) && !/(?:^|\/)\.\.?(?:\/|$)/.test(text) && known(text, names);

/** `name: value` or `name = value`, one per line; null when a line is not. */
function pairs(text: string, mark: ':' | '='): [string, string][] | null {
  const lines = text.split('\n').filter((line) => line.trim() !== '');
  const read = lines.map((line): [string, string] => {
    const place = line.indexOf(mark);
    return [line.slice(0, Math.max(place, 0)).trim(), line.slice(place + 1).trim()];
  });
  return read.some(([name]) => name === '') ? null : read;
}

/** Null when it is usable, or the first setting that is not. */
function problem(api: OtherApi): keyof OtherApi | null {
  const base = isPublicHttps(api.baseUrl) ? new URL(api.baseUrl) : null;
  if (base === null || base.search !== '' || base.hash !== '') return 'baseUrl';
  if (api.auth === 'headers') {
    for (const name of ['headerName', 'secondHeaderName'] as const)
      if (
        (name === 'headerName' || api[name] !== '') &&
        (!HEADER.test(api[name]) || RESERVED.has(api[name].toLowerCase()))
      )
        return name;
  }
  if (api.auth === 'oauth' && !isPublicHttps(api.tokenUrl)) return 'tokenUrl';
  const headers = pairs(api.headers, ':');
  if (
    headers === null ||
    headers.some(
      ([name, value]) =>
        !HEADER.test(name) ||
        RESERVED.has(name.toLowerCase()) ||
        // A key belongs in the encrypted field, not here.
        name.toLowerCase() === 'authorization' ||
        !known(value, SENDING),
    )
  )
    return 'headers';
  if (!isPath(api.sendPath, SENDING)) return 'sendPath';
  if (api.creditNotePath !== '' && !isPath(api.creditNotePath, SENDING)) return 'creditNotePath';
  if (api.body !== 'xml' && !FIELD.test(api.bodyField)) return 'bodyField';
  const extra = pairs(api.bodyExtra, '=');
  if (extra === null || extra.some(([name, value]) => !FIELD.test(name) || !known(value, SENDING)))
    return 'bodyExtra';
  if (api.referenceField !== '' && !FIELD.test(api.referenceField)) return 'referenceField';
  if (
    api.idempotencyHeader !== '' &&
    (!HEADER.test(api.idempotencyHeader) || RESERVED.has(api.idempotencyHeader.toLowerCase()))
  )
    return 'idempotencyHeader';
  if (api.statusPath !== '') {
    if (!isPath(api.statusPath, ASKING)) return 'statusPath';
    if (!FIELD.test(api.statusField)) return 'statusField';
    if (words(api.deliveredWords).length === 0) return 'deliveredWords';
  }
  if (api.inboxPath !== '') {
    if (!isPath(api.inboxPath, ['account'])) return 'inboxPath';
    if (api.inboxList !== '' && !FIELD.test(api.inboxList)) return 'inboxList';
    if (!FIELD.test(api.inboxReference)) return 'inboxReference';
    if (api.inboxSender !== '' && !FIELD.test(api.inboxSender)) return 'inboxSender';
    if (api.inboxDate !== '' && !FIELD.test(api.inboxDate)) return 'inboxDate';
    if (!isPath(api.documentPath, ASKING)) return 'documentPath';
    if (api.documentIn !== 'body' && !FIELD.test(api.documentField)) return 'documentField';
    if (api.donePath !== '' && !isPath(api.donePath, ASKING)) return 'donePath';
  }
  return null;
}

const words = (text: string): string[] =>
  text
    .split(',')
    .map((word) => word.trim())
    .filter((word) => word !== '');

export function readOtherApi(raw: unknown): OtherApiReading {
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const read: Record<string, string> = {};
  for (const name of Object.keys(EMPTY) as (keyof OtherApi)[]) {
    const value = body[name] ?? EMPTY[name];
    if (typeof value !== 'string' || value.length > (LINES.includes(name) ? 2000 : 500))
      return { problem: name };
    const text = LINES.includes(name) ? value.replace(/\r/g, '') : value.trim();
    if (CONTROL.test(LINES.includes(name) ? text.replace(/\n/g, '') : text))
      return { problem: name };
    if (CHOICES[name]?.includes(text) === false) return { problem: name };
    read[name] = name === 'baseUrl' ? text.replace(/\/+$/, '') : text;
  }
  const api = read as unknown as OtherApi;
  const wrong = problem(api);
  if (wrong !== null) return { problem: wrong };
  return {
    api,
    secrets: api.auth === 'headers' && api.secondHeaderName !== '' ? ['key', 'secondKey'] : ['key'],
    named: api.auth === 'basic' || api.auth === 'oauth',
    asks: api.statusPath !== '' && api.referenceField !== '',
    receives: api.inboxPath !== '',
    repeatSafe: api.idempotencyHeader !== '',
  };
}

function authOf(api: OtherApi): Auth {
  if (api.auth === 'basic') return { kind: 'basic', user: '{user}', password: '{key}' };
  if (api.auth === 'oauth')
    return {
      kind: 'token',
      url: api.tokenUrl,
      form: 'urlencoded',
      fields: {
        grant_type: 'client_credentials',
        client_id: '{user}',
        client_secret: '{key}',
        ...(api.scope === '' ? {} : { scope: api.scope }),
      },
      token: 'access_token',
    };
  return {
    kind: 'headers',
    headers:
      api.auth === 'bearer'
        ? { authorization: 'Bearer {key}' }
        : {
            [api.headerName]: '{key}',
            ...(api.secondHeaderName === '' ? {} : { [api.secondHeaderName]: '{secondKey}' }),
          },
  };
}

/** `a.b = x` becomes `{ a: { b: 'x' } }`; true, false and whole numbers keep their type. */
function nested(entries: readonly (readonly [string, Json])[]): Json {
  const root = new Map<string, unknown>();
  for (const [name, value] of entries) {
    const path = name.split('.');
    const last = path.pop() ?? '';
    let place = root;
    for (const part of path) {
      const next = place.get(part);
      const inner =
        next instanceof Map ? (next as Map<string, unknown>) : new Map<string, unknown>();
      place.set(part, inner);
      place = inner;
    }
    place.set(last, value);
  }
  const plain = (value: unknown): Json =>
    value instanceof Map
      ? Object.fromEntries([...value].map(([name, each]) => [String(name), plain(each)]))
      : (value as Json);
  return plain(root);
}

const typed = (value: string): Json =>
  value === 'true' || value === 'false'
    ? value === 'true'
    : /^\d{1,9}$/.test(value)
      ? Number(value)
      : value;

function bodyOf(api: OtherApi): Body {
  const extra = pairs(api.bodyExtra, '=') ?? [];
  if (api.body === 'xml') return { form: 'xml' };
  if (api.body === 'multipart')
    return { form: 'multipart', file: api.bodyField, fields: Object.fromEntries(extra) };
  return {
    form: 'json',
    value: nested([
      ...extra.map(([name, value]): [string, Json] => [name, typed(value)]),
      [api.bodyField, api.body === 'json' ? '{xml}' : '{xmlBase64}'],
    ]),
  };
}

/** The path and its query apart; a value with an `&` in it then stays one value. */
function target(path: string): { path: string; query?: Record<string, string> } {
  const place = path.indexOf('?');
  if (place === -1) return { path };
  return {
    path: path.slice(0, place),
    query: Object.fromEntries(new URLSearchParams(path.slice(place + 1))),
  };
}

export function otherRecipe(api: OtherApi): Recipe {
  // A field that can't be asked about later is no use as a reference; the send's own id is.
  const found = api.referenceField === '' ? '{id}' : `{answer.${api.referenceField}}`;
  const invoice = target(api.sendPath);
  const call = {
    method: 'POST' as const,
    ...invoice,
    headers: {
      accept: 'application/json',
      ...Object.fromEntries(pairs(api.headers, ':') ?? []),
      ...(api.idempotencyHeader === '' ? {} : { [api.idempotencyHeader]: '{id}' }),
    },
    body: bodyOf(api),
  };
  return {
    auth: authOf(api),
    send: {
      call,
      ...(api.creditNotePath === ''
        ? {}
        : { creditNoteCall: { ...call, query: {}, ...target(api.creditNotePath) } }),
      reference: found,
    },
    repeatSafe: api.idempotencyHeader !== '',
    ...(api.statusPath === '' || api.referenceField === ''
      ? {}
      : {
          status: {
            call: {
              method: 'GET',
              ...target(api.statusPath),
              headers: { accept: 'application/json' },
            },
            field: api.statusField,
            delivered: words(api.deliveredWords),
            refused: words(api.refusedWords),
          },
        }),
    ...(api.inboxPath === ''
      ? {}
      : {
          inbox: {
            lists: [
              {
                call: {
                  method: 'GET',
                  ...target(api.inboxPath),
                  headers: { accept: 'application/json' },
                },
                items: api.inboxList,
                reference: `{item.${api.inboxReference}}`,
                ...(api.inboxSender === '' ? {} : { sender: api.inboxSender }),
                ...(api.inboxDate === '' ? {} : { date: api.inboxDate }),
              },
            ],
            document: {
              call: {
                method: 'GET',
                ...target(api.documentPath),
                headers: {
                  accept: api.documentIn === 'body' ? 'application/xml' : 'application/json',
                },
              },
              in: api.documentIn,
              field: api.documentField,
            },
            ...(api.donePath === ''
              ? {}
              : { done: { method: api.doneMethod, ...target(api.donePath) } }),
          },
        }),
  };
}
