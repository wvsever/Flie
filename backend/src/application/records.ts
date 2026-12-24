/**
 * The two writes that records typed by the office share: adding one under an id the browser chose,
 * so a repeated request returns what is stored, and changing one against the version read.
 */
import { holds, UUID, type Body, type Read } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export type Recorded<F> = F & { readonly id: string; readonly version: number };

export interface RecordStore<F> {
  count(): Promise<number>;
  get(id: string): Promise<Recorded<F> | null>;
  add(value: Recorded<F>, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `value.version` is no longer the stored one. */
  update(value: Recorded<F>, actorId: string, at: string): Promise<boolean>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

/** The first field that names something that does not exist, or null. */
type Check<F> = (fields: F) => Promise<string | null>;

export const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

export function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });

export async function addRecord<F extends object>(
  store: RecordStore<F>,
  raw: unknown,
  read: (body: Body) => Read<F>,
  check: Check<F>,
  max: number,
  by: { readonly actorId: string; readonly at: string },
): Promise<Result<{ readonly record: Recorded<F>; readonly replayed: boolean }>> {
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const found = read(body);
  if (!found.ok) return fail({ kind: 'invalid', field: found.field, reason: found.reason });
  const existing = await store.get(id);
  if (existing !== null)
    return holds<F>(existing, found.fields) ? ok({ record: existing, replayed: true }) : reused;
  const unknown = await check(found.fields);
  if (unknown !== null) return fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
  if ((await store.count()) >= max) return fail({ kind: 'conflict', reason: 'too-many-records' });
  const record: Recorded<F> = { ...found.fields, id, version: 1 };
  return (await store.add(record, by.actorId, by.at)) === 'added'
    ? ok({ record, replayed: false })
    : reused;
}

export async function updateRecord<F extends object>(
  store: RecordStore<F>,
  id: string,
  raw: unknown,
  read: (body: Body) => Read<F>,
  check: Check<F>,
  by: { readonly actorId: string; readonly at: string },
): Promise<Result<{ readonly record: Recorded<F> }>> {
  const existing = UUID.test(id) ? await store.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const found = read(body);
  if (!found.ok) return fail({ kind: 'invalid', field: found.field, reason: found.reason });
  // Nothing to change, such as a save that already arrived.
  if (holds<F>(existing, found.fields)) return ok({ record: existing });
  const unknown = await check(found.fields);
  if (unknown !== null) return fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
  const next: Recorded<F> = { ...found.fields, id, version };
  return (await store.update(next, by.actorId, by.at))
    ? ok({ record: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
