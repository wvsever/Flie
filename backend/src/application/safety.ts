/**
 * Safety qualifications and the qualifications a company requires on its sites (BC8, ADR 0039).
 *
 * Who sees what, derived from the session only:
 * - administrators record and read every worker's records and set each site's requirements;
 * - a supervisor reads, for a site they supervise today, the requirements and how each worker on
 *   the site's crew stands: the kind and the days, never the issuer, reference or reason;
 * - every member reads their own records in full;
 * - anything else answers forbidden for the role, or not-found for an id outside its scope.
 * Validity is worked out in the browser. Nothing here blocks time recording or planning.
 */
import {
  QUALIFICATIONS_PER_WORKER,
  readQualification,
  readRequiredKinds,
  type SafetyKind,
  type SafetyQualification,
} from '../domain/safety';
import type { LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface SiteRequirements {
  readonly worksiteId: string;
  readonly kinds: readonly SafetyKind[];
  /** 0 while the company has recorded none for the site. */
  readonly version: number;
}

export interface SafetyStore {
  /** Current records of active workers. */
  list(): Promise<SafetyQualification[]>;
  /** Current records of the given workers. */
  listForWorkers(workerIds: readonly string[]): Promise<SafetyQualification[]>;
  get(id: string): Promise<SafetyQualification | null>;
  countCurrent(workerId: string): Promise<number>;
  /** 'duplicate' when the id exists. */
  create(
    actorId: string,
    qualification: SafetyQualification,
    now: string,
  ): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    actorId: string,
    qualification: SafetyQualification,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Requirements of active sites that have any recorded. */
  listRequirements(): Promise<SiteRequirements[]>;
  getRequirements(worksiteId: string): Promise<SiteRequirements>;
  /** False when the stored version (0 for none) no longer matches. */
  setRequirements(
    actorId: string,
    worksiteId: string,
    kinds: readonly SafetyKind[],
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface SafetyDeps extends SiteDeps {
  readonly safety: SafetyStore;
}

/** What a site's supervisor reads about a worker's record: the kind and its days, nothing else. */
export interface QualificationValidity {
  readonly kind: SafetyKind;
  readonly obtainedOn: LocalDate;
  readonly validUntil: LocalDate | null;
  readonly exempt: boolean;
}

export interface SiteSafety extends SiteRequirements {
  readonly crew: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly qualifications: readonly QualificationValidity[];
  }[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

/** Every current record and every site's requirements, for the Dossier and the Plan pages. */
export async function readSafety(
  deps: SafetyDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly qualifications: SafetyQualification[];
    readonly requirements: SiteRequirements[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [qualifications, requirements] = await Promise.all([
    deps.safety.list(),
    deps.safety.listRequirements(),
  ]);
  return ok({ qualifications, requirements });
}

/** Adds a record; the id is chosen by the browser, so the same request again returns it. */
export async function addQualification(
  deps: SafetyDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly qualification: SafetyQualification; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const workerId = body['workerId'];
  if (typeof workerId !== 'string')
    return fail({ kind: 'invalid', field: 'workerId', reason: 'required' });
  const read = readQualification(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A withdrawn record is not added; it is withdrawn later.
  if (read.fields.withdrawnOn !== null)
    return fail({ kind: 'invalid', field: 'withdrawnOn', reason: 'not-allowed' });

  const existing = await deps.safety.get(id);
  if (existing !== null)
    return existing.workerId === workerId && existing.kind === read.fields.kind
      ? ok({ qualification: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  // Unknown identifiers answer 404, so an id reveals nothing.
  if (!UUID.test(workerId) || (await deps.store.getWorker(workerId)) === null)
    return fail({ kind: 'not-found' });
  if ((await deps.safety.countCurrent(workerId)) >= QUALIFICATIONS_PER_WORKER)
    return fail({ kind: 'conflict', reason: 'too-many-qualifications' });

  const qualification: SafetyQualification = { id, workerId, ...read.fields, version: 1 };
  if (
    (await deps.safety.create(allowed.value.userId, qualification, deps.clock.now())) ===
    'duplicate'
  )
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ qualification, replayed: false });
}

/** Corrects or withdraws a record against the version read. */
export async function updateQualification(
  deps: SafetyDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<SafetyQualification>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.safety.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (current.withdrawnOn !== null) return fail({ kind: 'conflict', reason: 'withdrawn' });
  const read = readQualification(body, current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const qualification: SafetyQualification = {
    ...current,
    ...read.fields,
    version: current.version + 1,
  };
  if (!(await deps.safety.update(allowed.value.userId, qualification, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(qualification);
}

/**
 * Sets which kinds the company requires on a site, against the version read (0 while none is
 * recorded). Sending the kinds already stored changes nothing and answers them again.
 */
export async function setSiteRequirements(
  deps: SafetyDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<SiteRequirements>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readRequiredKinds(body['kinds']);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.safety.getRequirements(worksiteId);
  if (stored.kinds.join() === read.kinds.join() && stored.version > 0) return ok(stored);
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  if (
    !(await deps.safety.setRequirements(
      allowed.value.userId,
      worksiteId,
      read.kinds,
      version,
      deps.clock.now(),
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ worksiteId, kinds: read.kinds, version: version + 1 });
}

/**
 * A site's requirements and how its crew stands, for an administrator or a supervisor of the
 * site today. The crew is everyone with an assignment there that has not ended before today.
 */
export async function readSiteSafety(
  deps: SafetyDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteSafety>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const date = await today(deps);
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  const names = new Map<string, string>();
  for (const assignment of await deps.store.listAssignmentsForWorksite(worksiteId))
    if (assignment.endsOn === null || assignment.endsOn >= date)
      names.set(assignment.workerId, assignment.workerName);
  const [requirements, held] = await Promise.all([
    deps.safety.getRequirements(worksiteId),
    deps.safety.listForWorkers([...names.keys()]),
  ]);
  return ok({
    ...requirements,
    crew: [...names].map(([workerId, workerName]) => ({
      workerId,
      workerName,
      qualifications: held
        .filter((qualification) => qualification.workerId === workerId)
        .map((qualification) => ({
          kind: qualification.kind,
          obtainedOn: qualification.obtainedOn,
          validUntil: qualification.validUntil,
          exempt: qualification.exemptionReason !== null,
        })),
    })),
  });
}

/** The signed-in member's own current records, in full; none without a worker record. */
export async function readMySafety(
  deps: SafetyDeps,
  actor: Actor | null,
): Promise<Result<SafetyQualification[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const worker = await deps.store.findWorkerByUser(actor.userId);
  return ok(worker === null ? [] : await deps.safety.listForWorkers([worker.id]));
}
