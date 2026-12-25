/**
 * Part-time workers (BC55, ADR 0124), as a company choice that is off by default. Administrators
 * record what a part-time contract says and read, for a period, how each worker's published plan
 * changed and what was recorded. The browser works out the notice days and the deviations from it.
 * Supervisors and workers are refused. Advice only: no plan, publication or time record is refused.
 */
import { isLocalDate, localDateIn, startOfLocalDay, type LocalDate } from '../domain/dates';
import {
  planHistory,
  readPartTimeTerms,
  sameTerms,
  type PartTimeTerms,
  type PlannedDayHistory,
  type PublishedPlan,
} from '../domain/part-time';
import { hasPermission } from '../domain/roles';
import {
  effectiveEvents,
  sessions as toSessions,
  type EventType,
  type TimeEvent,
} from '../domain/time';
import { addDays } from '../domain/timesheets';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { PlanningStore } from './planning-ports';
import type { TimeStore } from './time-ports';

/** An engagement with the company itself; part-time duties rest on the employer. */
export interface PartTimeEngagement {
  readonly engagementId: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  /** Null for full-time work, or while not recorded. */
  readonly terms: PartTimeTerms | null;
  readonly version: number;
}

export interface PartTimeStore {
  /** The company's own engagements that touch the inclusive range, by worker's name. */
  engagements(from: LocalDate, to: LocalDate): Promise<PartTimeEngagement[]>;
  engagement(id: string): Promise<(PartTimeEngagement & { readonly ownCompany: boolean }) | null>;
  /** Null clears the terms; false when the stored version no longer matches. */
  setTerms(
    actorId: string,
    engagementId: string,
    terms: PartTimeTerms | null,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /**
   * The published plans, oldest first, that say something about these workers in the range: those
   * published from `since` on and the last one before it. `complete` is false when an older plan
   * was deleted, so the first one here may not be the first that named a day.
   */
  publishedPlans(
    workerIds: readonly string[],
    from: LocalDate,
    to: LocalDate,
    since: string,
  ): Promise<{ readonly plans: PublishedPlan[]; readonly complete: boolean }>;
}

export interface PartTimeDeps {
  readonly partTime: PartTimeStore;
  readonly planning: Pick<PlanningStore, 'calendarBetween'>;
  readonly time: Pick<TimeStore, 'eventsBetween' | 'adjustmentsBetween' | 'siteLinksFor'>;
  readonly clock: { now(): string };
  readonly companyTimeZone: () => Promise<string>;
  readonly choices: CompanyChoicesStore;
}

/** The longest period one request reads. */
export const MAX_PERIOD_DAYS = 62;
export const MAX_RECORD_DAYS = 31;
/** Longer than thirty working days, the longest notice a company can choose. */
const HISTORY_DAYS = 70;
/** A record that reached the server later than this was not received at the moment itself. */
export const LIVE_WITHIN_MS = 5 * 60 * 1000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

function period(
  from: string | null,
  to: string | null,
  days: number,
): Result<{ from: LocalDate; to: LocalDate }> {
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  if (to >= addDays(from, days)) return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  return ok({ from, to });
}

export interface PartTimeOverview {
  /** False when the company has not switched the choice on; nothing else is read then. */
  readonly enabled: boolean;
  readonly noticeDays: number;
  readonly agreement: string | null;
  readonly appNotice: 'yes' | 'no' | null;
  readonly timeZone: string;
  readonly engagements: readonly PartTimeEngagement[];
  /** How the published plan of each part-time worker's day came about. */
  readonly planned: readonly PlannedDayHistory[];
  readonly historyComplete: boolean;
  /** The company's days off from the start of the history on; they are no working days. */
  readonly daysOff: readonly { readonly startsOn: LocalDate; readonly endsOn: LocalDate }[];
}

/** The company's own engagements in a period, their part-time terms and the published plans. */
export async function readPartTime(
  deps: PartTimeDeps,
  actor: Actor | null,
  query: { readonly from: string | null; readonly to: string | null },
): Promise<Result<PartTimeOverview>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const range = period(query.from, query.to, MAX_PERIOD_DAYS);
  if (!range.ok) return range;
  const { from, to } = range.value;
  const [choices, timeZone] = await Promise.all([
    currentChoices(deps.choices),
    deps.companyTimeZone(),
  ]);
  const head = {
    enabled: choices.partTime,
    noticeDays: choices.partTimeNoticeDays,
    agreement: choices.partTimeAgreement,
    appNotice: choices.partTimeAppNotice,
    timeZone,
  };
  if (!choices.partTime)
    return ok({ ...head, engagements: [], planned: [], historyComplete: true, daysOff: [] });
  const engagements = await deps.partTime.engagements(from, to);
  const workers = [...new Set(engagements.filter((e) => e.terms !== null).map((e) => e.workerId))];
  if (workers.length === 0)
    return ok({ ...head, engagements, planned: [], historyComplete: true, daysOff: [] });
  const since = addDays(from, -HISTORY_DAYS);
  const [{ plans, complete }, calendar] = await Promise.all([
    deps.partTime.publishedPlans(workers, from, to, startOfLocalDay(since, timeZone)),
    deps.planning.calendarBetween(since, to),
  ]);
  return ok({
    ...head,
    engagements,
    planned: planHistory(plans),
    historyComplete: complete,
    daysOff: calendar.map(({ startsOn, endsOn }) => ({ startsOn, endsOn })),
  });
}

/** Records or clears a part-time contract's terms; clearing works with the choice off too. */
export async function setPartTimeTerms(
  deps: PartTimeDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<
  Result<{
    readonly engagementId: string;
    readonly terms: PartTimeTerms | null;
    readonly version: number;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.partTime.engagement(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPartTimeTerms(body);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const terms = read.terms;
  if (terms !== null) {
    if (!(await currentChoices(deps.choices)).partTime)
      return fail({ kind: 'conflict', reason: 'choice-off' });
    if (!current.ownCompany) return fail({ kind: 'conflict', reason: 'other-employer' });
  }
  // The same request again answers what it stored.
  if (current.version === version + 1 && sameTerms(current.terms, terms))
    return ok({ engagementId: id, terms, version: current.version });
  if (!(await deps.partTime.setTerms(allowed.value.userId, id, terms, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ engagementId: id, terms, version: version + 1 });
}

export type RecordOrigin = 'live' | 'later' | 'correction';

export interface RecordedEvent {
  readonly type: EventType;
  readonly occurredAt: string;
  readonly receivedAt: string;
  /** 'live': received within five minutes; 'later': afterwards; 'correction': added by review. */
  readonly origin: RecordOrigin;
}

export interface RecordedSession {
  /** The local day it started. */
  readonly date: LocalDate;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly workedMs: number;
  readonly breakMs: number;
  readonly worksiteId: string | null;
  readonly events: readonly RecordedEvent[];
}

const originOf = (event: TimeEvent, added: ReadonlySet<string>): RecordOrigin =>
  added.has(event.id)
    ? 'correction'
    : Date.parse(event.receivedAt) - Date.parse(event.occurredAt) > LIVE_WITHIN_MS
      ? 'later'
      : 'live';

/** One worker's recorded time in a period, with how each entry came in. */
export async function readPartTimeRecords(
  deps: PartTimeDeps,
  actor: Actor | null,
  query: {
    readonly workerId: string | null;
    readonly from: string | null;
    readonly to: string | null;
  },
): Promise<
  Result<{
    readonly workerId: string;
    readonly sessions: readonly RecordedSession[];
    /** Entries that a reviewer took out, which no session holds. */
    readonly voided: number;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const range = period(query.from, query.to, MAX_RECORD_DAYS);
  if (!range.ok) return range;
  const { workerId } = query;
  if (workerId === null || !UUID.test(workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  if (!(await currentChoices(deps.choices)).partTime)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const { from, to } = range.value;
  // Only for someone recorded as part-time: this is no second way to read everyone's hours.
  const known = (await deps.partTime.engagements(from, to)).some(
    (e) => e.workerId === workerId && e.terms !== null,
  );
  if (!known) return fail({ kind: 'not-found' });
  const timeZone = await deps.companyTimeZone();
  const start = startOfLocalDay(from, timeZone);
  const end = startOfLocalDay(addDays(to, 1), timeZone);
  // A day of margin either side, so a session crossing midnight is complete.
  const readFrom = new Date(Date.parse(start) - 86_400_000).toISOString();
  const readTo = new Date(Date.parse(end) + 86_400_000).toISOString();
  const [events, adjustments] = await Promise.all([
    deps.time.eventsBetween(workerId, readFrom, readTo),
    deps.time.adjustmentsBetween(workerId, readFrom, readTo),
  ]);
  const added = new Set(adjustments.filter((a) => a.kind === 'add').map((a) => a.id));
  const timeline = effectiveEvents(events, adjustments);
  const inRange = (at: string): boolean => at >= start && at < end;
  const open = toSessions(timeline, new Date(deps.clock.now()).toISOString()).filter((s) =>
    inRange(s.startedAt),
  );
  const pending = open.filter((s) => s.worksiteId === null).map((s) => s.startEventId);
  const links = new Map(
    (pending.length === 0 ? [] : await deps.time.siteLinksFor(pending)).map((link) => [
      link.eventId,
      link.worksiteId,
    ]),
  );
  return ok({
    workerId,
    sessions: open.map((session) => {
      const first = timeline.findIndex((event) => event.id === session.startEventId);
      const rest = timeline.slice(first);
      const stop = rest.findIndex((event) => event.type === 'stop');
      return {
        date: localDateIn(new Date(session.startedAt), timeZone),
        startedAt: session.startedAt,
        endedAt: session.endedAt,
        workedMs: session.workedMs,
        breakMs: session.breakMs,
        worksiteId: session.worksiteId ?? links.get(session.startEventId) ?? null,
        events: (stop === -1 ? rest : rest.slice(0, stop + 1)).map((event) => ({
          type: event.type,
          occurredAt: event.occurredAt,
          receivedAt: event.receivedAt,
          origin: originOf(event, added),
        })),
      };
    }),
    voided: adjustments.filter((a) => a.kind === 'void' && inRange(a.occurredAt)).length,
  });
}
