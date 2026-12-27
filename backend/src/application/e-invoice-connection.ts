/**
 * Which Peppol provider the company uses (BC38, ADR 0205) and the keys it needs there (ADR 0206).
 * An administrator picks one Flie knows, describes another one's interface, gives a provider's
 * e-mail address, or hands files over by hand. Keys are stored encrypted and never shown again;
 * they stay with the address they were typed for, so another address asks for them anew.
 */
import { hasPermission } from '../domain/roles';
import type { EInvoiceProvider, InboxFailure } from './e-invoice-ports';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, type RecordSealer } from './sealed-records';

export const CONNECTION_SCOPE = 'e_invoice_connection.sealed';

/** An interface as its administrator describes it. Every text may be empty unless it is needed. */
export interface OtherApi {
  readonly baseUrl: string;
  readonly auth: 'bearer' | 'headers' | 'basic' | 'oauth';
  readonly headerName: string;
  readonly secondHeaderName: string;
  readonly tokenUrl: string;
  readonly scope: string;
  readonly headers: string;
  readonly sendPath: string;
  readonly creditNotePath: string;
  readonly body: 'xml' | 'json' | 'json-base64' | 'multipart';
  readonly bodyField: string;
  readonly bodyExtra: string;
  readonly referenceField: string;
  readonly idempotencyHeader: string;
  readonly statusPath: string;
  readonly statusField: string;
  readonly deliveredWords: string;
  readonly refusedWords: string;
  readonly inboxPath: string;
  readonly inboxList: string;
  readonly inboxReference: string;
  readonly inboxSender: string;
  readonly inboxDate: string;
  readonly documentPath: string;
  readonly documentIn: 'body' | 'field' | 'base64' | 'link';
  readonly documentField: string;
  readonly donePath: string;
  readonly doneMethod: 'POST' | 'PUT' | 'PATCH';
}

export type OtherApiReading =
  | { readonly problem: keyof OtherApi }
  | {
      readonly api: OtherApi;
      readonly secrets: readonly string[];
      /** It signs in with a user name or client id as well. */
      readonly named: boolean;
      readonly asks: boolean;
      readonly receives: boolean;
      readonly repeatSafe: boolean;
    };

/** A provider Flie knows by name, as the page offers it. */
export interface KnownProvider {
  readonly id: string;
  readonly label: string;
  readonly docs: string;
  readonly fields: readonly { readonly name: string; readonly secret: boolean }[];
  readonly asks: boolean;
  readonly receives: boolean;
  readonly repeatSafe: boolean;
  /** Its test environment has the same address; other keys make the difference. */
  readonly sameAddress: boolean;
  readonly note: string | null;
}

export interface ProviderCatalog {
  readonly known: readonly KnownProvider[];
  readOther(raw: unknown): OtherApiReading;
}

export interface ConnectionSettings {
  readonly values: Readonly<Record<string, string>>;
  /** Only for `other`. */
  readonly api?: OtherApi;
  /** Only for `mail`. */
  readonly address?: string;
}

export interface StoredConnection {
  readonly provider: string;
  readonly name: string;
  readonly label: string;
  readonly test: boolean;
  readonly settings: ConnectionSettings;
  readonly sealed: string | null;
  readonly version: number;
  readonly updatedAt: string;
}

export interface ConnectionStore {
  get(): Promise<StoredConnection | null>;
  /** Saves and audits; false when the expected version (0 for none) no longer matches. */
  save(value: StoredConnection, expected: number, actorId: string): Promise<boolean>;
  remove(expected: number, actorId: string, at: string): Promise<boolean>;
}

export interface ConnectionDeps {
  readonly clock: Clock;
  readonly connections: ConnectionStore;
  readonly catalog: ProviderCatalog;
  readonly sealer: RecordSealer | null;
  /** The installation can send e-mail. */
  readonly mail: boolean;
  /** A demonstration, where no real provider is ever connected. */
  readonly demo: boolean;
  /** The provider as connected now, or null. */
  readonly provider: () => Promise<EInvoiceProvider | null>;
}

export interface ConnectionView {
  readonly known: readonly KnownProvider[];
  readonly connection:
    | (Omit<StoredConnection, 'sealed' | 'name' | 'settings'> &
        ConnectionSettings & {
          /** Which keys are stored; never what they are. */
          readonly secrets: readonly string[];
          /** False when the stored keys no longer open, such as after the encryption key changed. */
          readonly usable: boolean;
        })
    | null;
  /** The installation has an encryption key, without which no provider's key is stored. */
  readonly canKeepKeys: boolean;
  readonly canMail: boolean;
  readonly demo: boolean;
}

export type CheckAnswer =
  | { readonly outcome: 'reached'; readonly waiting: number }
  | { readonly outcome: 'cannot-check' }
  | { readonly outcome: InboxFailure };

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

type Secrets = Readonly<Record<string, string>>;

/**
 * What the keys are sealed for: the recorded name, which holds the environment and address, and
 * the address that gives out tokens. Keys typed for one never open for another.
 */
const boundTo = (value: Pick<StoredConnection, 'name' | 'settings'>): string =>
  value.settings.api?.auth === 'oauth'
    ? `${value.name}|${new URL(value.settings.api.tokenUrl).host}`
    : value.name;

/** The keys, or null when they do not open or there is no encryption key. */
export async function openSecrets(
  sealer: RecordSealer | null,
  value: StoredConnection,
): Promise<Secrets | null> {
  if (value.sealed === null) return {};
  const opened = await sealer?.open(CONNECTION_SCOPE, boundTo(value), value.sealed);
  return typeof opened === 'object' && opened !== null ? (opened as Secrets) : null;
}

async function view(
  deps: ConnectionDeps,
  stored: StoredConnection | null,
): Promise<ConnectionView> {
  const secrets = stored === null ? null : await openSecrets(deps.sealer, stored);
  return {
    known: deps.catalog.known,
    connection:
      stored === null
        ? null
        : {
            provider: stored.provider,
            label: stored.label,
            test: stored.test,
            ...stored.settings,
            secrets: Object.keys(secrets ?? {}),
            usable: secrets !== null,
            version: stored.version,
            updatedAt: stored.updatedAt,
          },
    canKeepKeys: deps.sealer !== null,
    canMail: deps.mail,
    demo: deps.demo,
  };
}

export async function getConnection(
  deps: ConnectionDeps,
  actor: Actor | null,
): Promise<Result<ConnectionView>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok(await view(deps, await deps.connections.get())) : allowed;
}

const invalid = (field: string, reason: string): Result<never> =>
  fail({ kind: 'invalid', field, reason });

const CONTROL = /\p{Cc}/u;
const ADDRESS = /^[^\s@,;<>"]{1,64}@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

/** A trimmed text on one line, or null. */
const line = (value: unknown, max: number): string | null => {
  const text = typeof value === 'string' ? value.trim() : '';
  return text.length > max || CONTROL.test(text) ? null : text;
};

async function shortHash(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest).slice(0, 8)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

interface Wanted {
  readonly provider: string;
  readonly name: string;
  readonly label: string;
  readonly test: boolean;
  readonly settings: ConnectionSettings;
  readonly secrets: readonly string[];
}

/** The settings without the keys, or what is wrong with them. */
async function wanted(
  deps: ConnectionDeps,
  body: Readonly<Record<string, unknown>>,
): Promise<Result<Wanted>> {
  const { provider } = body;
  const given = (body['values'] ?? {}) as Record<string, unknown>;
  const known = deps.catalog.known.find((each) => each.id === provider);
  if (known !== undefined) {
    if (typeof body['test'] !== 'boolean') return invalid('test', 'format');
    const values: Record<string, string> = {};
    for (const field of known.fields.filter((each) => !each.secret)) {
      const value = line(given[field.name], 200);
      if (value === null || value === '') return invalid(field.name, 'required');
      values[field.name] = value;
    }
    return ok({
      provider: known.id,
      name: `${known.id}${body['test'] ? ':test' : ''}`,
      label: known.label,
      test: body['test'],
      settings: { values },
      secrets: known.fields.filter((each) => each.secret).map((each) => each.name),
    });
  }
  const label = line(body['label'], 80);
  if (label === null || label === '') return invalid('label', 'required');
  if (provider === 'hand')
    return ok({
      provider,
      name: `hand:${await shortHash(label)}`,
      label,
      test: false,
      settings: { values: {} },
      secrets: [],
    });
  if (provider === 'mail') {
    const address = line(body['address'], 200);
    if (address === null || !ADDRESS.test(address)) return invalid('address', 'format');
    if (!deps.mail) return fail({ kind: 'conflict', reason: 'no-mail' });
    return ok({
      provider,
      name: `mail:${await shortHash(address.toLowerCase())}`,
      label,
      test: false,
      settings: { values: {}, address },
      secrets: [],
    });
  }
  if (provider !== 'other') return invalid('provider', 'unknown');
  if (typeof body['test'] !== 'boolean') return invalid('test', 'format');
  const read = deps.catalog.readOther(body['api']);
  if ('problem' in read) return invalid(`api.${read.problem}`, 'format');
  const values: Record<string, string> = {};
  for (const name of read.named ? ['account', 'user'] : ['account']) {
    const value = line(given[name], 200);
    if (value === null || (name === 'user' && value === '')) return invalid(name, 'required');
    if (value !== '') values[name] = value;
  }
  if (values['account'] === undefined && JSON.stringify(read.api).includes('{account}'))
    return invalid('account', 'required');
  return ok({
    provider,
    name: `other:${await shortHash(`${read.api.baseUrl}|${values['account'] ?? ''}`)}${body['test'] ? ':test' : ''}`,
    label,
    test: body['test'],
    settings: { values, api: read.api },
    secrets: read.secrets,
  });
}

export async function saveConnection(
  deps: ConnectionDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<ConnectionView>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (deps.demo) return fail({ kind: 'conflict', reason: 'demo' });
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const { version } = body;
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return invalid('version', 'format');
  const read = await wanted(deps, body);
  if (!read.ok) return read;
  const { secrets: names, ...rest } = read.value;
  const current = await deps.connections.get();
  if ((current?.version ?? 0) !== version) return fail({ kind: 'conflict', reason: 'stale' });

  let sealed: string | null = null;
  if (names.length > 0) {
    if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
    const kept =
      current !== null && boundTo(current) === boundTo(rest)
        ? ((await openSecrets(deps.sealer, current)) ?? {})
        : {};
    const typed = (body['secrets'] ?? {}) as Record<string, unknown>;
    const secrets: Record<string, string> = {};
    for (const name of names) {
      const value = line(typed[name], 4000);
      if (value === null) return invalid(name, 'format');
      const secret = value === '' ? kept[name] : value;
      if (secret === undefined) return invalid(name, 'required');
      secrets[name] = secret;
    }
    sealed = await deps.sealer.seal(CONNECTION_SCOPE, boundTo(rest), secrets);
  }
  const value: StoredConnection = {
    ...rest,
    sealed,
    version: version + 1,
    updatedAt: new Date(deps.clock.now()).toISOString(),
  };
  return (await deps.connections.save(value, version, allowed.value.userId))
    ? ok(await view(deps, value))
    : fail({ kind: 'conflict', reason: 'stale' });
}

/** Stops the exchange and forgets the keys. What was sent and received stays recorded. */
export async function removeConnection(
  deps: ConnectionDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<ConnectionView>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const version = ((raw ?? {}) as Record<string, unknown>)['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return invalid('version', 'format');
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.connections.remove(version, allowed.value.userId, at))
    ? ok(await view(deps, null))
    : fail({ kind: 'conflict', reason: 'stale' });
}

/** Tries the keys by asking for the inbox, which sends nothing and changes nothing. */
export async function checkConnection(
  deps: ConnectionDeps,
  actor: Actor | null,
): Promise<Result<CheckAnswer>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const provider = await deps.provider();
  if (provider === null) return fail({ kind: 'conflict', reason: 'switched-off' });
  if (!provider.receives) return ok({ outcome: 'cannot-check' });
  const answer = await provider.inbox();
  return ok(
    answer.ok
      ? { outcome: 'reached', waiting: answer.documents.length }
      : { outcome: answer.reason },
  );
}
