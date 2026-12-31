/**
 * The Flemish premium for an asbestos roof replaced under solar panels, per project (BC111, ADR 0218), for administrators.
 * Nothing reads these facts to refuse anything, and Flie applies for no premium.
 */
import type { LocalDate } from '../domain/dates';
import { readRoofPremium, type RoofPremiumFields, type RoofStepDue } from '../domain/roof-premiums';
import { holds, UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

export interface RoofPremium extends RoofPremiumFields {
  readonly projectId: string;
  readonly version: number;
}
export interface RoofPremiumFacts {
  readonly premium: RoofPremium | null;
  /** Whether a site of the project, also a closed one, is recorded in Flanders. */
  readonly inFlanders: boolean;
}

export interface RoofPremiumDue extends RoofStepDue {
  readonly projectId: string;
  readonly projectLabel: string;
}

export interface RoofPremiumStore {
  facts(projectId: string): Promise<RoofPremiumFacts>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: RoofPremium, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
  /** Projects with a last day of the premium near or just passed, first day first. */
  due(today: LocalDate): Promise<RoofPremiumDue[]>;
}

export interface RoofPremiumDeps extends SiteDeps {
  readonly premiums: RoofPremiumStore;
}

export async function getRoofPremium(
  deps: RoofPremiumDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<RoofPremiumFacts & { readonly projectLabel: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  return ok({ projectLabel: project.label, ...(await deps.premiums.facts(projectId)) });
}

/** Saves the facts against the version read; version 0 records them for the first time. */
export async function saveRoofPremium(
  deps: RoofPremiumDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly premium: RoofPremium }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readRoofPremium(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { premium: stored } = await deps.premiums.facts(projectId);
  if (stored !== null && holds<RoofPremiumFields>(stored, read.fields))
    return ok({ premium: stored });
  const next: RoofPremium = { projectId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.premiums.save(next, allowed.value.userId, at))
    ? ok({ premium: next })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeRoofPremium(
  deps: RoofPremiumDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.premiums.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
