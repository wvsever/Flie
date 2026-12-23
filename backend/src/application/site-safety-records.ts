/**
 * A site's risk assessments and toolbox talks as references (BC37, ADR 0089). Administrators
 * read, record and remove both; a supervisor reads those of the sites they supervise and records
 * a talk held there, on a day they supervised the site, today or up to six days back as in the
 * site diary. Workers read none. No rule reads them and nothing is refused because one is missing.
 */
import { isWritableDay } from '../domain/site-diary';
import {
  readSiteSafetyRecord,
  sameSiteSafetyFields,
  SITE_SAFETY_RECORDS_MAX,
  type SiteSafetyRecord,
} from '../domain/site-safety-records';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { getWorksite, today, type SiteDeps } from './sites';

export interface SiteSafetyRecordStore {
  /** Latest day first. */
  list(worksiteId: string): Promise<SiteSafetyRecord[]>;
  get(id: string): Promise<(SiteSafetyRecord & { readonly worksiteId: string }) | null>;
  add(worksiteId: string, value: SiteSafetyRecord, actorId: string): Promise<'added' | 'duplicate'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface SiteSafetyRecordDeps extends SiteDeps {
  readonly safetyRecords: SiteSafetyRecordStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function listSiteSafetyRecords(
  deps: SiteSafetyRecordDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly records: SiteSafetyRecord[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!UUID.test(worksiteId)) return fail({ kind: 'not-found' });
  const site = await getWorksite(deps, actor, worksiteId);
  if (!site.ok) return site;
  return ok({ records: await deps.safetyRecords.list(site.value.id) });
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addSiteSafetyRecord(
  deps: SiteSafetyRecordDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<{ readonly record: SiteSafetyRecord; readonly replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!UUID.test(worksiteId)) return fail({ kind: 'not-found' });
  const site = await getWorksite(deps, actor, worksiteId);
  if (!site.ok) return site;
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const now = await today(deps);
  const read = readSiteSafetyRecord(body, now);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && fields.kind !== 'toolbox-talk') return fail({ kind: 'forbidden' });

  const existing = await deps.safetyRecords.get(id);
  if (existing !== null) {
    if (existing.worksiteId !== worksiteId || !sameSiteSafetyFields(existing, fields))
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    return ok({ record: { id, ...fields, recordedAt: existing.recordedAt }, replayed: true });
  }
  if (!admin) {
    if (!isWritableDay(fields.doneOn, now))
      return fail({ kind: 'invalid', field: 'doneOn', reason: 'diary-window' });
    const supervised = await deps.store.worksiteIdsForUser(
      actor.userId,
      fields.doneOn,
      'supervisor',
    );
    if (!supervised.includes(worksiteId))
      return fail({ kind: 'invalid', field: 'doneOn', reason: 'not-supervised' });
  }
  if (site.value.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  if ((await deps.safetyRecords.list(worksiteId)).length >= SITE_SAFETY_RECORDS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const record: SiteSafetyRecord = {
    id,
    ...fields,
    recordedAt: new Date(deps.clock.now()).toISOString(),
  };
  return (await deps.safetyRecords.add(worksiteId, record, actor.userId)) === 'added'
    ? ok({ record, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Removes a line recorded by mistake, for administrators; the audit keeps that it was there. */
export async function removeSiteSafetyRecord(
  deps: SiteSafetyRecordDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.safetyRecords.remove(id, actor.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
