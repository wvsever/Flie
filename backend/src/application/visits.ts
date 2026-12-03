/**
 * Visits on a project's sites and customers' "I can't be there" (BC18, ADR 0028).
 *
 * Staff: administrators manage visits; a supervisor reads the visits at the sites of the
 * project they supervise today. Everyone else is refused. Visits are versioned and changed with
 * a client mutation id, as work orders are (ADR 0009).
 *
 * Customers: handlers that resolved a CustomerActor from a customer session call
 * listCustomerVisits and flagVisit. A project the customer may not see today answers not-found,
 * and the answer never carries worker names, times, costs or the street address.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  compareVisits,
  customerVisits,
  flagRefusal,
  isCreateState,
  isVisitAction,
  isVisitDate,
  isVisitWindow,
  nextVisitState,
  readFlagNote,
  readPrepareNote,
  type VisitActionType,
  type VisitState,
  type VisitWindow,
} from '../domain/visits';
import type { CustomerAccessPort, CustomerActor } from './customer-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';
import type { Visit, VisitFields, VisitFlag, VisitSlot, VisitStore } from './visits-ports';

export interface VisitDeps extends SiteDeps {
  readonly visits: VisitStore;
}

/** What customer handlers need: the visit store, the access check and the company's zone. */
export interface CustomerVisitDeps {
  readonly visits: VisitStore;
  readonly customerAccess: CustomerAccessPort;
  /** The company's IANA time zone; customer access dates are local dates there. */
  readonly companyTimeZone: () => Promise<string>;
}

export interface StaffVisitFlag {
  readonly id: string;
  readonly customerName: string;
  readonly note: string;
  readonly createdAt: string;
  readonly resolvedAt: string | null;
}

export interface StaffVisit {
  readonly id: string;
  readonly projectId: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly window: VisitWindow;
  readonly state: VisitState;
  readonly prepareNote: string | null;
  readonly movedFrom: VisitSlot | null;
  readonly version: number;
  readonly flags: readonly StaffVisitFlag[];
}

export interface CustomerVisit {
  readonly id: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly window: VisitWindow;
  readonly state: 'confirmed' | 'done' | 'cancelled';
  readonly prepareNote: string | null;
  readonly movedFrom: VisitSlot | null;
  readonly myFlag: { readonly note: string; readonly createdAt: string } | null;
}

export interface CustomerFlag {
  readonly id: string;
  readonly note: string;
  readonly createdAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

const flagJson = (flag: VisitFlag): StaffVisitFlag => ({
  id: flag.id,
  customerName: flag.customerName,
  note: flag.note,
  createdAt: flag.createdAt,
  resolvedAt: flag.resolvedAt,
});

function staffJson(visit: Visit, flags: readonly VisitFlag[]): StaffVisit {
  return {
    id: visit.id,
    projectId: visit.projectId,
    worksiteId: visit.worksiteId,
    siteLabel: visit.siteLabel,
    date: visit.date,
    window: visit.window,
    state: visit.state,
    prepareNote: visit.prepareNote,
    movedFrom: visit.movedFrom,
    version: visit.version,
    flags: flags.filter((flag) => flag.visitId === visit.id).map(flagJson),
  };
}

async function withFlags(deps: VisitDeps, visit: Visit): Promise<StaffVisit> {
  return staffJson(visit, await deps.visits.listFlags([visit.id]));
}

// ---- Staff authorisation -------------------------------------------------

/**
 * How the actor relates to visits: an administrator manages all of them; a supervisor reads
 * those at the sites they supervise today. Derived from the session's role and assignments only.
 */
interface StaffScope {
  readonly actor: Actor;
  readonly admin: boolean;
  /** Sites the supervisor supervises today; empty for an administrator. */
  readonly supervised: readonly string[];
}

async function staffScope(deps: VisitDeps, actor: Actor | null): Promise<Result<StaffScope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ actor, admin: true, supervised: [] });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const supervised = await deps.store.worksiteIdsForUser(
    actor.userId,
    await today(deps),
    'supervisor',
  );
  return ok({ actor, admin: false, supervised });
}

const sees = (scope: StaffScope, visit: Pick<Visit, 'worksiteId'>): boolean =>
  scope.admin || scope.supervised.includes(visit.worksiteId);

/** The visit if the actor may see it; otherwise not-found, so other ids reveal nothing. */
async function visibleVisit(
  deps: VisitDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ visit: Visit; scope: StaffScope }>> {
  const scope = await staffScope(deps, actor);
  if (!scope.ok) return scope;
  const visit = UUID.test(id) ? await deps.visits.get(id) : null;
  if (visit === null || !sees(scope.value, visit)) return fail({ kind: 'not-found' });
  return ok({ visit, scope: scope.value });
}

// ---- Staff use cases -----------------------------------------------------

/** A project's visits: all of them for an administrator, the supervised sites' for a supervisor. */
export async function listProjectVisits(
  deps: VisitDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<StaffVisit[]>> {
  const scope = await staffScope(deps, actor);
  if (!scope.ok) return scope;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  if (!scope.value.admin) {
    const sites = await deps.store.listWorksites(scope.value.supervised);
    if (!sites.some((site) => site.projectId === projectId)) return fail({ kind: 'not-found' });
  }
  const visits = (await deps.visits.listForProject(projectId)).filter((visit) =>
    sees(scope.value, visit),
  );
  const flags = await deps.visits.listFlags(visits.map((visit) => visit.id));
  return ok(visits.sort(compareVisits).map((visit) => staffJson(visit, flags)));
}

export async function createVisit(
  deps: VisitDeps,
  actor: Actor | null,
  projectId: string,
  input: unknown,
): Promise<Result<StaffVisit>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });

  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const worksiteId = body['worksiteId'];
  const site =
    typeof worksiteId === 'string' && UUID.test(worksiteId)
      ? await deps.store.getWorksite(worksiteId)
      : null;
  if (site === null || site.projectId !== projectId)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'not-in-project' });
  const date = body['date'];
  if (!isVisitDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const window = body['window'];
  if (!isVisitWindow(window)) return fail({ kind: 'invalid', field: 'window', reason: 'unknown' });
  const note = readPrepareNote(body['prepareNote']);
  if (!note.ok) return fail({ kind: 'invalid', field: 'prepareNote', reason: note.reason });
  const state = body['state'];
  if (!isCreateState(state)) return fail({ kind: 'invalid', field: 'state', reason: 'unknown' });

  const existing = await deps.visits.get(id);
  if (existing !== null) {
    const created = await deps.visits.getChange(id);
    const same =
      created !== null &&
      created.action === 'create' &&
      created.actorUserId === actor.userId &&
      existing.projectId === projectId &&
      existing.worksiteId === site.id &&
      created.after.date === date &&
      created.after.window === window &&
      created.stateAfter === state &&
      created.noteAfter === note.note;
    return same
      ? ok(await withFlags(deps, existing))
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (project.state === 'archived') return fail({ kind: 'conflict', reason: 'project-archived' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });

  const now = new Date(deps.clock.now()).toISOString();
  const result = await deps.visits.create(
    {
      id,
      projectId,
      worksiteId: site.id,
      date,
      window,
      state,
      prepareNote: note.note,
      movedFrom: null,
      version: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id,
      visitId: id,
      action: 'create',
      actorUserId: actor.userId,
      versionAfter: 1,
      stateBefore: null,
      stateAfter: state,
      before: null,
      after: { date, window },
      noteAfter: note.note,
      occurredAt: now,
    },
  );
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.visits.get(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(await withFlags(deps, stored));
}

type Change = Pick<VisitFields, 'state' | 'date' | 'window' | 'prepareNote' | 'movedFrom'>;

/** The fields after the action, or a failure for invalid input. */
function applyAction(visit: Visit, type: VisitActionType, action: Body): Result<Change> {
  const current: Change = {
    state: visit.state,
    date: visit.date,
    window: visit.window,
    prepareNote: visit.prepareNote,
    movedFrom: visit.movedFrom,
  };
  const next = nextVisitState(visit.state, type);
  if (next === null) return fail({ kind: 'conflict', reason: 'invalid-transition' });
  switch (type) {
    case 'confirm':
    case 'done':
    case 'cancel':
      return ok({ ...current, state: next });
    case 'move': {
      const date = action['date'];
      if (!isVisitDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
      const window = action['window'];
      if (!isVisitWindow(window))
        return fail({ kind: 'invalid', field: 'window', reason: 'unknown' });
      if (date === visit.date && window === visit.window)
        return fail({ kind: 'invalid', field: 'date', reason: 'unchanged' });
      return ok({
        ...current,
        date,
        window,
        movedFrom: { date: visit.date, window: visit.window },
      });
    }
    case 'editNote': {
      const note = readPrepareNote(action['prepareNote']);
      if (!note.ok) return fail({ kind: 'invalid', field: 'prepareNote', reason: note.reason });
      return ok({ ...current, prepareNote: note.note });
    }
  }
}

/** Confirm, move, edit the note of, mark done or cancel a visit, from the version seen. */
export async function actOnVisit(
  deps: VisitDeps,
  actor: Actor | null,
  id: string,
  input: unknown,
): Promise<Result<StaffVisit>> {
  const found = await visibleVisit(deps, actor, id);
  if (!found.ok) return found;
  const { visit, scope } = found.value;
  if (!scope.admin) return fail({ kind: 'forbidden' });

  const body = asBody(input);
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const expectedVersion = body['expectedVersion'];
  if (
    typeof expectedVersion !== 'number' ||
    !Number.isInteger(expectedVersion) ||
    expectedVersion < 1
  )
    return fail({ kind: 'invalid', field: 'expectedVersion', reason: 'integer' });
  const action = asBody(body['action']);
  const type = action['type'];
  if (!isVisitAction(type)) return fail({ kind: 'invalid', field: 'action', reason: 'unknown' });

  const previous = await deps.visits.getChange(mutationId);
  if (previous !== null) {
    const same =
      previous.visitId === visit.id &&
      previous.action === type &&
      previous.actorUserId === scope.actor.userId;
    return same
      ? ok(await withFlags(deps, visit))
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (expectedVersion !== visit.version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const change = applyAction(visit, type, action);
  if (!change.ok) return change;

  const now = new Date(deps.clock.now()).toISOString();
  const version = visit.version + 1;
  const result = await deps.visits.update(
    {
      id: visit.id,
      projectId: visit.projectId,
      worksiteId: visit.worksiteId,
      ...change.value,
      version,
      createdAt: visit.createdAt,
      updatedAt: now,
    },
    expectedVersion,
    {
      id: mutationId,
      visitId: visit.id,
      action: type,
      actorUserId: scope.actor.userId,
      versionAfter: version,
      stateBefore: visit.state,
      stateAfter: change.value.state,
      before: { date: visit.date, window: visit.window },
      after: { date: change.value.date, window: change.value.window },
      noteAfter: change.value.prepareNote,
      occurredAt: now,
    },
  );
  if (result === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.visits.get(visit.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(await withFlags(deps, stored));
}

/** An administrator marks a customer's flag as dealt with. The visit itself does not change. */
export async function resolveVisitFlag(
  deps: VisitDeps,
  actor: Actor | null,
  flagId: string,
  input: unknown,
): Promise<Result<StaffVisitFlag>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const flag = UUID.test(flagId) ? await deps.visits.getFlag(flagId) : null;
  if (flag === null) return fail({ kind: 'not-found' });
  const mutationId = asBody(input)['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });

  const replayed = (current: VisitFlag): Result<StaffVisitFlag> | null => {
    if (current.resolveMutationId === mutationId)
      return current.resolvedBy === actor.userId
        ? ok(flagJson(current))
        : fail({ kind: 'conflict', reason: 'mutation-reused' });
    return current.resolvedAt === null
      ? null
      : fail({ kind: 'conflict', reason: 'already-resolved' });
  };
  const used = await deps.visits.findFlagByResolveMutation(mutationId);
  if (used !== null && used.id !== flag.id)
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const before = replayed(flag);
  if (before !== null) return before;

  const now = new Date(deps.clock.now()).toISOString();
  const result = await deps.visits.resolveFlag(flag.id, actor.userId, mutationId, now);
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.visits.getFlag(flag.id);
  if (stored === null) return fail({ kind: 'not-found' });
  if (result === 'resolved') return ok(flagJson(stored));
  // Someone resolved it at the same moment; the same request is still answered as a replay.
  return replayed(stored) ?? fail({ kind: 'conflict', reason: 'already-resolved' });
}

// ---- Customer use cases --------------------------------------------------

/** The company's local date at an instant. */
async function companyToday(deps: CustomerVisitDeps, now: string): Promise<LocalDate> {
  return localDateIn(new Date(now), await deps.companyTimeZone());
}

function customerJson(
  visit: Visit,
  flags: readonly VisitFlag[],
  customerId: string,
): CustomerVisit {
  const mine = flags.find(
    (flag) =>
      flag.visitId === visit.id && flag.customerId === customerId && flag.resolvedAt === null,
  );
  return {
    id: visit.id,
    siteLabel: visit.siteLabel,
    date: visit.date,
    window: visit.window,
    // customerVisits() keeps only these three states.
    state: visit.state as CustomerVisit['state'],
    prepareNote: visit.prepareNote,
    movedFrom: visit.movedFrom,
    myFlag: mine === undefined ? null : { note: mine.note, createdAt: mine.createdAt },
  };
}

/**
 * The visits a customer sees on one of their projects on `today` (the company's local date):
 * confirmed, done and cancelled, from 30 days ago, by date and window. Not-found for a project
 * the customer may not see today, so other projects' ids reveal nothing.
 */
export async function listCustomerVisits(
  deps: CustomerVisitDeps,
  customer: CustomerActor,
  projectId: string,
  today: LocalDate,
): Promise<Result<CustomerVisit[]>> {
  if (!UUID.test(projectId)) return fail({ kind: 'not-found' });
  if (!(await deps.customerAccess.canSeeProject(customer.customerId, projectId, today)))
    return fail({ kind: 'not-found' });
  const visits = customerVisits(await deps.visits.listForProject(projectId), today);
  const flags = await deps.visits.listFlags(visits.map((visit) => visit.id));
  return ok(visits.map((visit) => customerJson(visit, flags, customer.customerId)));
}

/**
 * "I can't be there" on a confirmed visit that is today or later, with a short note. The visit
 * does not change; the office decides. `now` is an ISO instant. A repeated id with the same note
 * returns the same flag; one open flag per customer per visit, a second is a conflict.
 */
export async function flagVisit(
  deps: CustomerVisitDeps,
  customer: CustomerActor,
  visitId: string,
  input: unknown,
  now: string,
): Promise<Result<CustomerFlag>> {
  const visit = UUID.test(visitId) ? await deps.visits.get(visitId) : null;
  if (visit === null || visit.state === 'planned') return fail({ kind: 'not-found' });
  const accessDate = await companyToday(deps, now);
  if (!(await deps.customerAccess.canSeeProject(customer.customerId, visit.projectId, accessDate)))
    return fail({ kind: 'not-found' });

  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const note = readFlagNote(body['note']);
  if (!note.ok) return fail({ kind: 'invalid', field: 'note', reason: note.reason });

  const toJson = (flag: VisitFlag): CustomerFlag => ({
    id: flag.id,
    note: flag.note,
    createdAt: flag.createdAt,
  });
  const replay = (flag: VisitFlag): Result<CustomerFlag> =>
    flag.visitId === visit.id && flag.customerId === customer.customerId && flag.note === note.note
      ? ok(toJson(flag))
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const existing = await deps.visits.getFlag(id);
  if (existing !== null) return replay(existing);

  // The visit date is a local date at its site.
  const siteToday = localDateIn(new Date(now), visit.siteTimeZone);
  const open = (await deps.visits.listFlags([visit.id])).some(
    (flag) => flag.customerId === customer.customerId && flag.resolvedAt === null,
  );
  const refusal = flagRefusal(visit, siteToday, open);
  if (refusal !== null) return fail({ kind: 'conflict', reason: refusal });

  const createdAt = new Date(now).toISOString();
  const result = await deps.visits.createFlag({
    id,
    visitId: visit.id,
    customerId: customer.customerId,
    note: note.note,
    createdAt,
  });
  if (result === 'flag-open') return fail({ kind: 'conflict', reason: 'flag-open' });
  const stored = await deps.visits.getFlag(id);
  if (stored === null) return fail({ kind: 'not-found' });
  return result === 'duplicate-id' ? replay(stored) : ok(toJson(stored));
}
