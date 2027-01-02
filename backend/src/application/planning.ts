import { appliesToSite, entriesOn, type CalendarEntry } from '../domain/calendar';
import { isActiveOn, isLocalDate } from '../domain/dates';
import {
  diffShifts,
  isValidRange,
  rangesOverlap,
  type PlannedShift,
  type ShiftChange,
} from '../domain/planning';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import { splitCalendar } from './calendar';
import type { Actor } from './identity-ports';
import {
  ABSENCE_KINDS,
  type Absence,
  type AbsenceKind,
  type PlanningStore,
} from './planning-ports';

const isAbsenceKind = (value: unknown): value is AbsenceKind =>
  typeof value === 'string' && (ABSENCE_KINDS as readonly string[]).includes(value);
import { fail, ok, type Result } from './result';
import type { Assignment, Worksite } from '../domain/sites';
import { today, type SiteDeps } from './sites';

export interface PlanningDeps extends SiteDeps {
  readonly planning: PlanningStore;
}

/** How far ahead a worker sees the published plan. */
export const SCHEDULE_DAYS = 14;
/** How far ahead a worker sees the company's days off: far enough to see the next closure coming. */
export const DAYS_OFF_AHEAD = 60;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

export interface ShiftView extends PlannedShift {
  readonly workerName: string;
  readonly worksiteLabel: string;
}

export interface RevisionSummary {
  readonly number: number;
  readonly publishedAt: string;
}

export interface Plan {
  readonly shifts: ShiftView[];
  readonly absences: (Absence & { readonly workerName: string })[];
  readonly latestRevision: RevisionSummary | null;
  /** True when the draft from today on differs from the latest published revision. */
  readonly unpublished: boolean;
  /** The company's days off that touch the range (BC12); the page warns about shifts on them. */
  readonly calendar: CalendarEntry[];
  /** Days off of one site or region in the range; only shifts there are on a day off. */
  readonly siteCalendar: CalendarEntry[];
}

function admin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

async function names(
  deps: PlanningDeps,
): Promise<{ worker: Map<string, string>; site: Map<string, string> }> {
  const [workers, sites] = await Promise.all([
    deps.store.listWorkers(),
    deps.store.listWorksites(),
  ]);
  return {
    worker: new Map(workers.map((w) => [w.id, w.displayName])),
    site: new Map(sites.map((s) => [s.id, s.label])),
  };
}

const sameShifts = (a: readonly PlannedShift[], b: readonly PlannedShift[]): boolean =>
  diffShifts(a, b).length === 0;

/** The draft plan for a date range, with the publication state (administrators). */
export async function planFor(
  deps: PlanningDeps,
  actor: Actor | null,
  from: unknown,
  to: unknown,
): Promise<Result<Plan>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if (!isLocalDate(from) || !isLocalDate(to) || to < from || addDays(from, 62) < to)
    return fail({ kind: 'invalid', field: 'from', reason: 'range' });
  const date = await today(deps);
  const [shifts, absences, [latest], upcoming, label, calendar] = await Promise.all([
    deps.planning.shiftsBetween(from, to),
    deps.planning.absencesBetween(from, to),
    deps.planning.latestRevisions(1),
    deps.planning.shiftsBetween(date, '9999-12-31'),
    names(deps),
    deps.planning.calendarWithSites(from, to),
  ]);
  const published = latest?.shifts.filter((shift) => shift.date >= date) ?? [];
  const { entries, siteEntries } = splitCalendar(calendar);
  return ok({
    shifts: shifts.map((shift) => ({
      ...shift,
      workerName: label.worker.get(shift.workerId) ?? '',
      worksiteLabel: label.site.get(shift.worksiteId) ?? '',
    })),
    absences: absences.map((absence) => ({
      ...absence,
      workerName: label.worker.get(absence.workerId) ?? '',
    })),
    latestRevision:
      latest === undefined ? null : { number: latest.number, publishedAt: latest.publishedAt },
    unpublished: !sameShifts(published, upcoming),
    calendar: entries,
    siteCalendar: siteEntries,
  });
}

interface Slot {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

function readSlot(body: Body): Result<Slot> {
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const workerId = body['workerId'];
  if (typeof workerId !== 'string' || !UUID.test(workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  const date = body['date'];
  if (!isLocalDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const startsAt = body['startsAt'];
  const endsAt = body['endsAt'];
  if (
    typeof startsAt !== 'string' ||
    typeof endsAt !== 'string' ||
    !isValidRange({ startsAt, endsAt })
  )
    return fail({ kind: 'invalid', field: 'endsAt', reason: 'range' });
  return ok({ id, workerId, date, startsAt, endsAt });
}

function readText(body: Body, field: string, max: number): Result<string> {
  const value = body[field] ?? '';
  if (typeof value !== 'string' || value.length > max)
    return fail({ kind: 'invalid', field, reason: 'too-long' });
  return ok(value.trim());
}

/**
 * Plans a shift for a worker at a site where they are assigned, outside absences and other shifts.
 * On a company day off (BC12, ADR 0033) the administrator gives a reason, kept with the shift.
 */
export async function addShift(
  deps: PlanningDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ shift: PlannedShift; replayed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(input);
  const slot = readSlot(body);
  if (!slot.ok) return slot;
  const worksiteId = body['worksiteId'];
  if (typeof worksiteId !== 'string' || !UUID.test(worksiteId))
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
  const note = readText(body, 'note', 500);
  if (!note.ok) return note;
  const reason = readText(body, 'dayOffReason', 200);
  if (!reason.ok) return reason;
  const shift: PlannedShift = { ...slot.value, worksiteId, note: note.value, dayOffReason: null };

  const existing = await deps.planning.getShift(shift.id);
  if (existing !== null) {
    return diffShifts([existing], [shift]).length === 0 && existing.workerId === shift.workerId
      ? ok({ shift: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  const worker = await deps.store.getWorker(shift.workerId);
  if (worker === null || !worker.active)
    return fail({ kind: 'conflict', reason: 'worker-inactive' });
  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  const [engagements, assignments, sameDay, absences, calendar] = await Promise.all([
    deps.store.listEngagements(shift.workerId),
    deps.store.listAssignmentsForWorker(shift.workerId),
    deps.planning.shiftsOn(shift.workerId, shift.date),
    deps.planning.absencesOn(shift.workerId, shift.date),
    deps.planning.calendarWithSites(shift.date, shift.date),
  ]);
  if (!engagements.some((e) => isActiveOn(e, shift.date)))
    return fail({ kind: 'conflict', reason: 'no-engagement' });
  if (!assignments.some((a) => a.worksiteId === worksiteId && isActiveOn(a, shift.date)))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'not-assigned-to-site' });
  if (sameDay.some((other) => rangesOverlap(other, shift)))
    return fail({ kind: 'conflict', reason: 'overlapping-shift' });
  if (absences.some((absence) => rangesOverlap(absence, shift)))
    return fail({ kind: 'conflict', reason: 'worker-absent' });
  // A shift may go on a day off; a reason is optional and kept when given (D-935cac80: the
  // calendar advises, it never blocks planning).
  const dayOff = entriesOn(calendar, shift.date).some((entry) => appliesToSite(entry, site));
  const recorded: PlannedShift = {
    ...shift,
    dayOffReason: dayOff && reason.value !== '' ? reason.value : null,
  };

  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.planning.addShift(recorded, allowed.value.userId, now)) === 'duplicate-id')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ shift: recorded, replayed: false });
}

export async function removeShift(
  deps: PlanningDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.planning.deleteShift(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Records a partial-day absence; a planned shift in that time must move first. */
export async function addAbsence(
  deps: PlanningDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ absence: Absence; replayed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(input);
  const slot = readSlot(body);
  if (!slot.ok) return slot;
  const reason = readText(body, 'reason', 200);
  if (!reason.ok) return reason;
  // Optional: the administrator marks the absence as a catch-up rest day (BC22, ADR 0044).
  const mark = body['catchUpRest'];
  if (mark !== undefined && typeof mark !== 'boolean')
    return fail({ kind: 'invalid', field: 'catchUpRest', reason: 'format' });
  // Optional: a day of "no work, economic reasons" (BC42 Part B, ADR 0064).
  const kind = body['kind'] ?? 'other';
  if (!isAbsenceKind(kind)) return fail({ kind: 'invalid', field: 'kind', reason: 'unknown-kind' });
  if (kind === 'economic-unemployment' && mark === true)
    return fail({ kind: 'invalid', field: 'catchUpRest', reason: 'economic-unemployment' });
  const absence: Absence = {
    ...slot.value,
    reason: reason.value,
    requestId: null,
    category: null,
    catchUpRest: mark === true,
    kind,
  };
  const existing = await deps.planning.getAbsence(absence.id);
  if (existing !== null) {
    const same =
      existing.workerId === absence.workerId &&
      existing.date === absence.date &&
      existing.startsAt === absence.startsAt &&
      existing.endsAt === absence.endsAt &&
      existing.catchUpRest === absence.catchUpRest &&
      existing.kind === absence.kind;
    return same
      ? ok({ absence: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if ((await deps.store.getWorker(absence.workerId)) === null)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  const shifts = await deps.planning.shiftsOn(absence.workerId, absence.date);
  if (shifts.some((shift) => rangesOverlap(shift, absence)))
    return fail({ kind: 'conflict', reason: 'overlapping-shift' });
  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.planning.addAbsence(absence, allowed.value.userId, now)) === 'duplicate-id')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ absence, replayed: false });
}

export async function removeAbsence(
  deps: PlanningDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  // An approved request's days go when the request is cancelled, so its history stays true.
  const absence = UUID.test(id) ? await deps.planning.getAbsence(id) : null;
  if (absence !== null && absence.requestId !== null)
    return fail({ kind: 'conflict', reason: 'from-request' });
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.planning.deleteAbsence(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/**
 * Publishes the draft from today on as the next revision. The administrator
 * names the revision they last saw, so two publishers cannot overwrite each other.
 */
export async function publishPlan(
  deps: PlanningDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ revision: RevisionSummary; replayed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(input);
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const basedOn = body['basedOn'];
  if (basedOn !== null && (typeof basedOn !== 'number' || !Number.isInteger(basedOn)))
    return fail({ kind: 'invalid', field: 'basedOn', reason: 'integer' });

  const replay = await deps.planning.revisionByMutation(mutationId);
  if (replay !== null)
    return ok({
      revision: { number: replay.number, publishedAt: replay.publishedAt },
      replayed: true,
    });
  const [latest] = await deps.planning.latestRevisions(1);
  if ((latest?.number ?? null) !== basedOn)
    return fail({ kind: 'conflict', reason: 'stale-revision' });

  const date = await today(deps);
  const revision = {
    number: (latest?.number ?? 0) + 1,
    mutationId,
    publishedBy: allowed.value.userId,
    publishedAt: new Date(deps.clock.now()).toISOString(),
    fromDate: date,
    shifts: await deps.planning.shiftsBetween(date, '9999-12-31'),
  };
  if ((await deps.planning.publish(revision)) === 'taken')
    return fail({ kind: 'conflict', reason: 'stale-revision' });
  return ok({
    revision: { number: revision.number, publishedAt: revision.publishedAt },
    replayed: false,
  });
}

export interface MySchedule {
  readonly revision: RevisionSummary | null;
  readonly shifts: ShiftView[];
  /** The worker's own changes from the previous revision to this one, from today on. */
  readonly changes: (ShiftChange & { readonly worksiteLabel: string })[];
  /** The company's days off from today on (BC12), with no origin: a worker needs the days. */
  readonly daysOff: DayOff[];
  /**
   * Days off of a site or region, for the sites the worker is assigned to or planned on (ADR 0033,
   * 2 January 2027). About the site only: the worker may work elsewhere that day.
   */
  readonly siteDaysOff: SiteDayOff[];
}

export type DayOff = Omit<CalendarEntry, 'origin'>;

export interface SiteDayOff extends Pick<CalendarEntry, 'kind' | 'name' | 'startsOn' | 'endsOn'> {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
}

/** The signed-in worker's published shifts for the coming two weeks and what last changed. */
export async function mySchedule(
  deps: PlanningDeps,
  actor: Actor | null,
): Promise<Result<MySchedule>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const date = await today(deps);
  const [worker, [latest, previous], all] = await Promise.all([
    deps.store.findWorkerByUser(actor.userId),
    deps.planning.latestRevisions(2),
    deps.planning.calendarWithSites(date, addDays(date, DAYS_OFF_AHEAD - 1)),
  ]);
  const { entries, siteEntries } = splitCalendar(all);
  const daysOff = entries.map(({ id, kind, name, startsOn, endsOn }) => ({
    id,
    kind,
    name,
    startsOn,
    endsOn,
  }));
  const offAt = async (shifts: readonly PlannedShift[]): Promise<SiteDayOff[]> =>
    worker === null || siteEntries.length === 0
      ? []
      : siteDaysOff(
          siteEntries,
          await deps.store.listWorksites(),
          await deps.store.listAssignmentsForWorker(worker.id),
          shifts,
        );
  if (worker === null || latest === undefined)
    return ok({
      revision:
        latest === undefined ? null : { number: latest.number, publishedAt: latest.publishedAt },
      shifts: [],
      changes: [],
      daysOff,
      siteDaysOff: await offAt([]),
    });
  const last = addDays(date, SCHEDULE_DAYS - 1);
  const own = (shifts: readonly PlannedShift[]): PlannedShift[] =>
    shifts.filter(
      (shift) => shift.workerId === worker.id && shift.date >= date && shift.date <= last,
    );
  const label = await names(deps);
  const site = (id: string): string => label.site.get(id) ?? '';
  return ok({
    revision: { number: latest.number, publishedAt: latest.publishedAt },
    shifts: own(latest.shifts).map((shift) => ({
      ...shift,
      workerName: worker.displayName,
      worksiteLabel: site(shift.worksiteId),
    })),
    changes:
      previous === undefined
        ? []
        : diffShifts(own(previous.shifts), own(latest.shifts)).map((change) => ({
            ...change,
            worksiteLabel: site(change.shift.worksiteId),
          })),
    daysOff,
    siteDaysOff: await offAt(own(latest.shifts)),
  });
}

/** One line per day off and site that concerns the worker: assigned in its days, or planned on one. */
function siteDaysOff(
  entries: readonly CalendarEntry[],
  sites: readonly Worksite[],
  assignments: readonly Assignment[],
  shifts: readonly PlannedShift[],
): SiteDayOff[] {
  return entries.flatMap((entry) =>
    sites
      .filter(
        (site) =>
          site.state === 'active' &&
          appliesToSite(entry, site) &&
          (assignments.some(
            ({ worksiteId, startsOn, endsOn }) =>
              worksiteId === site.id &&
              startsOn <= entry.endsOn &&
              (endsOn === null || endsOn >= entry.startsOn),
          ) ||
            shifts.some(
              ({ worksiteId, date }) =>
                worksiteId === site.id && date >= entry.startsOn && date <= entry.endsOn,
            )),
      )
      .map((site) => ({
        id: entry.id,
        kind: entry.kind,
        name: entry.name,
        startsOn: entry.startsOn,
        endsOn: entry.endsOn,
        worksiteId: site.id,
        worksiteLabel: site.label,
      })),
  );
}
