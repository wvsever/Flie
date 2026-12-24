/**
 * The chain of companies on a project (BC2, ADR 0030), for administrators only. Recorded by hand:
 * nothing here is sent to an authority, and no rule reads it yet. Every change is audited.
 */
import { chainProblem, PARTIES_PER_PROJECT, readParty, type ChainParty } from '../domain/chain';
import { localDateIn, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

export interface ChainStore {
  list(projectId: string): Promise<ChainParty[]>;
  get(id: string): Promise<ChainParty | null>;
  /** The parties the installation's own company hired directly on these projects. */
  listDirect(projectIds: readonly string[]): Promise<ChainParty[]>;
  /** 'duplicate' when the id exists. */
  create(actorId: string, party: ChainParty, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    actorId: string,
    party: ChainParty,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface ChainDeps extends SiteDeps {
  readonly chain: ChainStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

const today = (deps: ChainDeps): LocalDate =>
  localDateIn(new Date(deps.clock.now()), 'Europe/Brussels');

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export async function listChain(
  deps: ChainDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<ChainParty[]>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  return ok(await deps.chain.list(projectId));
}

/** Adds a party; the id is chosen by the browser, so the same request again returns it. */
export async function addChainParty(
  deps: ChainDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly party: ChainParty; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readParty(body, today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const party: ChainParty = { id, projectId, ...read.fields, version: 1 };

  const existing = await deps.chain.get(id);
  if (existing !== null)
    return existing.projectId === projectId &&
      existing.name === party.name &&
      existing.role === party.role
      ? ok({ party: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const others = await deps.chain.list(projectId);
  if (others.length >= PARTIES_PER_PROJECT)
    return fail({ kind: 'conflict', reason: 'too-many-parties' });
  const problem = chainProblem(party, others);
  if (problem !== null) return fail({ kind: 'conflict', reason: problem });
  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.chain.create(allowed.value.userId, party, now)) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ party, replayed: false });
}

/** Changes a party, its place in the chain or its declaration, against the version read. */
export async function updateChainParty(
  deps: ChainDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<ChainParty>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.chain.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readParty(body, today(deps), current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A party does not change between client and contractor: that would rebuild the chain.
  if ((read.fields.role === 'client') !== (current.role === 'client'))
    return fail({ kind: 'invalid', field: 'role', reason: 'client-fixed' });
  const party: ChainParty = { ...current, ...read.fields, version: current.version + 1 };
  const problem = chainProblem(party, await deps.chain.list(current.projectId));
  if (problem !== null) return fail({ kind: 'conflict', reason: problem });
  const now = new Date(deps.clock.now()).toISOString();
  if (!(await deps.chain.update(allowed.value.userId, party, version, now)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(party);
}

/** A declaration of works recorded for a main contractor's own contract; no value is given. */
export interface SiteWorksDeclaration {
  readonly declaredBy: string;
  readonly ownCompany: boolean;
  readonly reference: string | null;
  readonly declaredOn: LocalDate | null;
}

/**
 * Which declarations of works should lie on a site as a copy (agreement of 4 December 2014 of joint
 * committee 124, art. 4), for administrators and the site's supervisors today; another site is
 * "not found".
 */
export async function getSiteWorksDeclarations(
  deps: ChainDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly declarations: readonly SiteWorksDeclaration[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, today(deps), 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  const parties = site.projectId === null ? [] : await deps.chain.list(site.projectId);
  return ok({
    declarations: parties
      .filter((one) => one.role === 'main-contractor' && one.declarationStatus === 'declared')
      .map(({ name, ownCompany, declarationReference, declaredOn }) => ({
        declaredBy: name,
        ownCompany,
        reference: declarationReference,
        declaredOn,
      })),
  });
}
