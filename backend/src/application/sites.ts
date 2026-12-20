import { isTimeZone } from '../domain/company';
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import { validDisplayName } from '../domain/members';
import { hasPermission, type Permission } from '../domain/roles';
import {
  HOME_COUNTRY,
  SITE_ROLES,
  checkEnd,
  checkNewAssignment,
  checkNewEngagement,
  isEffectiveOn,
  isSelectable,
  readContractRole,
  readContractValue,
  readOfficialAttendanceUrl,
  readRegion,
  readPriorNotice,
  readSiteCountry,
  readSubcontractingLevels,
  validCoordinates,
  type Assignment,
  type Employer,
  type Engagement,
  type Project,
  type RecordState,
  type SiteRegion,
  type SiteRole,
  isWorkerCategory,
  type Worker,
  type Worksite,
} from '../domain/sites';
import type { Actor, Clock, Random } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { AssignmentView, ProjectPatch, SiteStore, WorksitePatch } from './site-ports';

export interface SiteDeps {
  readonly store: SiteStore;
  readonly clock: Clock;
  readonly random: Random;
  /** The company's IANA time zone; "today" is the calendar date there. */
  readonly companyTimeZone: () => Promise<string>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;

function asBody(body: unknown): Body {
  return typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};
}

function authorize(actor: Actor | null, permission: Permission): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, permission)) return fail({ kind: 'forbidden' });
  return ok(actor);
}

function invalid<T>(field: string, reason: string): Result<T> {
  return fail({ kind: 'invalid', field, reason });
}

function versionOf(body: Body): number | null {
  const version = body['version'];
  return typeof version === 'number' && Number.isSafeInteger(version) ? version : null;
}

function isState(value: unknown): value is RecordState {
  return value === 'active' || value === 'archived';
}

function isSiteRole(value: unknown): value is SiteRole {
  return typeof value === 'string' && (SITE_ROLES as readonly string[]).includes(value);
}

function optionalEnd(body: Body): LocalDate | null | undefined {
  const endsOn = body['endsOn'];
  if (endsOn === undefined || endsOn === null) return null;
  return isLocalDate(endsOn) ? endsOn : undefined;
}

export async function today(deps: SiteDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

const updated = <T>(changed: boolean, value: () => Promise<T | null>): Promise<Result<T>> =>
  changed
    ? value().then((current) => (current === null ? fail({ kind: 'not-found' }) : ok(current)))
    : Promise.resolve(fail({ kind: 'conflict', reason: 'version-mismatch' }));

// ---- Employers -----------------------------------------------------------

export async function listEmployers(
  deps: SiteDeps,
  actor: Actor | null,
): Promise<Result<Employer[]>> {
  const allowed = authorize(actor, 'workers:manage');
  return allowed.ok ? ok(await deps.store.listEmployers()) : allowed;
}

export async function createEmployer(
  deps: SiteDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Employer>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!validDisplayName(body['displayName'])) return invalid('displayName', 'length');
  const agency = body['temporaryAgency'] ?? false;
  if (typeof agency !== 'boolean') return invalid('temporaryAgency', 'boolean');
  const employer: Employer = {
    id: deps.random.uuid(),
    displayName: body['displayName'].trim(),
    ownCompany: false,
    temporaryAgency: agency,
    state: 'active',
    version: 1,
  };
  await deps.store.createEmployer(allowed.value.userId, employer, deps.clock.now());
  return ok(employer);
}

export async function updateEmployer(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Employer>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid('version', 'required');
  const patch: { displayName?: string; state?: RecordState; temporaryAgency?: boolean } = {};
  if (body['displayName'] !== undefined) {
    if (!validDisplayName(body['displayName'])) return invalid('displayName', 'length');
    patch.displayName = body['displayName'].trim();
  }
  if (body['state'] !== undefined) {
    if (!isState(body['state'])) return invalid('state', 'unknown-state');
    patch.state = body['state'];
  }
  if (body['temporaryAgency'] !== undefined) {
    if (typeof body['temporaryAgency'] !== 'boolean') return invalid('temporaryAgency', 'boolean');
    patch.temporaryAgency = body['temporaryAgency'];
  }
  const existing = await deps.store.getEmployer(id);
  if (existing === null) return fail({ kind: 'not-found' });
  // The company itself is never its own temporary work agency (BC15, ADR 0038).
  if (existing.ownCompany && (patch.state === 'archived' || patch.temporaryAgency === true))
    return fail({ kind: 'conflict', reason: 'own-company' });
  const changed = await deps.store.updateEmployer(
    allowed.value.userId,
    id,
    patch,
    version,
    deps.clock.now(),
  );
  return updated(changed, () => deps.store.getEmployer(id));
}

// ---- Workers and engagements --------------------------------------------

export interface WorkerView extends Worker {
  readonly engagements: readonly Engagement[];
}

export async function listWorkers(
  deps: SiteDeps,
  actor: Actor | null,
): Promise<Result<WorkerView[]>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const [workers, engagements] = await Promise.all([
    deps.store.listWorkers(),
    deps.store.listEngagements(),
  ]);
  return ok(
    workers.map((worker) => ({
      ...worker,
      engagements: engagements.filter((e) => e.workerId === worker.id),
    })),
  );
}

/**
 * The posting status a new engagement starts with (ADR 0032, amendment of 4 December 2026): the
 * company's own employees are employed by it here, so there is no posting question to ask about
 * them; for any other employer it stays unknown until the office records it. An administrator can
 * still change either in the dossier.
 */
function initialPosting(employer: Pick<Employer, 'ownCompany'>): 'domestic' | 'unknown' {
  return employer.ownCompany ? 'domestic' : 'unknown';
}

export async function createWorker(
  deps: SiteDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<WorkerView>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!validDisplayName(body['displayName'])) return invalid('displayName', 'length');
  if (!isLocalDate(body['startsOn'])) return invalid('startsOn', 'date');
  const employerId = body['employerId'];
  if (typeof employerId !== 'string') return invalid('employerId', 'required');
  const employer = await deps.store.getEmployer(employerId);
  if (employer === null) return invalid('employerId', 'unknown');
  if (employer.state !== 'active') return fail({ kind: 'conflict', reason: 'employer-archived' });
  const userId = body['userId'] ?? null;
  if (userId !== null && typeof userId !== 'string') return invalid('userId', 'type');
  if (userId !== null && (await deps.store.findWorkerByUser(userId)) !== null) {
    return fail({ kind: 'conflict', reason: 'user-already-linked' });
  }

  const worker: Worker = {
    id: deps.random.uuid(),
    displayName: body['displayName'].trim(),
    userId,
    active: true,
    erased: false,
    version: 1,
  };
  const engagement: Engagement = {
    id: deps.random.uuid(),
    workerId: worker.id,
    employerId,
    startsOn: body['startsOn'],
    endsOn: null,
    postingStatus: initialPosting(employer),
    postingNote: null,
    workerCategory: 'unknown',
    version: 1,
  };
  try {
    await deps.store.createWorker(allowed.value.userId, worker, engagement, deps.clock.now());
  } catch {
    return invalid('userId', 'unknown');
  }
  return ok({ ...worker, engagements: [engagement] });
}

export async function updateWorker(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Worker>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid('version', 'required');
  const patch: { displayName?: string; userId?: string | null; active?: boolean } = {};
  if (body['displayName'] !== undefined) {
    if (!validDisplayName(body['displayName'])) return invalid('displayName', 'length');
    patch.displayName = body['displayName'].trim();
  }
  if (body['userId'] !== undefined) {
    if (body['userId'] !== null && typeof body['userId'] !== 'string')
      return invalid('userId', 'type');
    patch.userId = body['userId'];
  }
  if (body['active'] !== undefined) {
    if (typeof body['active'] !== 'boolean') return invalid('active', 'type');
    patch.active = body['active'];
  }
  const existing = await deps.store.getWorker(id);
  if (existing === null) return fail({ kind: 'not-found' });
  if (existing.erased) return fail({ kind: 'conflict', reason: 'erased' });
  const changed = await deps.store.updateWorker(
    allowed.value.userId,
    id,
    patch,
    version,
    deps.clock.now(),
  );
  if (changed === 'conflict') return fail({ kind: 'conflict', reason: 'user-already-linked' });
  return updated(changed, () => deps.store.getWorker(id));
}

export async function addEngagement(
  deps: SiteDeps,
  actor: Actor | null,
  workerId: string,
  raw: unknown,
): Promise<Result<Engagement>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!isLocalDate(body['startsOn'])) return invalid('startsOn', 'date');
  const endsOn = optionalEnd(body);
  if (endsOn === undefined) return invalid('endsOn', 'date');
  const employerId = body['employerId'];
  if (typeof employerId !== 'string') return invalid('employerId', 'required');
  const [worker, employer] = await Promise.all([
    deps.store.getWorker(workerId),
    deps.store.getEmployer(employerId),
  ]);
  if (worker === null) return fail({ kind: 'not-found' });
  if (employer === null) return invalid('employerId', 'unknown');
  const range = { startsOn: body['startsOn'], endsOn };
  const violation = checkNewEngagement(range, employer, await deps.store.listEngagements(workerId));
  if (violation !== null) {
    return violation === 'invalid-range'
      ? invalid('endsOn', violation)
      : fail({ kind: 'conflict', reason: violation });
  }
  const engagement: Engagement = {
    id: deps.random.uuid(),
    workerId,
    employerId,
    ...range,
    postingStatus: initialPosting(employer),
    postingNote: null,
    workerCategory: 'unknown',
    version: 1,
  };
  await deps.store.createEngagement(allowed.value.userId, engagement, deps.clock.now());
  return ok(engagement);
}

async function endRange<
  T extends { startsOn: LocalDate; endsOn: LocalDate | null; version: number },
>(
  raw: unknown,
  load: () => Promise<T | null>,
  end: (endsOn: LocalDate, version: number) => Promise<boolean>,
): Promise<Result<T>> {
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid('version', 'required');
  if (!isLocalDate(body['endsOn'])) return invalid('endsOn', 'date');
  const existing = await load();
  if (existing === null) return fail({ kind: 'not-found' });
  if (existing.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const violation = checkEnd(existing, body['endsOn']);
  if (violation !== null) return fail({ kind: 'conflict', reason: violation });
  return updated(await end(body['endsOn'], version), load);
}

export async function endEngagement(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Engagement>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  return endRange(
    raw,
    () => deps.store.getEngagement(id),
    (endsOn, version) =>
      deps.store.endEngagement(allowed.value.userId, id, endsOn, version, deps.clock.now()),
  );
}

/**
 * Records whether the worker of an engagement is a manual worker (BC29, ADR 0050 amendment
 * accepted by the owner on 16 December 2026): 'manual', 'other' or 'unknown'. Administrators only,
 * against the version read; the audit event names the change, not the value. A repeated request
 * with the version it was sent with answers the stored engagement when the value is already the
 * one asked for, so a retried save is safe. Advice only: nothing reads it to refuse anything.
 */
export async function setWorkerCategory(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Engagement>> {
  const allowed = authorize(actor, 'workers:manage');
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.store.getEngagement(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid('version', 'required');
  const category = body['workerCategory'];
  if (!isWorkerCategory(category)) return invalid('workerCategory', 'unknown-category');
  if (current.version === version + 1 && current.workerCategory === category) return ok(current);
  if (
    !(await deps.store.setEngagementCategory(
      allowed.value.userId,
      id,
      category,
      version,
      deps.clock.now(),
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ ...current, workerCategory: category, version: current.version + 1 });
}

// ---- Projects -----------------------------------------------------------

/**
 * The project's scope as sent: only the fields present are read, and null clears one (ADR 0025,
 * second amendment). The value arrives in euro and is kept in cents.
 */
function readProjectScope(body: Body): Result<ProjectPatch> {
  const patch: { -readonly [K in keyof ProjectPatch]: ProjectPatch[K] } = {};
  if (body['contractValueExclVatEur'] !== undefined) {
    const read = readContractValue(body['contractValueExclVatEur']);
    if (!('value' in read)) return invalid('contractValueExclVatEur', read.reason);
    patch.contractValueExclVatCents = read.value;
  }
  if (body['contractRole'] !== undefined) {
    const read = readContractRole(body['contractRole']);
    if (!('value' in read)) return invalid('contractRole', read.reason);
    patch.contractRole = read.value;
  }
  if (body['subcontractingLevels'] !== undefined) {
    const read = readSubcontractingLevels(body['subcontractingLevels']);
    if (!('value' in read)) return invalid('subcontractingLevels', read.reason);
    patch.subcontractingLevels = read.value;
  }
  if (body['priorNotice'] !== undefined) {
    const read = readPriorNotice(body['priorNotice']);
    if (!('value' in read)) return invalid('priorNotice', read.reason);
    patch.priorNotice = read.value;
  }
  return ok(patch);
}

export async function listProjects(
  deps: SiteDeps,
  actor: Actor | null,
): Promise<Result<Project[]>> {
  const allowed = authorize(actor, 'sites:manage');
  return allowed.ok ? ok(await deps.store.listProjects()) : allowed;
}

export async function createProject(
  deps: SiteDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Project>> {
  const allowed = authorize(actor, 'sites:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!validDisplayName(body['label'])) return invalid('label', 'length');
  const scope = readProjectScope(body);
  if (!scope.ok) return scope;
  const project: Project = {
    id: deps.random.uuid(),
    label: body['label'].trim(),
    contractValueExclVatCents: scope.value.contractValueExclVatCents ?? null,
    contractRole: scope.value.contractRole ?? null,
    subcontractingLevels: scope.value.subcontractingLevels ?? null,
    priorNotice: scope.value.priorNotice ?? null,
    state: 'active',
    version: 1,
  };
  await deps.store.createProject(allowed.value.userId, project, deps.clock.now());
  return ok(project);
}

export async function updateProject(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Project>> {
  const allowed = authorize(actor, 'sites:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid('version', 'required');
  const scope = readProjectScope(body);
  if (!scope.ok) return scope;
  const patch: { -readonly [K in keyof ProjectPatch]: ProjectPatch[K] } = { ...scope.value };
  if (body['label'] !== undefined) {
    if (!validDisplayName(body['label'])) return invalid('label', 'length');
    patch.label = body['label'].trim();
  }
  if (body['state'] !== undefined) {
    if (!isState(body['state'])) return invalid('state', 'unknown-state');
    patch.state = body['state'];
  }
  if ((await deps.store.getProject(id)) === null) return fail({ kind: 'not-found' });
  const changed = await deps.store.updateProject(
    allowed.value.userId,
    id,
    patch,
    version,
    deps.clock.now(),
  );
  return updated(changed, () => deps.store.getProject(id));
}

// ---- Worksites -----------------------------------------------------------

/** Admins see every site; supervisors see the sites they supervise today. Others see none. */
async function visibleWorksiteIds(
  deps: SiteDeps,
  actor: Actor,
): Promise<readonly string[] | 'all'> {
  if (hasPermission(actor.role, 'sites:manage')) return 'all';
  if (!hasPermission(actor.role, 'sites:read-supervised')) return [];
  return deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
}

export async function listWorksites(
  deps: SiteDeps,
  actor: Actor | null,
): Promise<Result<Worksite[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const visible = await visibleWorksiteIds(deps, actor);
  if (visible !== 'all' && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  if (visible === 'all') return ok(await deps.store.listWorksites());
  return ok(visible.length === 0 ? [] : await deps.store.listWorksites(visible));
}

/** Unknown and out-of-scope sites both answer 404, so identifiers reveal nothing. */
async function visibleWorksite(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<Worksite>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const visible = await visibleWorksiteIds(deps, actor);
  if (visible !== 'all' && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  if (visible !== 'all' && !visible.includes(id)) return fail({ kind: 'not-found' });
  const worksite = await deps.store.getWorksite(id);
  return worksite === null ? fail({ kind: 'not-found' }) : ok(worksite);
}

export function getWorksite(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<Worksite>> {
  return visibleWorksite(deps, actor, id);
}

/** A Belgian region recorded for a site outside Belgium (ADR 0048). */
const outsideWithRegion = (country: string, region: SiteRegion | null): boolean =>
  country !== HOME_COUNTRY && region !== null;

async function readWorksitePatch(
  deps: SiteDeps,
  body: Body,
  creating: boolean,
): Promise<Result<WorksitePatch>> {
  const patch: { -readonly [K in keyof WorksitePatch]: WorksitePatch[K] } = {};
  if (creating || body['label'] !== undefined) {
    if (!validDisplayName(body['label'])) return invalid('label', 'length');
    patch.label = body['label'].trim();
  }
  if (body['address'] !== undefined) {
    if (typeof body['address'] !== 'string' || body['address'].length > 300)
      return invalid('address', 'length');
    patch.address = body['address'].trim();
  }
  if (body['timezone'] !== undefined) {
    if (!isTimeZone(body['timezone'])) return invalid('timezone', 'unknown-zone');
    patch.timezone = body['timezone'];
  }
  if (body['projectId'] !== undefined) {
    const projectId = body['projectId'];
    if (projectId !== null) {
      if (typeof projectId !== 'string') return invalid('projectId', 'type');
      const project = await deps.store.getProject(projectId);
      if (project === null) return invalid('projectId', 'unknown');
      if (project.state !== 'active') return fail({ kind: 'conflict', reason: 'project-archived' });
    }
    patch.projectId = projectId;
  }
  if (body['latitude'] !== undefined || body['longitude'] !== undefined) {
    const latitude = body['latitude'] ?? null;
    const longitude = body['longitude'] ?? null;
    if (!validCoordinates(latitude, longitude)) return invalid('latitude', 'coordinates');
    patch.latitude = latitude as number | null;
    patch.longitude = longitude as number | null;
  }
  if (body['officialAttendanceUrl'] !== undefined) {
    const read = readOfficialAttendanceUrl(body['officialAttendanceUrl']);
    if ('reason' in read) return invalid('officialAttendanceUrl', read.reason);
    patch.officialAttendanceUrl = read.url;
  }
  if (body['region'] !== undefined) {
    const read = readRegion(body['region']);
    if (!('value' in read)) return invalid('region', read.reason);
    patch.region = read.value;
  }
  if (body['country'] !== undefined) {
    const read = readSiteCountry(body['country']);
    if (!('value' in read)) return invalid('country', read.reason);
    patch.country = read.value;
  }
  if (body['state'] !== undefined) {
    if (!isState(body['state'])) return invalid('state', 'unknown-state');
    patch.state = body['state'];
  }
  return ok(patch);
}

export async function createWorksite(
  deps: SiteDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Worksite>> {
  const allowed = authorize(actor, 'sites:manage');
  if (!allowed.ok) return allowed;
  const patch = await readWorksitePatch(deps, asBody(raw), true);
  if (!patch.ok) return patch;
  if (outsideWithRegion(patch.value.country ?? HOME_COUNTRY, patch.value.region ?? null))
    return invalid('region', 'outside-belgium');
  const worksite: Worksite = {
    id: deps.random.uuid(),
    label: patch.value.label ?? '',
    address: patch.value.address ?? '',
    timezone: patch.value.timezone ?? (await deps.companyTimeZone()),
    projectId: patch.value.projectId ?? null,
    latitude: patch.value.latitude ?? null,
    longitude: patch.value.longitude ?? null,
    officialAttendanceUrl: patch.value.officialAttendanceUrl ?? null,
    region: patch.value.region ?? null,
    country: patch.value.country ?? HOME_COUNTRY,
    state: 'active',
    version: 1,
  };
  await deps.store.createWorksite(allowed.value.userId, worksite, deps.clock.now());
  return ok(worksite);
}

export async function updateWorksite(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Worksite>> {
  const allowed = authorize(actor, 'sites:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid('version', 'required');
  const patch = await readWorksitePatch(deps, body, false);
  if (!patch.ok) return patch;
  const current = await deps.store.getWorksite(id);
  if (current === null) return fail({ kind: 'not-found' });
  // A Belgian region only for a site in Belgium (ADR 0048); moving a site abroad clears it.
  const country = patch.value.country ?? current.country;
  const region = patch.value.region === undefined ? current.region : patch.value.region;
  if (patch.value.region !== undefined && outsideWithRegion(country, region))
    return invalid('region', 'outside-belgium');
  const changes: WorksitePatch =
    country !== HOME_COUNTRY && region !== null ? { ...patch.value, region: null } : patch.value;
  const changed = await deps.store.updateWorksite(
    allowed.value.userId,
    id,
    changes,
    version,
    deps.clock.now(),
  );
  return updated(changed, () => deps.store.getWorksite(id));
}

// ---- Assignments ---------------------------------------------------------

export async function listSiteAssignments(
  deps: SiteDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<AssignmentView[]>> {
  const site = await visibleWorksite(deps, actor, worksiteId);
  if (!site.ok) return site;
  return ok(await deps.store.listAssignmentsForWorksite(worksiteId));
}

export async function createAssignment(
  deps: SiteDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<Assignment>> {
  const allowed = authorize(actor, 'sites:manage');
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!isLocalDate(body['startsOn'])) return invalid('startsOn', 'date');
  const endsOn = optionalEnd(body);
  if (endsOn === undefined) return invalid('endsOn', 'date');
  if (!isSiteRole(body['siteRole'])) return invalid('siteRole', 'unknown-role');
  const workerId = body['workerId'];
  if (typeof workerId !== 'string') return invalid('workerId', 'required');

  const [worksite, worker] = await Promise.all([
    deps.store.getWorksite(worksiteId),
    deps.store.getWorker(workerId),
  ]);
  if (worksite === null) return fail({ kind: 'not-found' });
  if (worker === null) return invalid('workerId', 'unknown');
  const project =
    worksite.projectId === null ? null : await deps.store.getProject(worksite.projectId);
  const range = { startsOn: body['startsOn'], endsOn };
  const violation = checkNewAssignment({
    range,
    worker,
    worksite,
    project,
    engagements: await deps.store.listEngagements(workerId),
    existing: await deps.store.listAssignmentsForWorker(workerId),
  });
  if (violation !== null) {
    return violation === 'invalid-range'
      ? invalid('endsOn', violation)
      : fail({ kind: 'conflict', reason: violation });
  }
  const assignment: Assignment = {
    id: deps.random.uuid(),
    workerId,
    worksiteId,
    siteRole: body['siteRole'],
    ...range,
    version: 1,
  };
  await deps.store.createAssignment(allowed.value.userId, assignment, deps.clock.now());
  return ok(assignment);
}

export async function endAssignment(
  deps: SiteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Assignment>> {
  const allowed = authorize(actor, 'sites:manage');
  if (!allowed.ok) return allowed;
  return endRange(
    raw,
    () => deps.store.getAssignment(id),
    (endsOn, version) =>
      deps.store.endAssignment(allowed.value.userId, id, endsOn, version, deps.clock.now()),
  );
}

// ---- The signed-in member's own day --------------------------------------

export interface MyAssignment {
  readonly assignmentId: string;
  readonly siteRole: SiteRole;
  readonly worksite: Pick<
    Worksite,
    'id' | 'label' | 'address' | 'timezone' | 'latitude' | 'longitude' | 'officialAttendanceUrl'
  >;
}

export interface MyDay {
  readonly date: LocalDate;
  readonly worker: { readonly id: string; readonly displayName: string } | null;
  readonly assignments: readonly MyAssignment[];
}

/** The member's own effective assignments today, at sites that are open for work. */
export async function myDay(deps: SiteDeps, actor: Actor | null): Promise<Result<MyDay>> {
  const allowed = authorize(actor, 'assignments:read-own');
  if (!allowed.ok) return allowed;
  const date = await today(deps);
  const worker = await deps.store.findWorkerByUser(allowed.value.userId);
  if (worker === null) return ok({ date, worker: null, assignments: [] });

  const [engagements, assignments] = await Promise.all([
    deps.store.listEngagements(worker.id),
    deps.store.listAssignmentsForWorker(worker.id),
  ]);
  const effective = assignments.filter((assignment) =>
    isEffectiveOn(assignment, date, worker, engagements),
  );
  const sites =
    effective.length === 0
      ? []
      : await deps.store.listWorksites(effective.map((a) => a.worksiteId));
  const projects = new Map(
    (await deps.store.listProjects()).map((project) => [project.id, project]),
  );
  const result: MyAssignment[] = [];
  for (const assignment of effective) {
    const site = sites.find((candidate) => candidate.id === assignment.worksiteId);
    if (
      site === undefined ||
      !isSelectable(site, site.projectId === null ? null : (projects.get(site.projectId) ?? null))
    )
      continue;
    result.push({
      assignmentId: assignment.id,
      siteRole: assignment.siteRole,
      worksite: {
        id: site.id,
        label: site.label,
        address: site.address,
        timezone: site.timezone,
        latitude: site.latitude,
        longitude: site.longitude,
        officialAttendanceUrl: site.officialAttendanceUrl,
      },
    });
  }
  return ok({
    date,
    worker: { id: worker.id, displayName: worker.displayName },
    assignments: result,
  });
}

/**
 * Labels of every site open for work, so a member can start at a site they
 * were not planned on. Labels only: addresses and crews stay access-controlled.
 */
export async function siteLabels(
  deps: SiteDeps,
  actor: Actor | null,
): Promise<
  Result<{ id: string; label: string; latitude: number | null; longitude: number | null }[]>
> {
  const allowed = authorize(actor, 'assignments:read-own');
  if (!allowed.ok) return allowed;
  const [sites, projects] = await Promise.all([
    deps.store.listWorksites(),
    deps.store.listProjects(),
  ]);
  const byId = new Map(projects.map((project) => [project.id, project]));
  return ok(
    sites
      .filter((site) =>
        isSelectable(site, site.projectId === null ? null : (byId.get(site.projectId) ?? null)),
      )
      // Coordinates let the phone rank sites by distance itself; the worker's position never leaves the device.
      .map((site) => ({
        id: site.id,
        label: site.label,
        latitude: site.latitude,
        longitude: site.longitude,
      })),
  );
}
