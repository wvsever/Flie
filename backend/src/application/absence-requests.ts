import { isActiveOn } from '../domain/dates';
import {
  countDays,
  decide,
  isCategory,
  isDecisionReason,
  isRequestAction,
  MAX_DAYS_AHEAD,
  MAX_REQUEST_DAYS,
  overlapsAny,
  readDays,
  type RequestAction,
} from '../domain/absence-requests';
import type { PlannedShift } from '../domain/planning';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import type {
  AbsenceRequest,
  AbsenceRequestChange,
  AbsenceRequestFields,
  AbsenceRequestStore,
} from './absence-request-ports';
import type { Actor } from './identity-ports';
import type { DayOff } from './planning';
import type { PlanningStore } from './planning-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface AbsenceRequestDeps extends SiteDeps {
  readonly absenceRequests: AbsenceRequestStore;
  readonly planning: PlanningStore;
}

/**
 * A planned shift the requested time overlaps. `planned` shifts are in the draft plan and block
 * approval until they move; `published` ones were removed from the draft but are still in the
 * plan workers see, until the next publish.
 */
export interface ShiftConflict {
  readonly shiftId: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly worksiteLabel: string;
  readonly kind: 'planned' | 'published';
}

export interface ReviewedRequest extends AbsenceRequest {
  readonly conflicts: readonly ShiftConflict[];
}

export interface RequestOutcome {
  readonly request: AbsenceRequest;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

const isAdmin = (actor: Actor): boolean => hasPermission(actor.role, 'sites:manage');

/** The signed-in member's own worker record, when they have one that is active. */
async function ownWorker(
  deps: AbsenceRequestDeps,
  actor: Actor,
): Promise<{ id: string; active: boolean } | null> {
  return deps.store.findWorkerByUser(actor.userId);
}

const sameDays = (a: AbsenceRequest['days'], b: AbsenceRequest['days']): boolean =>
  a.length === b.length &&
  a.every((day, index) => {
    const other = b[index];
    return (
      other !== undefined &&
      day.date === other.date &&
      day.startsAt === other.startsAt &&
      day.endsAt === other.endsAt
    );
  });

/** A worker asks for time off for themselves. The request's id is its mutation id. */
export async function requestAbsence(
  deps: AbsenceRequestDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<RequestOutcome>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const worker = await ownWorker(deps, actor);
  if (worker === null) return fail({ kind: 'conflict', reason: 'no-worker' });
  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const category = body['category'];
  if (!isCategory(category)) return fail({ kind: 'invalid', field: 'category', reason: 'unknown' });
  const read = readDays(body['days']);
  if (!read.ok) return fail({ kind: 'invalid', field: 'days', reason: read.violation });
  const timeZone = await deps.companyTimeZone();
  const days = countDays(read.days, timeZone);
  if (days === null) return fail({ kind: 'invalid', field: 'days', reason: 'nonexistent-time' });

  const existing = await deps.absenceRequests.get(id);
  if (existing !== null) {
    const same =
      existing.workerId === worker.id &&
      existing.category === category &&
      sameDays(existing.days, days);
    return same
      ? ok({ request: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  const firstDate = days[0]?.date ?? '';
  const lastDate = days.at(-1)?.date ?? '';
  const date = await today(deps);
  if (firstDate < date) return fail({ kind: 'invalid', field: 'days', reason: 'in-the-past' });
  if (firstDate > addDays(date, MAX_DAYS_AHEAD))
    return fail({ kind: 'invalid', field: 'days', reason: 'too-far-ahead' });
  if (!worker.active) return fail({ kind: 'conflict', reason: 'worker-inactive' });
  const [engagements, open] = await Promise.all([
    deps.store.listEngagements(worker.id),
    deps.absenceRequests.openForWorkerBetween(worker.id, firstDate, lastDate),
  ]);
  if (!days.every((day) => engagements.some((e) => isActiveOn(e, day.date))))
    return fail({ kind: 'conflict', reason: 'no-engagement' });
  if (open.some((other) => other.days.some((day) => overlapsAny(days, day))))
    return fail({ kind: 'conflict', reason: 'overlapping-request' });

  const now = new Date(deps.clock.now()).toISOString();
  const request: AbsenceRequestFields = {
    id,
    workerId: worker.id,
    category,
    firstDate,
    lastDate,
    minutes: days.reduce((sum, day) => sum + day.minutes, 0),
    days,
    state: 'pending',
    decisionReason: null,
    constructionCatchUp: false,
    decidedAt: null,
    decidedBy: null,
    version: 1,
    requestedBy: actor.userId,
    createdAt: now,
    updatedAt: now,
  };
  const change: AbsenceRequestChange = {
    id,
    requestId: id,
    action: 'request',
    actorUserId: actor.userId,
    reason: null,
    versionAfter: 1,
    occurredAt: now,
  };
  if ((await deps.absenceRequests.create(request, change)) === 'duplicate-id')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.absenceRequests.get(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ request: stored, replayed: false });
}

/** The company's days off without their origin: a person needs the days, not the source. */
const withoutOrigin = (entries: readonly DayOff[]): DayOff[] =>
  entries.map(({ id, kind, name, startsOn, endsOn }) => ({ id, kind, name, startsOn, endsOn }));

export interface MyAbsenceRequests {
  readonly requests: AbsenceRequest[];
  /**
   * The company's days off from today to the last day a request can reach, so the form can name
   * a public holiday or a collective rest day inside the period asked for (ADR 0024, amendment
   * "days that are not holiday days"). Advice only; the server never refuses a request for it.
   */
  readonly daysOff: DayOff[];
}

/** The signed-in worker's own requests. A member without a worker record has none. */
export async function myAbsenceRequests(
  deps: AbsenceRequestDeps,
  actor: Actor | null,
): Promise<Result<MyAbsenceRequests>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const date = await today(deps);
  const [worker, calendar] = await Promise.all([
    ownWorker(deps, actor),
    deps.planning.calendarBetween(date, addDays(date, MAX_DAYS_AHEAD + MAX_REQUEST_DAYS - 1)),
  ]);
  return ok({
    requests: worker === null ? [] : await deps.absenceRequests.listForWorker(worker.id),
    daysOff: withoutOrigin(calendar),
  });
}

/** Planned and still-published shifts that overlap each request's days. */
async function conflictsFor(
  deps: AbsenceRequestDeps,
  requests: readonly AbsenceRequest[],
): Promise<ReviewedRequest[]> {
  const open = requests.filter((request) => request.state === 'pending');
  if (open.length === 0) return requests.map((request) => ({ ...request, conflicts: [] }));
  const from = open.reduce((min, r) => (r.firstDate < min ? r.firstDate : min), '9999-12-31');
  const to = open.reduce((max, r) => (r.lastDate > max ? r.lastDate : max), '0000-01-01');
  const workers = [...new Set(open.map((request) => request.workerId))];
  const [planned, [latest], sites] = await Promise.all([
    deps.absenceRequests.shiftsOf(workers, from, to),
    deps.planning.latestRevisions(1),
    deps.store.listWorksites(),
  ]);
  const label = new Map(sites.map((site) => [site.id, site.label]));
  const plannedIds = new Set(planned.map((shift) => shift.id));
  const published = (latest?.shifts ?? []).filter((shift) => !plannedIds.has(shift.id));
  const toConflict = (shift: PlannedShift, kind: ShiftConflict['kind']): ShiftConflict => ({
    shiftId: shift.id,
    date: shift.date,
    startsAt: shift.startsAt,
    endsAt: shift.endsAt,
    worksiteLabel: label.get(shift.worksiteId) ?? '',
    kind,
  });
  return requests.map((request) => {
    if (request.state !== 'pending') return { ...request, conflicts: [] };
    const mine = (shift: PlannedShift): boolean =>
      shift.workerId === request.workerId && overlapsAny(request.days, shift);
    return {
      ...request,
      conflicts: [
        ...planned.filter(mine).map((shift) => toConflict(shift, 'planned')),
        ...published.filter(mine).map((shift) => toConflict(shift, 'published')),
      ].sort((a, b) => `${a.date}${a.startsAt}`.localeCompare(`${b.date}${b.startsAt}`)),
    };
  });
}

export interface OpenAbsenceRequests {
  readonly requests: ReviewedRequest[];
  /** The calendar year of today in the company's time zone. */
  readonly holidayYear: number;
  /**
   * Approved holiday requests that touch that year, past ones included, so the list can say when
   * it sees no continuous holiday week (ADR 0024 amendment). Advice only.
   */
  readonly holidays: AbsenceRequest[];
}

/** Pending requests with their conflicts, and approved ones not yet over (administrators). */
export async function openAbsenceRequests(
  deps: AbsenceRequestDeps,
  actor: Actor | null,
): Promise<Result<OpenAbsenceRequests>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor)) return fail({ kind: 'forbidden' });
  const date = await today(deps);
  const year = date.slice(0, 4);
  const [requests, holidays] = await Promise.all([
    deps.absenceRequests.listOpen(date),
    deps.absenceRequests.approvedHolidaysBetween(`${year}-01-01`, `${year}-12-31`),
  ]);
  return ok({
    requests: await conflictsFor(deps, requests),
    holidayYear: Number(year),
    holidays,
  });
}

/** The request if the actor may see it: its worker or an administrator; otherwise not-found. */
async function visibleRequest(
  deps: AbsenceRequestDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ request: AbsenceRequest; actor: Actor; owner: boolean; admin: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const request = UUID.test(id) ? await deps.absenceRequests.get(id) : null;
  if (request === null) return fail({ kind: 'not-found' });
  const worker = await ownWorker(deps, actor);
  const owner = worker !== null && worker.id === request.workerId;
  const admin = isAdmin(actor);
  if (!owner && !admin) return fail({ kind: 'not-found' });
  return ok({ request, actor, owner, admin });
}

export async function getAbsenceRequest(
  deps: AbsenceRequestDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<ReviewedRequest>> {
  const found = await visibleRequest(deps, actor, id);
  if (!found.ok) return found;
  const [reviewed] = await conflictsFor(deps, [found.value.request]);
  return reviewed === undefined ? fail({ kind: 'not-found' }) : ok(reviewed);
}

/** Approve, refuse or cancel a request, from the version the person saw. */
export async function actOnAbsenceRequest(
  deps: AbsenceRequestDeps,
  actor: Actor | null,
  id: string,
  input: unknown,
): Promise<Result<RequestOutcome>> {
  const found = await visibleRequest(deps, actor, id);
  if (!found.ok) return found;
  const { request, owner, admin } = found.value;
  const by = found.value.actor;
  const body = asBody(input);
  const action = body['action'];
  if (!isRequestAction(action))
    return fail({ kind: 'invalid', field: 'action', reason: 'unknown' });
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });

  const previous = await deps.absenceRequests.getChange(mutationId);
  if (previous !== null) {
    const same =
      previous.requestId === request.id &&
      previous.action === action &&
      previous.actorUserId === by.userId;
    return same
      ? ok({ request, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  const reason = readReason(body['reason'], action, owner);
  if (!reason.ok) return reason;
  const removeShifts = readShiftIds(body['removeShifts'], action);
  if (!removeShifts.ok) return removeShifts;
  const catchUp = readConstructionCatchUp(body['constructionCatchUp'], action, request);
  if (!catchUp.ok) return catchUp;
  const decision = decide(action, {
    state: request.state,
    owner,
    admin,
    firstDate: request.firstDate,
    lastDate: request.lastDate,
    today: await today(deps),
  });
  if (!decision.ok)
    return decision.violation === 'forbidden'
      ? fail({ kind: 'forbidden' })
      : fail({ kind: 'conflict', reason: decision.violation });
  if (version !== request.version) return fail({ kind: 'conflict', reason: 'stale-version' });

  let add: { id: string; date: string; startsAt: string; endsAt: string }[] = [];
  let removed: string[] = [];
  if (action === 'approve') {
    // One timeline: a draft shift in the requested time never stays beside the absence. The
    // administrator either moves it first or names it to be removed in this same transition
    // (ADR 0024, amendment of 4 December 2026); only the worker's own overlapping draft shifts
    // are ever removed, whatever else the request names.
    const shifts = await deps.absenceRequests.shiftsOf(
      [request.workerId],
      request.firstDate,
      request.lastDate,
    );
    const blocking = shifts.filter((shift) => overlapsAny(request.days, shift));
    if (blocking.some((shift) => !removeShifts.value.includes(shift.id)))
      return fail({
        kind: 'conflict',
        reason: 'overlapping-shift',
        details: blocking.map((shift) => shift.id),
      });
    removed = blocking.map((shift) => shift.id);
    add = request.days.map((day) => ({
      id: deps.random.uuid(),
      date: day.date,
      startsAt: day.startsAt,
      endsAt: day.endsAt,
    }));
  }

  const now = new Date(deps.clock.now()).toISOString();
  // The worker's own cancellation keeps the administrator's earlier decision on record.
  const decided = action !== 'cancel' || !owner;
  const result = await deps.absenceRequests.transition(
    {
      id: request.id,
      state: decision.state,
      decisionReason: reason.value,
      // Set by an approval; a refusal or cancellation keeps what is on record.
      constructionCatchUp: action === 'approve' ? catchUp.value : request.constructionCatchUp,
      decidedBy: decided ? by.userId : null,
      decidedAt: decided ? now : null,
      version: request.version + 1,
      updatedAt: now,
    },
    request.version,
    {
      id: mutationId,
      requestId: request.id,
      action,
      actorUserId: by.userId,
      reason: reason.value,
      versionAfter: request.version + 1,
      occurredAt: now,
    },
    {
      add,
      removeAbsences: action === 'cancel' && request.state === 'approved',
      removeShifts: removed,
    },
  );
  if (result === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.absenceRequests.get(request.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ request: stored, replayed: false });
}

/**
 * Whether an approval marks a compensatory-rest request as construction catch-up rest (ADR 0024
 * amendment of 5 December 2026). Only an approval of that category may carry it; the browser
 * offers it for a worker marked as a PC 124 manual worker, and the server keeps the record valid.
 */
function readConstructionCatchUp(
  value: unknown,
  action: RequestAction,
  request: AbsenceRequest,
): Result<boolean> {
  if (value === undefined || value === null || value === false) return ok(false);
  if (value !== true)
    return fail({ kind: 'invalid', field: 'constructionCatchUp', reason: 'boolean' });
  return action === 'approve' && request.category === 'compensatory-rest'
    ? ok(true)
    : fail({ kind: 'invalid', field: 'constructionCatchUp', reason: 'not-allowed' });
}

/** The draft shifts an approval may remove: unique ids, only when approving, at most 200. */
function readShiftIds(value: unknown, action: RequestAction): Result<readonly string[]> {
  if (value === undefined || value === null) return ok([]);
  if (!Array.isArray(value) || value.length > 200)
    return fail({ kind: 'invalid', field: 'removeShifts', reason: 'list' });
  if (value.length > 0 && action !== 'approve')
    return fail({ kind: 'invalid', field: 'removeShifts', reason: 'not-allowed' });
  const ids: string[] = [];
  for (const id of value as unknown[]) {
    if (typeof id !== 'string' || !UUID.test(id))
      return fail({ kind: 'invalid', field: 'removeShifts', reason: 'uuid' });
    if (!ids.includes(id)) ids.push(id);
  }
  return ok(ids);
}

/**
 * A reason from the fixed list. An administrator cancelling someone else's request must give
 * one; a refusal may; approving, and the worker's own cancellation, carry none.
 */
function readReason(
  value: unknown,
  action: RequestAction,
  owner: boolean,
): Result<AbsenceRequestChange['reason']> {
  const none = value === undefined || value === null || value === '';
  if (action === 'approve' || (action === 'cancel' && owner))
    return none ? ok(null) : fail({ kind: 'invalid', field: 'reason', reason: 'not-allowed' });
  if (none)
    return action === 'cancel'
      ? fail({ kind: 'invalid', field: 'reason', reason: 'required' })
      : ok(null);
  return isDecisionReason(value)
    ? ok(value)
    : fail({ kind: 'invalid', field: 'reason', reason: 'unknown' });
}
