/**
 * References to the company's prevention documents (BC37, ADR 0084), for administrators. No rule
 * reads them and nothing is refused because one is missing or has ended.
 */
import {
  PREVENTION_DOCUMENTS_MAX,
  readPreventionDocument,
  samePreventionDocument,
  type PreventionDocument,
} from '../domain/prevention-documents';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface PreventionDocumentStore {
  /** By kind, latest first. */
  list(): Promise<PreventionDocument[]>;
  get(id: string): Promise<PreventionDocument | null>;
  /** 'start-taken' when that kind already has a line from the same day. */
  add(
    value: PreventionDocument,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'start-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface PreventionDocumentDeps {
  readonly documents: PreventionDocumentStore;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const nowOf = (deps: PreventionDocumentDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listPreventionDocuments(
  deps: PreventionDocumentDeps,
  actor: Actor | null,
): Promise<Result<{ documents: PreventionDocument[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ documents: await deps.documents.list() }) : allowed;
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addPreventionDocument(
  deps: PreventionDocumentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ document: PreventionDocument; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readPreventionDocument(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const value: PreventionDocument = { id, ...read.fields };
  const existing = await deps.documents.get(id);
  if (existing !== null)
    return samePreventionDocument(existing, value)
      ? ok({ document: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.documents.list()).length >= PREVENTION_DOCUMENTS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-documents' });
  const added = await deps.documents.add(value, allowed.value.userId, nowOf(deps));
  if (added === 'added') return ok({ document: value, replayed: false });
  return fail({
    kind: 'conflict',
    reason: added === 'duplicate' ? 'mutation-reused' : 'start-taken',
  });
}

export async function removePreventionDocument(
  deps: PreventionDocumentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.documents.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
