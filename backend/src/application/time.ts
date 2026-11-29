import { isActiveOn, localDateIn, startOfLocalDay, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { isSelectable, type Worker } from '../domain/sites';
import {
  checkNextEvent,
  effectiveEvents,
  isEventType,
  samePayload,
  sessions,
  stateAfterLast,
  type EventType,
  type Session,
  type TimeEvent,
  type WorkState,
} from '../domain/time';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';
import type { SiteLink, TimeStore } from './time-ports';

export interface TimeDeps extends SiteDeps {
  readonly time: TimeStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ISO_INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;

type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

/** How far back the effective timeline is read for live recording: the late window plus a margin. */
const TIMELINE_WINDOW_MS = 40 * 24 * 60 * 60 * 1000;

/** Recorded events with reviewers' adjustments applied, for an interval. */
export async function effectiveTimeline(
  deps: TimeDeps,
  workerId: string,
  fromIso: string,
  toIso: string,
): Promise<{ events: TimeEvent[]; lastSequence: number; adjustmentCount: number }> {
  const [events, adjustments] = await Promise.all([
    deps.time.eventsBetween(workerId, fromIso, toIso),
    deps.time.adjustmentsBetween(workerId, fromIso, toIso),
  ]);
  return {
    events: effectiveEvents(events, adjustments),
    lastSequence: events.reduce((max, event) => Math.max(max, event.sequence), 0),
    adjustmentCount: adjustments.length,
  };
}

async function recentTimeline(deps: TimeDeps, workerId: string, now: string): Promise<TimeEvent[]> {
  const from = new Date(Date.parse(now) - TIMELINE_WINDOW_MS).toISOString();
  const to = new Date(Date.parse(now) + 86_400_000).toISOString();
  return (await effectiveTimeline(deps, workerId, from, to)).events;
}

export interface Recorded {
  readonly event: TimeEvent;
  /** True when this request repeated an already-accepted mutation. */
  readonly replayed: boolean;
}

/** The worker record behind the signed-in member, if they may record time at all. */
async function ownWorker(deps: TimeDeps, actor: Actor | null): Promise<Result<Worker>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return fail({ kind: 'conflict', reason: 'no-worker' });
  return ok(worker);
}

async function siteIsOpen(deps: TimeDeps, worksiteId: string): Promise<boolean> {
  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return false;
  const project = site.projectId === null ? null : await deps.store.getProject(site.projectId);
  return isSelectable(site, project);
}

/**
 * Records start, break, resume or stop for the signed-in member's own worker.
 * The worker always comes from the session, never from the request body.
 */
export async function recordEvent(
  deps: TimeDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Recorded>> {
  const own = await ownWorker(deps, actor);
  if (!own.ok) return own;
  const worker = own.value;
  const body = asBody(raw);
  const id = body['id'];
  const type = body['type'];
  const occurredAt = body['occurredAt'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  if (!isEventType(type)) return fail({ kind: 'invalid', field: 'type', reason: 'unknown-type' });
  if (
    typeof occurredAt !== 'string' ||
    !ISO_INSTANT.test(occurredAt) ||
    Number.isNaN(Date.parse(occurredAt))
  ) {
    return fail({ kind: 'invalid', field: 'occurredAt', reason: 'instant' });
  }
  const rawSite = body['worksiteId'] ?? null;
  if (rawSite !== null && (typeof rawSite !== 'string' || !UUID.test(rawSite))) {
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
  }
  // Only a start chooses a site; later events belong to the open session.
  const worksiteId = type === 'start' ? rawSite : null;
  const occurred = new Date(Date.parse(occurredAt)).toISOString();
  const incoming = { workerId: worker.id, type, occurredAt: occurred, worksiteId };

  const existing = await deps.time.getEvent(id);
  if (existing !== null) return replayOrConflict(existing, incoming);

  if (!worker.active) return fail({ kind: 'conflict', reason: 'worker-inactive' });
  const localDate = localDateIn(new Date(occurred), await deps.companyTimeZone());
  const engagements = await deps.store.listEngagements(worker.id);
  if (!engagements.some((engagement) => isActiveOn(engagement, localDate))) {
    return fail({ kind: 'conflict', reason: 'not-engaged' });
  }
  if (worksiteId !== null && !(await siteIsOpen(deps, worksiteId))) {
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'not-selectable' });
  }

  const now = deps.clock.now();
  // Order and transitions follow the effective timeline, so a reviewer's added stop lets the worker start again.
  const [lastRecorded, timeline] = await Promise.all([
    deps.time.lastEvent(worker.id),
    recentTimeline(deps, worker.id, now),
  ]);
  const last = timeline.at(-1) ?? null;
  const violation = checkNextEvent(last, { type, occurredAt: occurred }, now);
  if (violation !== null) return fail({ kind: 'conflict', reason: violation });

  const event: TimeEvent = {
    id,
    workerId: worker.id,
    sequence: (lastRecorded?.sequence ?? 0) + 1,
    type,
    occurredAt: occurred,
    receivedAt: now,
    worksiteId,
    recordedBy: actor?.userId ?? '',
  };
  const appended = await deps.time.appendEvent(event);
  if (appended === 'appended') return ok({ event, replayed: false });
  if (appended === 'duplicate-id') {
    // Another request with the same id won the race: answer as a replay of it.
    const winner = await deps.time.getEvent(id);
    return winner === null
      ? fail({ kind: 'conflict', reason: 'timeline-changed' })
      : replayOrConflict(winner, incoming);
  }
  return fail({ kind: 'conflict', reason: 'timeline-changed' });
}

function replayOrConflict(
  stored: TimeEvent,
  incoming: { workerId: string; type: EventType; occurredAt: string; worksiteId: string | null },
): Result<Recorded> {
  return samePayload(stored, incoming)
    ? ok({ event: stored, replayed: true })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

export interface DaySession extends Session {
  readonly worksiteLabel: string | null;
  /** True when the site was linked after the start; the start event itself is unchanged. */
  readonly siteLinked: boolean;
}

export interface MyTime {
  readonly date: LocalDate;
  readonly state: WorkState;
  readonly sessions: readonly DaySession[];
  readonly workedTodayMs: number;
  readonly events: readonly Pick<TimeEvent, 'id' | 'type' | 'occurredAt'>[];
}

/** The member's own state and sessions for today, including a shift still open from yesterday. */
export async function myTime(deps: TimeDeps, actor: Actor | null): Promise<Result<MyTime>> {
  const own = await ownWorker(deps, actor);
  if (!own.ok) return own;
  const worker = own.value;
  const timeZone = await deps.companyTimeZone();
  const now = deps.clock.now();
  const date = localDateIn(new Date(now), timeZone);
  const midnight = startOfLocalDay(date, timeZone);

  const timeline = await recentTimeline(deps, worker.id, now);
  const lastStart = timeline.filter((event) => event.type === 'start').at(-1) ?? null;
  const state = stateAfterLast(timeline.at(-1)?.type ?? null);
  // Include an open session that began before midnight (an overnight shift).
  const since =
    state !== 'off' && lastStart !== null && lastStart.occurredAt < midnight
      ? lastStart.occurredAt
      : midnight;
  const events = timeline.filter((event) => event.occurredAt >= since);

  const links = await deps.time.siteLinksFor(
    events.filter((event) => event.type === 'start').map((event) => event.id),
  );
  const linkFor = new Map(links.map((link) => [link.eventId, link]));
  const siteIds = new Set<string>();
  const raw = sessions(events, now).map((session) => {
    const linked = linkFor.get(session.startEventId);
    const worksiteId = session.worksiteId ?? linked?.worksiteId ?? null;
    if (worksiteId !== null) siteIds.add(worksiteId);
    return { ...session, worksiteId, siteLinked: linked !== undefined };
  });
  const sites = siteIds.size === 0 ? [] : await deps.store.listWorksites([...siteIds]);
  const label = (id: string | null): string | null =>
    sites.find((site) => site.id === id)?.label ?? null;

  const daySessions = raw.map((session) => ({
    ...session,
    worksiteLabel: label(session.worksiteId),
  }));
  return ok({
    date,
    state,
    sessions: daySessions,
    workedTodayMs: daySessions.reduce((sum, session) => sum + session.workedMs, 0),
    events: events.map((event) => ({
      id: event.id,
      type: event.type,
      occurredAt: event.occurredAt,
    })),
  });
}

/**
 * Links a site to the member's own start event that was recorded with the site
 * pending. The start time is not changed; the link is a separate, audited row.
 */
export async function linkSite(
  deps: TimeDeps,
  actor: Actor | null,
  eventId: string,
  raw: unknown,
): Promise<Result<SiteLink>> {
  const own = await ownWorker(deps, actor);
  if (!own.ok) return own;
  const body = asBody(raw);
  const id = body['id'];
  const worksiteId = body['worksiteId'];
  const reason = typeof body['reason'] === 'string' ? body['reason'].trim().slice(0, 500) : '';
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  if (typeof worksiteId !== 'string' || !UUID.test(worksiteId)) {
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
  }

  const event = await deps.time.getEvent(eventId);
  // Another worker's event looks exactly like a missing one.
  if (event === null || event.workerId !== own.value.id) return fail({ kind: 'not-found' });

  const existing = await deps.time.getSiteLink(id);
  if (existing !== null) {
    return existing.eventId === eventId && existing.worksiteId === worksiteId
      ? ok(existing)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (event.type !== 'start') return fail({ kind: 'conflict', reason: 'not-a-start' });
  if (event.worksiteId !== null) return fail({ kind: 'conflict', reason: 'already-linked' });
  if (!(await siteIsOpen(deps, worksiteId)))
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'not-selectable' });

  const link: SiteLink = {
    id,
    eventId,
    worksiteId,
    actorUserId: actor?.userId ?? '',
    reason,
    createdAt: deps.clock.now(),
  };
  const added = await deps.time.addSiteLink(link);
  if (added === 'added') return ok(link);
  if (added === 'duplicate-id') {
    const winner = await deps.time.getSiteLink(id);
    return winner !== null && winner.eventId === eventId && winner.worksiteId === worksiteId
      ? ok(winner)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  return fail({ kind: 'conflict', reason: 'already-linked' });
}
