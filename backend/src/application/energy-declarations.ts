/**
 * The Flemish energy performance declaration of a project (BC101, ADR 0217), for administrators.
 * Nothing reads these days to refuse anything, and Flie files no declaration.
 */
import type { LocalDate } from '../domain/dates';
import { readEnergyDeclaration, type EnergyDeclarationFields } from '../domain/energy-declarations';
import { holds, UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface EnergyDeclaration extends EnergyDeclarationFields {
  readonly projectId: string;
  readonly version: number;
}
export interface EnergyDeclarationFacts {
  readonly declaration: EnergyDeclaration | null;
  /** Whether an active site of the project is recorded in Flanders. */
  readonly inFlanders: boolean;
  /** Whether the office marked a quotation of the project as falling under the Breyne Act. */
  readonly breyne: boolean;
}

export interface EnergyDeclarationDue {
  readonly projectId: string;
  readonly projectLabel: string;
  readonly lastOn: LocalDate;
}

export interface EnergyDeclarationStore {
  facts(projectId: string): Promise<EnergyDeclarationFacts>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: EnergyDeclaration, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
  /** Declarations the company still has to file with a last day up to `until`, first day first. */
  due(until: LocalDate): Promise<EnergyDeclarationDue[]>;
}

export interface EnergyDeclarationDeps extends SiteDeps {
  readonly declarations: EnergyDeclarationStore;
}

export async function getEnergyDeclaration(
  deps: EnergyDeclarationDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<EnergyDeclarationFacts & { readonly projectLabel: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  return ok({ projectLabel: project.label, ...(await deps.declarations.facts(projectId)) });
}

/** Saves the days against the version read; version 0 records them for the first time. */
export async function saveEnergyDeclaration(
  deps: EnergyDeclarationDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly declaration: EnergyDeclaration }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readEnergyDeclaration(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { declaration: stored } = await deps.declarations.facts(projectId);
  if (stored !== null && holds<EnergyDeclarationFields>(stored, read.fields))
    return ok({ declaration: stored });
  const next: EnergyDeclaration = { projectId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.declarations.save(next, allowed.value.userId, at))
    ? ok({ declaration: next })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeEnergyDeclaration(
  deps: EnergyDeclarationDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) &&
    (await deps.declarations.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
