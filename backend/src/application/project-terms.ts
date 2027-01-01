/**
 * The term of a contract with a private customer (BC97, ADR 0222 amendment of 1 January 2027), for
 * administrators. Advice only: nothing here refuses work, asks for time or sends a letter.
 */
import { readProjectTerm, type ProjectTermFields } from '../domain/project-terms';
import { holds, UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import type { PublicTermFacts } from './public-terms';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface ProjectTerm extends ProjectTermFields {
  readonly projectId: string;
  readonly version: number;
}
/** Extra work the customer approved (ADR 0163), as a reason to ask for more time. */
export interface ApprovedExtra {
  /** Of its quotation. */
  readonly id: string;
  readonly title: string;
  readonly approvedOn: string;
}
export interface ProjectTermFacts extends Pick<
  PublicTermFacts,
  'projectLabel' | 'weather' | 'daysOff'
> {
  /** Marked as a public works contract: its term has a page of its own, with the decree's rules. */
  readonly publicContract: boolean;
  readonly term: ProjectTerm | null;
  /** The last twenty; for administrators only, so a site page never gets them. */
  readonly extras: readonly ApprovedExtra[];
}
/** What a site page gets of it: days only, never the version or what a delay costs (BC97). */
export interface SiteProjectTerm extends Pick<ProjectTermFacts, 'weather' | 'daysOff'> {
  readonly term: Omit<ProjectTermFields, 'delayCents' | 'delayUnit' | 'delayMaxCents'>;
}
/** Null while the office typed no term, and for a public works contract. */
export function siteProjectTerm(facts: ProjectTermFacts | null): SiteProjectTerm | null {
  if (facts === null || facts.publicContract || facts.term === null) return null;
  const { termCount, termUnit, saturdays, startOn, extraDays, completedOn, acceptedDays } =
    facts.term;
  return {
    term: { termCount, termUnit, saturdays, startOn, extraDays, completedOn, acceptedDays },
    weather: facts.weather,
    daysOff: facts.daysOff,
  };
}

export interface ProjectTermStore {
  /** Null when there is no such project. */
  facts(projectId: string): Promise<ProjectTermFacts | null>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: ProjectTerm, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
}
export interface ProjectTermDeps extends SiteDeps {
  readonly terms: ProjectTermStore;
}

export async function getProjectTerm(
  deps: ProjectTermDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<ProjectTermFacts>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const facts = UUID.test(projectId) ? await deps.terms.facts(projectId) : null;
  return facts === null ? fail({ kind: 'not-found' }) : ok(facts);
}

/** Saves the facts against the version read; version 0 records them for the first time. */
export async function saveProjectTerm(
  deps: ProjectTermDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly term: ProjectTerm }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const facts = UUID.test(projectId) ? await deps.terms.facts(projectId) : null;
  if (facts === null) return fail({ kind: 'not-found' });
  if (facts.publicContract) return fail({ kind: 'conflict', reason: 'public-contract' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readProjectTerm(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (facts.term !== null && holds<ProjectTermFields>(facts.term, read.fields))
    return ok({ term: facts.term });
  const term: ProjectTerm = { projectId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.terms.save(term, allowed.value.userId, at))
    ? ok({ term })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeProjectTerm(
  deps: ProjectTermDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.terms.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
