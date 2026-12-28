/**
 * The company's recognitions, and those recorded for the companies in a project's chain (BC31,
 * ADR 0083), for administrators. Nothing is looked up at an authority, no rule on the server reads
 * them and nothing is refused because one is missing.
 */
import { readRecognition, sameRecognition, type CompanyRecognition } from '../domain/recognitions';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

/** A recognition document in the dossier of the company behind a party of the chain. */
export interface PartyRecognition {
  readonly partyId: string;
  /** The category and class as the office typed them; null when left out. */
  readonly label: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
}

export interface PartnershipShare {
  readonly projectId: string;
  readonly basisPoints: number;
}

export interface RecognitionStore {
  /** By category. */
  list(): Promise<CompanyRecognition[]>;
  get(id: string): Promise<CompanyRecognition | null>;
  /** 'category-taken' when the company has a line for that category. */
  add(
    value: CompanyRecognition,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'category-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** The documents not withdrawn, matched on the company number both records keep. */
  ofChain(projectId: string): Promise<PartyRecognition[]>;
  /** The company's own share of each contract it carries out in a temporary partnership. */
  shares(): Promise<PartnershipShare[]>;
}

export interface RecognitionDeps {
  readonly recognitions: RecognitionStore;
  readonly store: Pick<SiteStore, 'getProject'>;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const nowOf = (deps: RecognitionDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listRecognitions(
  deps: RecognitionDeps,
  actor: Actor | null,
): Promise<Result<{ recognitions: CompanyRecognition[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ recognitions: await deps.recognitions.list() }) : allowed;
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addRecognition(
  deps: RecognitionDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ recognition: CompanyRecognition; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readRecognition(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const value: CompanyRecognition = { id, ...read.fields };
  const existing = await deps.recognitions.get(id);
  if (existing !== null)
    return sameRecognition(existing, value)
      ? ok({ recognition: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const added = await deps.recognitions.add(value, allowed.value.userId, nowOf(deps));
  if (added === 'added') return ok({ recognition: value, replayed: false });
  return fail({
    kind: 'conflict',
    reason: added === 'duplicate' ? 'mutation-reused' : 'category-taken',
  });
}

export async function removeRecognition(
  deps: RecognitionDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.recognitions.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

export async function listChainRecognitions(
  deps: RecognitionDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ recognitions: PartyRecognition[]; shares: PartnershipShare[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const [found, shares] = await Promise.all([
    deps.recognitions.ofChain(projectId),
    deps.recognitions.shares(),
  ]);
  return ok({ recognitions: found, shares });
}
