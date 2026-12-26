/**
 * Safety qualifications and the qualifications a company requires on its sites (BC8, ADR 0039).
 *
 * Who sees what, derived from the session only:
 * - administrators record and read every worker's records and set each site's requirements;
 * - a supervisor reads, for a site they supervise today, the requirements and how each worker on
 *   the site's crew stands: the kind and the days, never the issuer, reference or reason;
 * - every member reads their own records in full;
 * - an administrator, or a supervisor of the site today, records whether it is a temporary or
 *   mobile construction site (amendment of 5 December 2026), a fact and not a person's data;
 * - anything else answers forbidden for the role, or not-found for an id outside its scope.
 * Validity is worked out in the browser. Nothing here blocks time recording or planning.
 */
import {
  QUALIFICATIONS_PER_WORKER,
  isTemporaryMobile,
  readQualification,
  readRequiredKinds,
  type SafetyKind,
  type SafetyQualification,
  type TemporaryMobile,
} from '../domain/safety';
import { isLocalDate, type LocalDate } from '../domain/dates';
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

export interface SiteProductName {
  readonly worksiteId: string;
  readonly name: string;
}

/** A site's recorded answer; a site without one is unknown and is not listed. */
export interface SiteTemporaryMobile {
  readonly worksiteId: string;
  readonly answer: Exclude<TemporaryMobile, 'unknown'>;
}

/**
 * A worker's first planned or recorded day on a construction site (ADR 0039, amendment of
 * 5 December 2026): at a site recorded as temporary or mobile, or where the company requires
 * basic safety training. The browser counts the first month from it.
 */
export interface FirstSiteDay {
  readonly workerId: string;
  readonly firstDay: LocalDate;
}

/**
 * A worker's first planned or recorded day on one construction site. The site information of
 * art. 50bis, § 4 of the royal decree of 25 January 2001 is due "voorafgaand aan de tewerkstelling
 * op de bouwplaats"; the decree does not say whether once or for each site, so Flie reminds of it
 * up to the first day on each site (owner decision of 8 December 2026,
 * D-470ba215-7ab8-42d4-859a-212bd28412c4). The first month for the training still counts from
 * the first day on any construction site (`FirstSiteDay`).
 */
export interface SiteFirstDay {
  readonly workerId: string;
  readonly worksiteId: string;
  readonly firstDay: LocalDate;
}

/** Each worker's earliest day over all construction sites, by worker. */
export function firstDayPerWorker(rows: readonly SiteFirstDay[]): FirstSiteDay[] {
  const first = new Map<string, LocalDate>();
  for (const row of rows) {
    const known = first.get(row.workerId);
    if (known === undefined || row.firstDay < known) first.set(row.workerId, row.firstDay);
  }
  return [...first]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([workerId, firstDay]) => ({ workerId, firstDay }));
}

/**
 * Whether the company marked a worker as a blue-collar worker of a PC 124 employer, and when
 * they entered the construction sector, if known: what the PC 124 refresher-due date reads.
 */
export interface SafetyProfile {
  readonly workerId: string;
  readonly pc124BlueCollar: boolean;
  readonly sectorEntryOn: LocalDate | null;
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
  /** The answers recorded for active sites. */
  listTemporaryMobile(): Promise<SiteTemporaryMobile[]>;
  /** The products in use on active sites that a person marked as containing diisocyanates (BC49). */
  listDiisocyanateProducts(): Promise<SiteProductName[]>;
  getTemporaryMobile(worksiteId: string): Promise<TemporaryMobile>;
  /** Writes and audits only a change; 'unknown' removes the answer. */
  setTemporaryMobile(
    actorId: string,
    worksiteId: string,
    answer: TemporaryMobile,
    now: string,
  ): Promise<void>;
  /**
   * The first day of each worker given, or of every worker with null, on each construction site;
   * one row per worker and site.
   */
  firstSiteDays(workerIds: readonly string[] | null): Promise<SiteFirstDay[]>;
  /** The profiles of active workers; a worker without one is not marked. */
  listProfiles(): Promise<SafetyProfile[]>;
  /** Writes and audits only a change. */
  setProfile(actorId: string, profile: SafetyProfile, now: string): Promise<void>;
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
  readonly temporaryMobile: TemporaryMobile;
  readonly crew: readonly {
    readonly workerId: string;
    readonly workerName: string;
    /** Null while the worker has no planned or recorded day on a construction site. */
    readonly firstSiteDay: LocalDate | null;
    /** The first planned or recorded day on this site, null while it is not one yet. */
    readonly firstDayHere: LocalDate | null;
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
    readonly temporaryMobile: SiteTemporaryMobile[];
    readonly firstSiteDays: FirstSiteDay[];
    readonly siteFirstDays: SiteFirstDay[];
    readonly profiles: SafetyProfile[];
    readonly diisocyanateProducts: SiteProductName[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [qualifications, requirements, temporaryMobile, siteFirstDays, profiles, products] =
    await Promise.all([
      deps.safety.list(),
      deps.safety.listRequirements(),
      deps.safety.listTemporaryMobile(),
      deps.safety.firstSiteDays(null),
      deps.safety.listProfiles(),
      deps.safety.listDiisocyanateProducts(),
    ]);
  const firstSiteDays = firstDayPerWorker(siteFirstDays);
  return ok({
    qualifications,
    requirements,
    temporaryMobile,
    firstSiteDays,
    siteFirstDays,
    profiles,
    diisocyanateProducts: products,
  });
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
  const workerIds = [...names.keys()];
  const [requirements, held, temporaryMobile, firstDays] = await Promise.all([
    deps.safety.getRequirements(worksiteId),
    deps.safety.listForWorkers(workerIds),
    deps.safety.getTemporaryMobile(worksiteId),
    workerIds.length === 0 ? Promise.resolve([]) : deps.safety.firstSiteDays(workerIds),
  ]);
  const first = new Map(
    firstDayPerWorker(firstDays).map((entry) => [entry.workerId, entry.firstDay]),
  );
  const here = new Map(
    firstDays
      .filter((entry) => entry.worksiteId === worksiteId)
      .map((entry) => [entry.workerId, entry.firstDay]),
  );
  return ok({
    ...requirements,
    temporaryMobile,
    crew: [...names].map(([workerId, workerName]) => ({
      workerId,
      workerName,
      firstSiteDay: first.get(workerId) ?? null,
      firstDayHere: here.get(workerId) ?? null,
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

/**
 * Records whether a site is a temporary or mobile construction site (amendment of 5 December
 * 2026): an administrator for any site, a supervisor for a site they supervise today; anyone
 * else is refused. Sending the stored answer again changes nothing and answers it again.
 */
export async function setTemporaryMobile(
  deps: SafetyDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<{ readonly worksiteId: string; readonly answer: TemporaryMobile }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(
      actor.userId,
      await today(deps),
      'supervisor',
    );
    if (!supervised.includes(worksiteId)) return fail({ kind: 'forbidden' });
  }
  const answer = asBody(raw)['answer'];
  if (!isTemporaryMobile(answer))
    return fail({ kind: 'invalid', field: 'answer', reason: 'answer' });
  if ((await deps.safety.getTemporaryMobile(worksiteId)) === answer)
    return ok({ worksiteId, answer });
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  await deps.safety.setTemporaryMobile(actor.userId, worksiteId, answer, deps.clock.now());
  return ok({ worksiteId, answer });
}

/**
 * Marks whether a worker is a blue-collar worker of a PC 124 employer, with the day they entered
 * the construction sector if known; administrators only. Nobody has to fill it in. Sending the
 * stored profile again changes nothing.
 */
export async function setSafetyProfile(
  deps: SafetyDeps,
  actor: Actor | null,
  workerId: string,
  raw: unknown,
): Promise<Result<SafetyProfile>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(workerId) || (await deps.store.getWorker(workerId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const marked = body['pc124BlueCollar'];
  if (typeof marked !== 'boolean')
    return fail({ kind: 'invalid', field: 'pc124BlueCollar', reason: 'required' });
  const entry = body['sectorEntryOn'] ?? null;
  if (entry !== null && entry !== '' && !isLocalDate(entry))
    return fail({ kind: 'invalid', field: 'sectorEntryOn', reason: 'date' });
  const profile: SafetyProfile = {
    workerId,
    pc124BlueCollar: marked,
    sectorEntryOn: entry === '' || entry === null ? null : entry,
  };
  await deps.safety.setProfile(allowed.value.userId, profile, deps.clock.now());
  return ok(profile);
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
