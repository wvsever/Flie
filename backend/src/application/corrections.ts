import { localDateIn, startOfLocalDay } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  effectiveEvents,
  isEventType,
  isConsistentAfter,
  sessions,
  type Adjustment,
  type EventType,
} from '../domain/time';
import { addDays, weekStart } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { effectiveTimeline } from './time';
import type { TimesheetDeps } from './timesheets';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ISO_INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** Sites a supervisor supervised on a date; null means "all sites" (administrator). */
async function reviewerSites(
  deps: TimesheetDeps,
  actor: Actor,
  date: string,
): Promise<ReadonlySet<string> | null> {
  if (hasPermission(actor.role, 'sites:manage')) return null;
  return new Set(await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor'));
}

/**
 * Adds a missing event or voids a mistaken one for another worker, with a
 * reason. Raw events are never changed; the effective timeline must stay
 * consistent, the week must not be approved, and nobody corrects their own time.
 */
export async function correctTime(
  deps: TimesheetDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Adjustment>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (
    !hasPermission(actor.role, 'sites:manage') &&
    !hasPermission(actor.role, 'sites:read-supervised')
  ) {
    return fail({ kind: 'forbidden' });
  }
  const body = asBody(raw);
  const id = body['id'];
  const workerId = body['workerId'];
  const kind = body['kind'];
  const reason = typeof body['reason'] === 'string' ? body['reason'].trim() : '';
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  if (typeof workerId !== 'string')
    return fail({ kind: 'invalid', field: 'workerId', reason: 'required' });
  if (kind !== 'add' && kind !== 'void')
    return fail({ kind: 'invalid', field: 'kind', reason: 'add-or-void' });
  if (reason.length < 3 || reason.length > 500)
    return fail({ kind: 'invalid', field: 'reason', reason: 'length' });

  const existing = await deps.time.getAdjustment(id);
  if (existing !== null) {
    return existing.workerId === workerId &&
      existing.kind === kind &&
      existing.actorUserId === actor.userId
      ? ok(existing)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  const worker = await deps.store.getWorker(workerId);
  if (worker === null) return fail({ kind: 'not-found' });
  if (worker.userId === actor.userId) return fail({ kind: 'conflict', reason: 'self-correction' });

  let eventType: EventType | null = null;
  let occurredAt: string;
  let worksiteId: string | null = null;
  let targetEventId: string | null = null;
  if (kind === 'add') {
    const type = body['type'];
    const at = body['occurredAt'];
    if (!isEventType(type)) return fail({ kind: 'invalid', field: 'type', reason: 'unknown-type' });
    if (typeof at !== 'string' || !ISO_INSTANT.test(at) || Number.isNaN(Date.parse(at))) {
      return fail({ kind: 'invalid', field: 'occurredAt', reason: 'instant' });
    }
    if (Date.parse(at) > Date.parse(deps.clock.now()))
      return fail({ kind: 'invalid', field: 'occurredAt', reason: 'future' });
    eventType = type;
    occurredAt = new Date(Date.parse(at)).toISOString();
    const site = body['worksiteId'] ?? null;
    if (type === 'start') {
      if (typeof site !== 'string' || !UUID.test(site))
        return fail({ kind: 'invalid', field: 'worksiteId', reason: 'required-for-start' });
      worksiteId = site;
    }
  } else {
    const target = body['targetEventId'];
    if (typeof target !== 'string' || !UUID.test(target))
      return fail({ kind: 'invalid', field: 'targetEventId', reason: 'uuid' });
    const event = await deps.time.getEvent(target);
    // Another worker's event, or an unknown one, looks the same.
    if (event === null || event.workerId !== workerId) return fail({ kind: 'not-found' });
    targetEventId = target;
    occurredAt = event.occurredAt;
  }

  const timeZone = await deps.companyTimeZone();
  const date = localDateIn(new Date(occurredAt), timeZone);
  const monday = weekStart(date);
  const record = await deps.timesheets.get(workerId, monday);
  if (record?.state === 'approved') return fail({ kind: 'conflict', reason: 'week-approved' });

  // The effective timeline around the change, with the change applied, must stay consistent.
  // Look back as far as live recording does, so the check knows how earlier shifts ended.
  const windowFrom = new Date(Date.parse(occurredAt) - 40 * 86_400_000).toISOString();
  const windowTo = new Date(Date.parse(occurredAt) + 3 * 86_400_000).toISOString();
  const before = await effectiveTimeline(deps, workerId, windowFrom, windowTo);
  const adjustment: Adjustment = {
    id,
    workerId,
    kind,
    eventType,
    occurredAt,
    worksiteId,
    targetEventId,
    reason,
    actorUserId: actor.userId,
    createdAt: deps.clock.now(),
  };
  const raw_ = await deps.time.eventsBetween(workerId, windowFrom, windowTo);
  const adjustments = [
    ...(await deps.time.adjustmentsBetween(workerId, windowFrom, windowTo)),
    adjustment,
  ];
  const after = effectiveEvents(raw_, adjustments);
  // A supervisor may only correct time at sites they supervised that day.
  const sites = await reviewerSites(deps, actor, date);
  if (sites !== null) {
    const affected = sessions(after, deps.clock.now()).find(
      (session) =>
        session.startedAt <= occurredAt &&
        (session.endedAt === null || session.endedAt >= occurredAt),
    );
    const siteOfChange = worksiteId ?? affected?.worksiteId ?? null;
    const voidedStart =
      kind === 'void'
        ? (before.events.find((event) => event.id === targetEventId)?.worksiteId ?? null)
        : null;
    const site = siteOfChange ?? voidedStart;
    if (site === null || !sites.has(site)) return fail({ kind: 'not-found' });
  } else if (worksiteId !== null) {
    const site = await deps.store.getWorksite(worksiteId);
    if (site === null) return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  }

  // Checked after scope, so an out-of-scope request learns nothing about the timeline.
  // Before the first start already in the window the worker may be mid-shift; from there on they were off.
  const knownOff = before.events.find((event) => event.type === 'start')?.occurredAt ?? null;
  if (!isConsistentAfter(after, knownOff))
    return fail({ kind: 'conflict', reason: 'inconsistent-timeline' });

  const added = await deps.time.addAdjustment(adjustment);
  if (added === 'added') return ok(adjustment);
  if (added === 'already-voided') return fail({ kind: 'conflict', reason: 'already-voided' });
  const winner = await deps.time.getAdjustment(id);
  return winner !== null && winner.workerId === workerId && winner.kind === kind
    ? ok(winner)
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

export interface DayEntry {
  readonly id: string;
  readonly type: EventType;
  readonly occurredAt: string;
  readonly worksiteId: string | null;
  /** 'recorded' by the worker or 'added' by a reviewer. */
  readonly origin: 'recorded' | 'added';
}

/** The effective events of one worker's week, for a reviewer deciding what to correct. */
export async function weekEntries(
  deps: TimesheetDeps,
  actor: Actor | null,
  workerId: unknown,
  week: unknown,
): Promise<Result<{ entries: DayEntry[]; voided: DayEntry[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (typeof workerId !== 'string' || typeof week !== 'string' || weekStart(week) !== week) {
    return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  }
  if (
    !hasPermission(actor.role, 'sites:manage') &&
    !hasPermission(actor.role, 'sites:read-supervised')
  ) {
    return fail({ kind: 'forbidden' });
  }
  const timeZone = await deps.companyTimeZone();
  const from = startOfLocalDay(week, timeZone);
  const to = startOfLocalDay(addDays(week, 7), timeZone);
  const [rawEvents, adjustments] = await Promise.all([
    deps.time.eventsBetween(workerId, from, to),
    deps.time.adjustmentsBetween(workerId, from, to),
  ]);
  const effective = effectiveEvents(rawEvents, adjustments);
  if (!hasPermission(actor.role, 'sites:manage')) {
    // Supervisors see the entries only when every session that week is at a site they supervise.
    const supervised = new Set<string>();
    for (let day = 0; day < 7; day += 1) {
      for (const site of await deps.store.worksiteIdsForUser(
        actor.userId,
        addDays(week, day),
        'supervisor',
      ))
        supervised.add(site);
    }
    const starts = effective.filter((event) => event.type === 'start');
    if (
      starts.length === 0 ||
      starts.some((event) => event.worksiteId === null || !supervised.has(event.worksiteId))
    ) {
      return fail({ kind: 'not-found' });
    }
  }
  const addedIds = new Set(adjustments.filter((a) => a.kind === 'add').map((a) => a.id));
  const voidedIds = new Set(
    adjustments.filter((a) => a.kind === 'void').map((a) => a.targetEventId),
  );
  const toEntry = (event: (typeof rawEvents)[number]): DayEntry => ({
    id: event.id,
    type: event.type,
    occurredAt: event.occurredAt,
    worksiteId: event.worksiteId,
    origin: addedIds.has(event.id) ? 'added' : 'recorded',
  });
  return ok({
    entries: effective.map(toEntry),
    voided: rawEvents.filter((event) => voidedIds.has(event.id)).map(toEntry),
  });
}
