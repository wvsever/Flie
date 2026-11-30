/**
 * Declarations of works per worksite, and what the official attendance resolver decides from
 * them (BE2, ADR 0017). Administrators record them; the resolver reads them. A declaration
 * never sends anything: an official registration stays a separate, explicit action.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  declarationOn,
  overlaps,
  readDeclaration,
  type SiteDeclaration,
} from '../domain/declarations';
import {
  actionsFor,
  resolveProvider,
  type Applicability,
  type OfficialAction,
  type OfficialProviderId,
} from '../domain/official-attendance';
import { hasPermission } from '../domain/roles';
import { isEffectiveOn } from '../domain/sites';
import type { Actor, Clock, Random } from './identity-ports';
import type {
  OfficialAttendanceProvider,
  Submission,
  SubmissionStore,
} from './official-attendance-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface DeclarationStore {
  listForSite(worksiteId: string): Promise<SiteDeclaration[]>;
  get(id: string): Promise<SiteDeclaration | null>;
  create(declaration: SiteDeclaration, actorId: string, now: string): Promise<void>;
  /** False when the version no longer matches. */
  remove(id: string, version: number, actorId: string, now: string): Promise<boolean>;
}

export interface DeclarationDeps {
  readonly declarations: DeclarationStore;
  readonly submissions: Pick<SubmissionStore, 'listForWorker'>;
  readonly store: Pick<
    SiteStore,
    'getWorksite' | 'findWorkerByUser' | 'listEngagements' | 'listAssignmentsForWorker'
  >;
  readonly providers: readonly Pick<OfficialAttendanceProvider, 'id'>[];
  readonly clock: Clock;
  readonly random: Random;
  readonly companyTimeZone: () => Promise<string>;
  readonly ciaoStartDate: LocalDate | null;
}

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function admin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

async function todayIn(deps: DeclarationDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

function decide(
  deps: DeclarationDeps,
  declaration: SiteDeclaration | null,
  date: LocalDate,
): Applicability {
  return resolveProvider({
    activity: declaration?.activity ?? null,
    declarationReference: declaration?.declarationReference ?? null,
    amountExclVatEur: declaration === null ? null : declaration.amountExclVatCents / 100,
    subcontractingLevels: declaration?.subcontractingLevels ?? null,
    date,
    ciaoStartDate: deps.ciaoStartDate,
  });
}

const enabled = (deps: DeclarationDeps, provider: OfficialProviderId): boolean =>
  deps.providers.some((candidate) => candidate.id === provider);

export interface SiteOfficialStatus {
  readonly date: LocalDate;
  readonly declarations: readonly SiteDeclaration[];
  /** What the resolver decides for today; never a guess. */
  readonly today: Applicability;
  /** True only when the decided provider is enabled in this installation (the mock, locally). */
  readonly providerEnabled: boolean;
}

/** A site's declarations and today's decision; administrators only. */
export async function siteOfficialStatus(
  deps: DeclarationDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteOfficialStatus>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if ((await deps.store.getWorksite(worksiteId)) === null) return fail({ kind: 'not-found' });
  const date = await todayIn(deps);
  const declarations = await deps.declarations.listForSite(worksiteId);
  const today = decide(deps, declarationOn(declarations, date), date);
  return ok({
    date,
    declarations,
    today,
    providerEnabled: today.kind === 'provider' && enabled(deps, today.provider),
  });
}

/** Records a declaration of works for a site; refused when it overlaps another one. */
export async function createDeclaration(
  deps: DeclarationDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<SiteDeclaration>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if ((await deps.store.getWorksite(worksiteId)) === null) return fail({ kind: 'not-found' });
  const read = readDeclaration(asBody(raw));
  if ('problem' in read)
    return fail({ kind: 'invalid', field: read.problem.field, reason: read.problem.reason });
  const existing = await deps.declarations.listForSite(worksiteId);
  if (existing.some((other) => overlaps(other, read.draft)))
    return fail({ kind: 'conflict', reason: 'declaration-overlaps' });
  const declaration: SiteDeclaration = {
    ...read.draft,
    id: deps.random.uuid(),
    worksiteId,
    version: 1,
  };
  await deps.declarations.create(declaration, allowed.value.userId, deps.clock.now());
  return ok(declaration);
}

/** Removes a declaration recorded by mistake or replaced; submissions keep their reference. */
export async function removeDeclaration(
  deps: DeclarationDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const version = asBody(raw)['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if ((await deps.declarations.get(id)) === null) return fail({ kind: 'not-found' });
  return (await deps.declarations.remove(id, version, allowed.value.userId, deps.clock.now()))
    ? ok({ removed: true })
    : fail({ kind: 'conflict', reason: 'version-mismatch' });
}

export interface MyOfficialSite {
  readonly worksiteId: string;
  readonly provider: OfficialProviderId;
  readonly actions: readonly OfficialAction[];
}

export interface MyOfficialStatus {
  readonly date: LocalDate;
  readonly workerId: string | null;
  /** Only today's planned sites where an enabled provider applies; empty by default. */
  readonly sites: readonly MyOfficialSite[];
  /** The member's own official registrations of today, newest first. */
  readonly submissions: readonly Submission[];
}

/**
 * What the signed-in member may register officially today, for Today. Shows a site only when a
 * provider applies there and is enabled, so nothing appears in a deployment, and says nothing
 * about other sites or other people.
 */
export async function myOfficialStatus(
  deps: DeclarationDeps,
  actor: Actor | null,
): Promise<Result<MyOfficialStatus>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const date = await todayIn(deps);
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null || deps.providers.length === 0)
    return ok({ date, workerId: worker?.id ?? null, sites: [], submissions: [] });
  const [engagements, assignments, submissions] = await Promise.all([
    deps.store.listEngagements(worker.id),
    deps.store.listAssignmentsForWorker(worker.id),
    deps.submissions.listForWorker(worker.id, 50),
  ]);
  const siteIds = [
    ...new Set(
      assignments
        .filter((assignment) => isEffectiveOn(assignment, date, worker, engagements))
        .map((assignment) => assignment.worksiteId),
    ),
  ];
  const sites: MyOfficialSite[] = [];
  for (const worksiteId of siteIds) {
    const decision = decide(
      deps,
      declarationOn(await deps.declarations.listForSite(worksiteId), date),
      date,
    );
    // CIAW is registered by an administrator, not from the worker's phone.
    if (decision.kind === 'provider' && decision.provider === 'ciao' && enabled(deps, 'ciao'))
      sites.push({ worksiteId, provider: decision.provider, actions: actionsFor(decision.model) });
  }
  return ok({
    date,
    workerId: worker.id,
    sites,
    submissions: submissions.filter(
      (submission) => submission.registrationDate === date && submission.createdBy === actor.userId,
    ),
  });
}
