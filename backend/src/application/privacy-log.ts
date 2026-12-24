/**
 * The log of privacy requests and data incidents (BC63, ADR 0119), for administrators, while the
 * company keeps one (Company choices). While it is off the server lists and adds nothing; what is
 * there stays under its own period, the person's export and erasure.
 */
import { localDateIn } from '../domain/dates';
import {
  PRIVACY_LOG_MAX,
  readPrivacyLogFields,
  samePrivacyLogFields,
  type PrivacyLogEntry,
  type PrivacyLogFields,
} from '../domain/privacy-log';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface PrivacyLogStore {
  /** Open lines first, then the newest. */
  list(): Promise<PrivacyLogEntry[]>;
  count(): Promise<number>;
  get(id: string): Promise<PrivacyLogEntry | null>;
  add(entry: PrivacyLogEntry, actorId: string): Promise<'added' | 'duplicate'>;
  /** False when the line is not at the entry's version any more. */
  update(entry: PrivacyLogEntry, actorId: string, at: string): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface PrivacyLogDeps {
  readonly log: PrivacyLogStore;
  readonly choices: CompanyChoicesStore;
  readonly store: Pick<SiteStore, 'getWorker'>;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
}

export interface PrivacyLogView {
  readonly enabled: boolean;
  /** Years a closed line is kept (Company choices). */
  readonly years: number;
  readonly entries: readonly PrivacyLogEntry[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** The log is about people and about the installation; only administrators hold both. */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'company:update') && hasPermission(actor.role, 'workers:manage')
    ? ok(actor)
    : fail({ kind: 'forbidden' });
}

export async function listPrivacyLog(
  deps: PrivacyLogDeps,
  actor: Actor | null,
): Promise<Result<PrivacyLogView>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { privacyLog: enabled, privacyLogYears: years } = await currentChoices(deps.choices);
  return ok({ enabled, years, entries: enabled ? await deps.log.list() : [] });
}

/** The fields of a body, checked, with the worker they name. */
async function readFields(deps: PrivacyLogDeps, body: Body): Promise<Result<PrivacyLogFields>> {
  const now = new Date(deps.clock.now());
  const today = localDateIn(now, await deps.companyTimeZone());
  const read = readPrivacyLogFields(body, today, now.toISOString());
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;
  // An erased person's request keeps its link, so its dates can still be completed.
  if (
    fields.kind === 'request' &&
    fields.workerId !== null &&
    (await deps.store.getWorker(fields.workerId)) === null
  )
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  return ok(fields);
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addPrivacyLogEntry(
  deps: PrivacyLogDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ entry: PrivacyLogEntry; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).privacyLog)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = await readFields(deps, body);
  if (!read.ok) return read;
  const existing = await deps.log.get(id);
  if (existing !== null)
    return samePrivacyLogFields(existing, read.value)
      ? ok({ entry: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.log.count()) >= PRIVACY_LOG_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const recordedAt = new Date(deps.clock.now()).toISOString();
  const entry: PrivacyLogEntry = { ...read.value, id, version: 1, recordedAt };
  return (await deps.log.add(entry, allowed.value.userId)) === 'added'
    ? ok({ entry, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Replaces a line's fields against the version read; a request never becomes an incident. */
export async function updatePrivacyLogEntry(
  deps: PrivacyLogDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ entry: PrivacyLogEntry }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).privacyLog)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const existing = UUID.test(id) ? await deps.log.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = await readFields(deps, body);
  if (!read.ok) return read;
  if (read.value.kind !== existing.kind)
    return fail({ kind: 'invalid', field: 'kind', reason: 'unknown' });
  if (samePrivacyLogFields(existing, read.value)) return ok({ entry: existing });
  const at = new Date(deps.clock.now()).toISOString();
  const next: PrivacyLogEntry = { ...read.value, id, version, recordedAt: existing.recordedAt };
  return (await deps.log.update(next, allowed.value.userId, at))
    ? ok({ entry: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a line recorded by mistake; the audit keeps that it was there. */
export async function removePrivacyLogEntry(
  deps: PrivacyLogDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).privacyLog)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.log.remove(id, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
