/**
 * Economic unemployment in PC 124 on the plan, per worker (BC42 Part B, ADR 0064, accepted by the
 * owner on 16 December 2026, D-8decdb08-01de-49df-bb37-6c2b38d7e1bf).
 *
 * - Days of "no work, economic reasons" are planned absences of the kind `economic-unemployment`.
 *   An administrator sets them for anyone; a supervisor only for a worker with an assignment
 *   covering that day at a site they supervise today. A worker's screens do not change.
 * - The same day off can be planned for a site's crew, or some of it, in one action (amendment of
 *   23 December 2026): each worker gets all their days or none, and who is left out is named.
 * - Notices are what the office states: kind, period, form, workers, the day it says it gave the
 *   notice and the RVA's unique communication number with its date. Administrators record,
 *   correct and remove them, each with an audit event in the same batch; a supervisor reads those
 *   that concern only workers of their sites. Flie never claims a notice was given or received.
 * - The counts, the limits and the RVA checklist are worked out in the browser.
 *
 * Nothing here refuses planning or anything else because of a count or a missing notice.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import {
  readNoticeFields,
  sameNotice,
  type EconomicNotice,
  type NoticeFields,
} from '../domain/economic-unemployment';
import { rangesOverlap, type PlannedShift } from '../domain/planning';
import { hasPermission } from '../domain/roles';
import type { Assignment } from '../domain/sites';
import { addDays } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import type { PlanningDeps } from './planning';
import type { Absence, PlannedDays } from './planning-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';

export interface EconomicNoticeStore {
  /** Notices whose period touches the inclusive range. */
  between(from: LocalDate, to: LocalDate): Promise<EconomicNotice[]>;
  get(id: string): Promise<EconomicNotice | null>;
  /** 'duplicate' when the id exists. Writes the notice, its workers and an audit event together. */
  create(notice: EconomicNotice, actorId: string, at: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(notice: EconomicNotice, expected: number, actorId: string, at: string): Promise<boolean>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface EconomicUnemploymentDeps extends PlanningDeps {
  readonly notices: EconomicNoticeStore;
}

/** The longest range read at once: a service year (1 October to 30 September) and a margin. */
export const MAX_RANGE_DAYS = 500;
/** A whole day without work, as a planned absence holds it. */
export const WHOLE_DAY = { startsAt: '00:00', endsAt: '23:59' } as const;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** What a supervisor may see and change: the assignments at the sites they supervise today. */
interface Scope {
  readonly sites: ReadonlySet<string>;
  readonly assignments: readonly Assignment[];
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** Administrators (scope null) and supervisors (their sites today); workers are refused. */
async function allowed(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
): Promise<Result<{ actor: Actor; scope: Scope | null }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ actor, scope: null });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const sites = await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
  const crews = await Promise.all(sites.map((site) => deps.store.listAssignmentsForWorksite(site)));
  return ok({ actor, scope: { sites: new Set(sites), assignments: crews.flat() } });
}

const covers = (assignment: Assignment, date: LocalDate): boolean =>
  assignment.startsOn <= date && (assignment.endsOn === null || assignment.endsOn >= date);

/** Whether the scope holds the worker on that day; administrators hold everyone. */
function holdsOn(scope: Scope | null, workerId: string, date: LocalDate): boolean {
  return (
    scope === null || scope.assignments.some((a) => a.workerId === workerId && covers(a, date))
  );
}

/** Whether the scope holds the worker at all (a past or present assignment at one of its sites). */
function holds(scope: Scope | null, workerId: string): boolean {
  return scope === null || scope.assignments.some((a) => a.workerId === workerId);
}

/** A supervisor reads a notice only when its site and all its workers are theirs. */
function readable(scope: Scope | null, notice: EconomicNotice): boolean {
  if (scope === null) return true;
  if (notice.worksiteId !== null && !scope.sites.has(notice.worksiteId)) return false;
  return notice.workerIds.every((id) => holds(scope, id));
}

export interface EconomicUnemploymentView {
  readonly from: LocalDate;
  readonly to: LocalDate;
  readonly workers: readonly { readonly id: string; readonly displayName: string }[];
  readonly engagements: readonly {
    readonly workerId: string;
    readonly employerId: string;
    readonly employerName: string;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }[];
  readonly assignments: readonly {
    readonly workerId: string;
    readonly worksiteId: string;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }[];
  readonly worksites: readonly {
    readonly id: string;
    readonly label: string;
    readonly address: string;
  }[];
  readonly days: readonly Pick<
    Absence,
    'id' | 'workerId' | 'date' | 'startsAt' | 'endsAt' | 'reason'
  >[];
  readonly notices: readonly EconomicNotice[];
}

/**
 * The days, notices and the facts the browser needs for the counts and the RVA checklist: the
 * workers, their engagements with the employer's name, their assignments and the sites' addresses.
 * A supervisor gets only the workers of the sites they supervise today, their days on which an
 * assignment there covers the day, and the notices that concern only those workers.
 */
export async function readEconomicUnemployment(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  from: unknown,
  to: unknown,
): Promise<Result<EconomicUnemploymentView>> {
  const access = await allowed(deps, actor);
  if (!access.ok) return access;
  if (!isLocalDate(from) || !isLocalDate(to) || to < from || addDays(from, MAX_RANGE_DAYS) < to)
    return fail({ kind: 'invalid', field: 'from', reason: 'range' });
  const { scope } = access.value;
  const [allWorkers, absences, notices, employers] = await Promise.all([
    deps.store.listWorkers(),
    deps.planning.economicDaysBetween(from, to),
    deps.notices.between(from, to),
    deps.store.listEmployers(),
  ]);
  const workers = allWorkers.filter(
    (worker) => !worker.erased && (worker.active || scope === null) && holds(scope, worker.id),
  );
  const workerIds = new Set(workers.map((worker) => worker.id));
  const days = absences
    .filter(
      (absence) =>
        workerIds.has(absence.workerId) && holdsOn(scope, absence.workerId, absence.date),
    )
    .map(({ id, workerId, date, startsAt, endsAt, reason }) => ({
      id,
      workerId,
      date,
      startsAt,
      endsAt,
      reason,
    }));
  const shown = notices.filter((notice) => readable(scope, notice));
  // Engagements and assignments only of the workers the page names a day or a notice for, or
  // all a supervisor may see: what the counts and the checklist read.
  const concerned = new Set([
    ...days.map((day) => day.workerId),
    ...shown.flatMap((notice) => notice.workerIds),
  ]);
  const records = await deps.store.crewRecords([...concerned]);
  const assignments =
    scope === null
      ? (
          await Promise.all(
            [...concerned].map((workerId) => deps.store.listAssignmentsForWorker(workerId)),
          )
        ).flat()
      : scope.assignments.filter((assignment) => concerned.has(assignment.workerId));
  const siteIds = new Set([
    ...assignments.map((assignment) => assignment.worksiteId),
    ...shown.flatMap((notice) => (notice.worksiteId === null ? [] : [notice.worksiteId])),
  ]);
  const sites = siteIds.size === 0 ? [] : await deps.store.listWorksites([...siteIds]);
  const employerName = new Map(employers.map((employer) => [employer.id, employer.displayName]));
  return ok({
    from,
    to,
    workers: workers.map((worker) => ({ id: worker.id, displayName: worker.displayName })),
    engagements: records.engagements.map((engagement) => ({
      workerId: engagement.workerId,
      employerId: engagement.employerId,
      employerName: employerName.get(engagement.employerId) ?? '',
      startsOn: engagement.startsOn,
      endsOn: engagement.endsOn,
    })),
    assignments: assignments.map((assignment) => ({
      workerId: assignment.workerId,
      worksiteId: assignment.worksiteId,
      startsOn: assignment.startsOn,
      endsOn: assignment.endsOn,
    })),
    worksites: sites.map((site) => ({ id: site.id, label: site.label, address: site.address })),
    days,
    notices: shown,
  });
}

/**
 * Plans one whole day of "no work, economic reasons" for a worker. The browser chooses the id: a
 * repeat with the same fields answers the stored day, the same id with other fields is
 * `409 mutation-reused`. A shift planned that day must move first (`409 overlapping-shift`).
 */
export async function addEconomicDay(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ day: Absence; replayed: boolean }>> {
  const access = await allowed(deps, actor);
  if (!access.ok) return access;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const workerId = body['workerId'];
  if (typeof workerId !== 'string' || !UUID.test(workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  const date = body['date'];
  if (!isLocalDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const reason = body['reason'] ?? '';
  if (typeof reason !== 'string' || reason.length > 200)
    return fail({ kind: 'invalid', field: 'reason', reason: 'too-long' });
  const day: Absence = {
    id,
    workerId,
    date,
    ...WHOLE_DAY,
    reason: reason.trim(),
    requestId: null,
    category: null,
    catchUpRest: false,
    kind: 'economic-unemployment',
  };
  const existing = await deps.planning.getAbsence(id);
  if (existing !== null) {
    if (!holdsOn(access.value.scope, existing.workerId, existing.date))
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    const same =
      existing.kind === day.kind &&
      existing.workerId === day.workerId &&
      existing.date === day.date &&
      existing.startsAt === day.startsAt &&
      existing.endsAt === day.endsAt &&
      existing.reason === day.reason;
    return same
      ? ok({ day: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  // A supervisor's other worker, or another site's, reads as unknown.
  if (!holdsOn(access.value.scope, workerId, date))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  if ((await deps.store.getWorker(workerId)) === null)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  const shifts = await deps.planning.shiftsOn(workerId, date);
  if (shifts.some((shift) => rangesOverlap(shift, day)))
    return fail({ kind: 'conflict', reason: 'overlapping-shift' });
  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.planning.addAbsence(day, access.value.actor.userId, now)) === 'duplicate-id')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ day, replayed: false });
}

/** At most this many workers, days and worker-days in one crew action. */
export const MAX_CREW_WORKERS = 200;
export const MAX_CREW_DATES = 70;
export const MAX_CREW_DAYS = 2000;

/**
 * Why a worker got no day at all:
 * - `not-on-site`: no assignment at the site covers any of the days (also an unknown worker);
 * - `worker-inactive`: the company no longer lists the worker as active;
 * - `overlapping-shift`: a shift is planned on one of the days and must move first;
 * - `worker-absent`: another absence is planned on one of the days, such as approved leave.
 */
export type LeftOutReason =
  'not-on-site' | 'worker-inactive' | 'overlapping-shift' | 'worker-absent';

export interface CrewDays {
  /** Who got days, and how many: only days covered by an assignment at the site. */
  readonly planned: readonly PlannedDays[];
  /** Who already had every one of their days, for example when the request is repeated. */
  readonly alreadyPlanned: readonly string[];
  readonly leftOut: readonly {
    readonly workerId: string;
    readonly reason: LeftOutReason;
    /** The days that stand in the way; empty when no single day does. */
    readonly dates: readonly LocalDate[];
  }[];
}

/** A list of 1 to `max` distinct values that all pass the check, sorted; null otherwise. */
function distinct(value: unknown, max: number, valid: (item: unknown) => boolean): string[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > max || !value.every(valid))
    return null;
  return [...new Set(value as string[])].sort();
}

/**
 * Plans whole days of "no work, economic reasons" for a site's crew, or some of it, in one
 * action. Each worker is checked as for one day, on the days an assignment at the site covers
 * them, and gets all of those days or none: the others are planned and the worker is named with
 * the reason. Unlike the one-worker action, a day on which the worker is already absent for
 * another reason also stands in the way, because nobody looks at each worker here. Everything is
 * written in one batch with one audit event per worker. A repeat writes nothing twice: a worker
 * who already has the days is answered as already planned.
 */
export async function addCrewEconomicDays(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<CrewDays>> {
  const access = await allowed(deps, actor);
  if (!access.ok) return access;
  const { scope } = access.value;
  const body = asBody(raw);
  const isId = (item: unknown): boolean => typeof item === 'string' && UUID.test(item);
  const worksiteId = body['worksiteId'];
  if (typeof worksiteId !== 'string' || !UUID.test(worksiteId))
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
  const workerIds = distinct(body['workerIds'], MAX_CREW_WORKERS, isId);
  if (workerIds === null) return fail({ kind: 'invalid', field: 'workerIds', reason: 'list' });
  const dates = distinct(body['dates'], MAX_CREW_DATES, isLocalDate);
  const [first, last] = [dates?.[0], dates?.at(-1)];
  if (dates === null || first === undefined || last === undefined)
    return fail({ kind: 'invalid', field: 'dates', reason: 'list' });
  if (workerIds.length * dates.length > MAX_CREW_DAYS)
    return fail({ kind: 'invalid', field: 'dates', reason: 'too-many' });
  const reason = body['reason'] ?? '';
  if (typeof reason !== 'string' || reason.length > 200)
    return fail({ kind: 'invalid', field: 'reason', reason: 'too-long' });
  // Another supervisor's site reads as unknown.
  if (
    (scope !== null && !scope.sites.has(worksiteId)) ||
    (await deps.store.getWorksite(worksiteId)) === null
  )
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });

  const [assignments, records, taken] = await Promise.all([
    deps.store.listAssignmentsForWorksite(worksiteId),
    deps.store.crewRecords(workerIds),
    deps.planning.plannedFor(workerIds, first, last),
  ]);
  const workers = new Map(records.workers.map((worker) => [worker.id, worker]));
  const toWrite: Absence[] = [];
  const alreadyPlanned: string[] = [];
  const leftOut: CrewDays['leftOut'][number][] = [];
  for (const workerId of workerIds) {
    const worker = workers.get(workerId);
    const onSite = assignments.filter((assignment) => assignment.workerId === workerId);
    const own = dates.filter((date) => onSite.some((assignment) => covers(assignment, date)));
    if (worker === undefined || worker.erased || own.length === 0) {
      leftOut.push({ workerId, reason: 'not-on-site', dates: [] });
      continue;
    }
    if (!worker.active) {
      leftOut.push({ workerId, reason: 'worker-inactive', dates: [] });
      continue;
    }
    const absences = taken.absences.filter((absence) => absence.workerId === workerId);
    const open = own.filter(
      (date) => !absences.some((a) => a.date === date && a.kind === 'economic-unemployment'),
    );
    if (open.length === 0) {
      alreadyPlanned.push(workerId);
      continue;
    }
    const clash = (planned: readonly (Absence | PlannedShift)[]): LocalDate[] =>
      open.filter((date) =>
        planned.some(
          (p) => p.workerId === workerId && p.date === date && rangesOverlap(p, WHOLE_DAY),
        ),
      );
    const shifts = clash(taken.shifts);
    const away = clash(absences);
    if (shifts.length > 0) leftOut.push({ workerId, reason: 'overlapping-shift', dates: shifts });
    else if (away.length > 0) leftOut.push({ workerId, reason: 'worker-absent', dates: away });
    else
      for (const date of open)
        toWrite.push({
          id: crypto.randomUUID(),
          workerId,
          date,
          ...WHOLE_DAY,
          reason: reason.trim(),
          requestId: null,
          category: null,
          catchUpRest: false,
          kind: 'economic-unemployment',
        });
  }
  const now = new Date(deps.clock.now()).toISOString();
  const planned =
    toWrite.length === 0
      ? []
      : await deps.planning.addEconomicDays(toWrite, worksiteId, access.value.actor.userId, now);
  // A worker whose days another request wrote in the meantime has them all the same.
  const written = new Set(planned.map((worker) => worker.workerId));
  for (const workerId of new Set(toWrite.map((day) => day.workerId)))
    if (!written.has(workerId)) alreadyPlanned.push(workerId);
  return ok({ planned, alreadyPlanned, leftOut });
}

/** Removes a day of economic unemployment; any other absence, or another site's, is not found. */
export async function removeEconomicDay(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const access = await allowed(deps, actor);
  if (!access.ok) return access;
  const day = UUID.test(id) ? await deps.planning.getAbsence(id) : null;
  if (
    day === null ||
    day.kind !== 'economic-unemployment' ||
    !holdsOn(access.value.scope, day.workerId, day.date)
  )
    return fail({ kind: 'not-found' });
  const now = new Date(deps.clock.now()).toISOString();
  return (await deps.planning.deleteAbsence(id, access.value.actor.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Checks that the workers and the site a notice names exist. */
async function knownParties(
  deps: EconomicUnemploymentDeps,
  fields: NoticeFields,
): Promise<Result<null>> {
  if (fields.worksiteId !== null && (await deps.store.getWorksite(fields.worksiteId)) === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  const { workers } = await deps.store.crewRecords(fields.workerIds);
  if (workers.length !== fields.workerIds.length || workers.some((worker) => worker.erased))
    return fail({ kind: 'invalid', field: 'workerIds', reason: 'unknown' });
  return ok(null);
}

/** Records a notice as the office states it. Administrators only. */
export async function createNotice(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ notice: EconomicNotice; replayed: boolean }>> {
  const access = administrator(actor);
  if (!access.ok) return access;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readNoticeFields(body);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const existing = await deps.notices.get(id);
  if (existing !== null)
    return sameNotice(existing, read.value)
      ? ok({ notice: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const known = await knownParties(deps, read.value);
  if (!known.ok) return known;
  const notice: EconomicNotice = { id, ...read.value, version: 1 };
  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.notices.create(notice, access.value.userId, now)) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ notice, replayed: false });
}

/**
 * Corrects a notice against the version read (`409 stale-version`). A repeat of the same
 * correction answers the stored notice.
 */
export async function correctNotice(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<EconomicNotice>> {
  const access = administrator(actor);
  if (!access.ok) return access;
  const current = UUID.test(id) ? await deps.notices.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readNoticeFields(body);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  if (current.version === version + 1 && sameNotice(current, read.value)) return ok(current);
  const known = await knownParties(deps, read.value);
  if (!known.ok) return known;
  const notice: EconomicNotice = { id, ...read.value, version: current.version + 1 };
  const now = new Date(deps.clock.now()).toISOString();
  if (!(await deps.notices.update(notice, version, access.value.userId, now)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(notice);
}

export async function removeNotice(
  deps: EconomicUnemploymentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const access = administrator(actor);
  if (!access.ok) return access;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.notices.remove(id, access.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
