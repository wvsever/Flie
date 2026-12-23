/**
 * Prior notice and safety coordination facts per site (BC23, ADR 0046). Administrators record
 * them on the site page; a supervisor reads those of the sites they supervise; workers read
 * none. The advice (whether a prior notice and a coordinator appear to be needed, by when, and
 * who appoints) is worked out in the browser; the server keeps the facts, their scope, their
 * version and their audit, and decides nothing from them.
 *
 * The coordinator may also be linked to a person already in Flie (ADR 0046 amendment of
 * 6 December 2026): administrators set it, the server checks that the worker or member record
 * exists and is not erased, and a supervisor of the site reads only the person's display name,
 * to know whom to contact on site, never the record identifier.
 */
import {
  EMPTY_FACTS,
  readCoordinationFacts,
  sameFacts,
  type SiteCoordination,
  type SiteCoordinationFacts,
} from '../domain/site-coordination';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { getWorksite, type SiteDeps } from './sites';

export interface SiteCoordinationStore {
  /** The stored facts, or null when none were ever saved. */
  get(worksiteId: string): Promise<SiteCoordination | null>;
  /**
   * The saved facts of these sites, without the linked person or their name, for the
   * ready-to-start check (ADR 0046 amendment of 7 December 2026). Sites without saved facts are
   * left out.
   */
  listForSites(worksiteIds: readonly string[]): Promise<readonly SiteCoordination[]>;
  /** Whether a worker or member record exists and is not erased, so a coordinator may name it. */
  linkable(kind: 'worker' | 'member', id: string): Promise<boolean>;
  /**
   * Creates (expected version 0) or updates; false when the stored version no longer matches or
   * the linked person was erased meanwhile.
   */
  save(
    actorId: string,
    worksiteId: string,
    facts: SiteCoordinationFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface SiteCoordinationDeps extends SiteDeps {
  readonly coordination: SiteCoordinationStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

async function stored(deps: SiteCoordinationDeps, worksiteId: string): Promise<SiteCoordination> {
  return (
    (await deps.coordination.get(worksiteId)) ?? {
      worksiteId,
      ...EMPTY_FACTS,
      coordinatorName: null,
      version: 0,
    }
  );
}

/**
 * A site's facts, for an administrator or a supervisor of the site today. A worker is refused
 * (403); a site the actor may not see answers 404 like an unknown one. Without saved facts every
 * field is null and the version 0.
 */
export async function readSiteCoordination(
  deps: SiteCoordinationDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteCoordination>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!UUID.test(worksiteId)) return fail({ kind: 'not-found' });
  const site = await getWorksite(deps, actor, worksiteId);
  if (!site.ok) return site;
  const facts = await stored(deps, site.value.id);
  // A supervisor needs whom to contact, not which record: the name only.
  return ok(
    hasPermission(actor.role, 'sites:manage')
      ? facts
      : { ...facts, coordinatorWorkerId: null, coordinatorMemberId: null },
  );
}

/**
 * Saves a site's facts against the version read, for administrators on an active site. Fields
 * left out keep their value; the same facts again change nothing and return what is stored.
 */
export async function saveSiteCoordination(
  deps: SiteCoordinationDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<SiteCoordination>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const current = await stored(deps, worksiteId);
  const read = readCoordinationFacts(body, current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A replay of the same save answers with what is stored, whatever version it carried.
  if (current.version > 0 && sameFacts(current, read.facts)) return ok(current);
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  // A new link must name a record that exists and is not erased; an unchanged one is kept as is.
  for (const [kind, field, id, was] of [
    ['worker', 'coordinatorWorkerId', read.facts.coordinatorWorkerId, current.coordinatorWorkerId],
    ['member', 'coordinatorMemberId', read.facts.coordinatorMemberId, current.coordinatorMemberId],
  ] as const)
    if (id !== null && id !== was && !(await deps.coordination.linkable(kind, id)))
      return fail({ kind: 'invalid', field, reason: 'unknown-person' });
  if (
    !(await deps.coordination.save(actor.userId, worksiteId, read.facts, version, deps.clock.now()))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(await stored(deps, worksiteId));
}
