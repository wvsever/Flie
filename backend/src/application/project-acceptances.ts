/**
 * Acceptance and guarantee dates of a project (BC65, ADR 0129), for administrators. A public works
 * contract keeps its acceptance days on its own page (BC25); they are shown here, never typed
 * twice. Nothing reads these dates to refuse anything.
 */
import type { LocalDate } from '../domain/dates';
import { readAcceptance, type AcceptanceFields } from '../domain/project-acceptances';
import { holds, UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface ProjectAcceptance extends AcceptanceFields {
  readonly projectId: string;
  readonly version: number;
}
export interface AcceptanceDays {
  readonly provisionalOn: LocalDate | null;
  readonly finalOn: LocalDate | null;
}
export interface WarrantyEnd {
  readonly id: string;
  readonly projectId: string;
  readonly projectLabel: string;
  readonly label: string;
  readonly endsOn: LocalDate;
}
/** What Flie holds about a project's acceptance, from each page that records some of it. */
export interface AcceptanceFacts {
  readonly acceptance: ProjectAcceptance | null;
  /** The days on the public works contract; null without one. */
  readonly publicContract: AcceptanceDays | null;
  /** The latest quotation the office marked as falling under the Breyne Act; null without one. */
  readonly breyne: (AcceptanceDays & { readonly signedOn: LocalDate | null }) | null;
  readonly warranties: readonly WarrantyEnd[];
}

export interface ProjectAcceptanceStore {
  facts(projectId: string): Promise<AcceptanceFacts>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: ProjectAcceptance, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
  /** Active projects whose provisional acceptance is a year old or more, without a final one. */
  awaitingFinal(day: LocalDate): Promise<
    readonly {
      readonly projectId: string;
      readonly projectLabel: string;
      readonly provisionalOn: LocalDate;
    }[]
  >;
  /** Guarantees and warranties whose last day lies in the range, first day first. */
  ending(
    from: LocalDate,
    until: LocalDate,
  ): Promise<{
    readonly guarantees: readonly {
      readonly projectId: string;
      readonly projectLabel: string;
      readonly endsOn: LocalDate;
    }[];
    readonly warranties: readonly WarrantyEnd[];
  }>;
}

export interface ProjectAcceptanceDeps extends SiteDeps {
  readonly acceptances: ProjectAcceptanceStore;
}

export interface AcceptancePage extends AcceptanceFacts {
  readonly projectLabel: string;
}

export async function getAcceptance(
  deps: ProjectAcceptanceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<AcceptancePage>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  return ok({ projectLabel: project.label, ...(await deps.acceptances.facts(projectId)) });
}

/** Saves the dates against the version read; version 0 records them for the first time. */
export async function saveAcceptance(
  deps: ProjectAcceptanceDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly acceptance: ProjectAcceptance }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readAcceptance(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { acceptance: stored, publicContract } = await deps.acceptances.facts(projectId);
  for (const field of ['singleAcceptance', 'provisionalOn', 'finalOn'] as const)
    if (publicContract !== null && read.fields[field] !== null)
      return fail({ kind: 'invalid', field, reason: 'public-contract' });
  if (stored !== null && holds<AcceptanceFields>(stored, read.fields))
    return ok({ acceptance: stored });
  const next: ProjectAcceptance = { projectId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.acceptances.save(next, allowed.value.userId, at))
    ? ok({ acceptance: next })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeAcceptance(
  deps: ProjectAcceptanceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) &&
    (await deps.acceptances.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
