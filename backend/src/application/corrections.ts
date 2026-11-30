import { localDateIn, startOfLocalDay } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  effectiveEvents,
  isEventType,
  isConsistentAfter,
  sessions,
  type Adjustment,
  type EventType,
  type TimeEvent,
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
 * The id of the void that goes with a change of one event (T4), derived from the change's own
 * id, so a replayed change finds both of its rows.
 */
export async function voidIdFor(changeId: string): Promise<string> {
  const digest = new Uint8Array(
    await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`void-of:${changeId}`)),
  );
  const hex = [...digest.slice(0, 16)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  // Shaped as a name-based UUID (version 5 layout), so it never looks like a client's v4 id.
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-${(
    (Number.parseInt(hex.slice(16, 18), 16) & 0x3f) |
    0x80
  )
    .toString(16)
    .padStart(2, '0')}${hex.slice(18, 20)}-${hex.slice(20, 32)}`;
}

/**
 * Adds a missing event, voids a mistaken one, or changes one event's time or a start's site
 * (T4), for another worker, with a reason. Raw events are never changed: a change is stored as
 * the void of the recorded event and the added event that replaces it, checked together. The
 * effective timeline must stay consistent, the week must not be approved, and nobody corrects
 * their own time.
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
  if (kind !== 'add' && kind !== 'void' && kind !== 'replace')
    return fail({ kind: 'invalid', field: 'kind', reason: 'add-or-void' });
  if (reason.length < 3 || reason.length > 500)
    return fail({ kind: 'invalid', field: 'reason', reason: 'length' });

  const existing = await deps.time.getAdjustment(id);
  if (existing !== null && kind === 'replace') {
    // A change stored its added event under this id and its void under the derived one.
    const voided = await deps.time.getAdjustment(await voidIdFor(id));
    return existing.workerId === workerId &&
      existing.kind === 'add' &&
      existing.actorUserId === actor.userId &&
      voided?.kind === 'void' &&
      voided.targetEventId === body['targetEventId']
      ? ok(existing)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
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
  if (kind === 'replace') return replaceEvent(deps, actor, body, id, workerId, reason);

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

/** The site of the session the instant falls in, or of the start itself. */
function siteAt(events: readonly TimeEvent[], at: string, now: string): string | null {
  const session = sessions(events, now).find(
    (candidate) =>
      candidate.startedAt <= at && (candidate.endedAt === null || candidate.endedAt >= at),
  );
  return session?.worksiteId ?? null;
}

/**
 * T4: one event's time, or a start's site, changed in one correction. Stored as the void of the
 * recorded event and an added event of the same type, which are validated together, so a stop
 * clocked hours late can be moved once a later day follows. One reason, one audit event.
 */
async function replaceEvent(
  deps: TimesheetDeps,
  actor: Actor,
  body: Body,
  id: string,
  workerId: string,
  reason: string,
): Promise<Result<Adjustment>> {
  const target = body['targetEventId'];
  if (typeof target !== 'string' || !UUID.test(target))
    return fail({ kind: 'invalid', field: 'targetEventId', reason: 'uuid' });
  const event = await deps.time.getEvent(target);
  // Another worker's event, or an unknown one, looks the same.
  if (event === null || event.workerId !== workerId) return fail({ kind: 'not-found' });

  let newAt = event.occurredAt;
  const at = body['occurredAt'];
  if (at !== undefined) {
    if (typeof at !== 'string' || !ISO_INSTANT.test(at) || Number.isNaN(Date.parse(at)))
      return fail({ kind: 'invalid', field: 'occurredAt', reason: 'instant' });
    if (Date.parse(at) > Date.parse(deps.clock.now()))
      return fail({ kind: 'invalid', field: 'occurredAt', reason: 'future' });
    newAt = new Date(Date.parse(at)).toISOString();
  }
  const site = body['worksiteId'];
  if (site !== undefined && event.type !== 'start')
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'start-only' });
  if (site !== undefined && (typeof site !== 'string' || !UUID.test(site)))
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });

  const timeZone = await deps.companyTimeZone();
  const oldDate = localDateIn(new Date(event.occurredAt), timeZone);
  const newDate = localDateIn(new Date(newAt), timeZone);
  for (const date of new Set([oldDate, newDate])) {
    const record = await deps.timesheets.get(workerId, weekStart(date));
    if (record?.state === 'approved') return fail({ kind: 'conflict', reason: 'week-approved' });
  }

  const earliest = Math.min(Date.parse(event.occurredAt), Date.parse(newAt));
  const latest = Math.max(Date.parse(event.occurredAt), Date.parse(newAt));
  const windowFrom = new Date(earliest - 40 * 86_400_000).toISOString();
  const windowTo = new Date(latest + 3 * 86_400_000).toISOString();
  const before = await effectiveTimeline(deps, workerId, windowFrom, windowTo);
  // The site the start has now, including a site the worker linked later.
  const currentSite =
    event.type === 'start'
      ? (before.events.find((candidate) => candidate.id === event.id)?.worksiteId ??
        event.worksiteId)
      : null;
  const newSite = event.type === 'start' ? (typeof site === 'string' ? site : currentSite) : null;
  if (event.type === 'start' && newSite === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'required-for-start' });
  if (newAt === event.occurredAt && newSite === currentSite)
    return fail({ kind: 'invalid', field: 'occurredAt', reason: 'no-change' });

  const now = deps.clock.now();
  const voided: Adjustment = {
    id: await voidIdFor(id),
    workerId,
    kind: 'void',
    eventType: null,
    occurredAt: event.occurredAt,
    worksiteId: null,
    targetEventId: event.id,
    reason,
    actorUserId: actor.userId,
    createdAt: now,
  };
  const added: Adjustment = {
    id,
    workerId,
    kind: 'add',
    eventType: event.type,
    occurredAt: newAt,
    worksiteId: newSite,
    targetEventId: null,
    reason,
    actorUserId: actor.userId,
    createdAt: now,
  };
  const after = effectiveEvents(await deps.time.eventsBetween(workerId, windowFrom, windowTo), [
    ...(await deps.time.adjustmentsBetween(workerId, windowFrom, windowTo)),
    voided,
    added,
  ]);

  const sites = await reviewerSites(deps, actor, oldDate);
  if (sites !== null) {
    // A supervisor may change only time at sites they supervised: where the entry was, if it
    // had a site, and where it ends up. A start without a site may be given only a site the
    // worker was assigned to that day.
    const oldSite =
      event.type === 'start' ? currentSite : siteAt(before.events, event.occurredAt, now);
    const landing = siteAt(after, newAt, now);
    const supervisedThen = newDate === oldDate ? sites : await reviewerSites(deps, actor, newDate);
    if (oldSite !== null && !sites.has(oldSite)) return fail({ kind: 'not-found' });
    if (landing === null || supervisedThen === null || !supervisedThen.has(landing))
      return fail({ kind: 'not-found' });
    if (event.type === 'start' && currentSite === null && newSite !== null) {
      const assigned = (await deps.store.listAssignmentsForWorker(workerId)).some(
        (assignment) =>
          assignment.worksiteId === newSite &&
          assignment.startsOn <= newDate &&
          (assignment.endsOn === null || assignment.endsOn >= newDate),
      );
      if (!assigned) return fail({ kind: 'not-found' });
    }
  } else if (newSite !== null && newSite !== currentSite) {
    if ((await deps.store.getWorksite(newSite)) === null)
      return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  }

  // Checked after scope, so an out-of-scope request learns nothing about the timeline.
  const knownOff =
    before.events.find((candidate) => candidate.type === 'start')?.occurredAt ?? null;
  if (!isConsistentAfter(after, knownOff))
    return fail({ kind: 'conflict', reason: 'inconsistent-timeline' });

  const stored = await deps.time.addReplacement(voided, added, currentSite);
  if (stored === 'added') return ok(added);
  if (stored === 'already-voided') return fail({ kind: 'conflict', reason: 'already-voided' });
  const winner = await deps.time.getAdjustment(id);
  return winner !== null && winner.workerId === workerId && winner.kind === 'add'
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
