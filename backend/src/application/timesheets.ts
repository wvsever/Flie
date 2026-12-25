import { isActiveOn, overlaps, startOfLocalDay, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  effectiveEvents,
  sessionsWithSpans,
  type Adjustment,
  type TimeEvent,
} from '../domain/time';
import {
  addDays,
  checkApproval,
  csvLine,
  isWeekStart,
  nightWork,
  revisionOf,
  summarizeWeek,
  weekStart,
  type NightWork,
  type TimesheetState,
  type WeekSummary,
} from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteLink, TimesheetRecord, TimesheetStore } from './time-ports';
import type { PlanningStore } from './planning-ports';
import { myTime, type MyTime, type TimeDeps } from './time';

export interface TimesheetDeps extends TimeDeps {
  readonly timesheets: TimesheetStore;
}

export interface TimesheetRow extends WeekSummary {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly state: TimesheetState;
  /** Revision of the records the totals come from now. */
  readonly revision: string;
  readonly approvedRevision: string | null;
  readonly approvedAt: string | null;
  /** False when some of the week's time is at sites outside a supervisor's scope. */
  readonly complete: boolean;
}

type Scope =
  { readonly all: true } | { readonly all: false; readonly siteIds: ReadonlySet<string> };

/** Administrators see everyone; supervisors see time at sites they supervise during the week. */
async function scopeFor(
  deps: TimesheetDeps,
  actor: Actor | null,
  monday: LocalDate,
): Promise<Result<Scope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ all: true });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const ids = new Set<string>();
  for (let day = 0; day < 7; day += 1) {
    for (const id of await deps.store.worksiteIdsForUser(
      actor.userId,
      addDays(monday, day),
      'supervisor',
    ))
      ids.add(id);
  }
  return ok({ all: false, siteIds: ids });
}

interface WorkerWeek {
  readonly summary: WeekSummary;
  readonly revision: string;
  readonly complete: boolean;
  /** The week's night work, worked out only when a week is approved. */
  readonly night: () => NightWork;
}

interface WeekWindow {
  readonly monday: LocalDate;
  readonly timeZone: string;
  readonly from: string;
  readonly to: string;
  /** A day of margin either side so sessions crossing the week boundary are complete. */
  readonly readFrom: string;
  readonly readTo: string;
}

async function weekWindow(deps: TimesheetDeps, monday: LocalDate): Promise<WeekWindow> {
  const timeZone = await deps.companyTimeZone();
  const from = startOfLocalDay(monday, timeZone);
  const to = startOfLocalDay(addDays(monday, 7), timeZone);
  return {
    monday,
    timeZone,
    from,
    to,
    readFrom: new Date(Date.parse(from) - 86_400_000).toISOString(),
    readTo: new Date(Date.parse(to) + 86_400_000).toISOString(),
  };
}

/** One worker's week from their recorded events, adjustments and site links. */
function weekOf(
  deps: TimesheetDeps,
  recorded: readonly TimeEvent[],
  adjustments: readonly Adjustment[],
  links: readonly SiteLink[],
  window: WeekWindow,
  scope: Scope,
): WorkerWeek {
  const events = effectiveEvents(recorded, adjustments);
  const linkFor = new Map(links.map((link) => [link.eventId, link.worksiteId]));
  const inWeek = sessionsWithSpans(events, deps.clock.now()).filter(
    ({ session }) => session.startedAt >= window.from && session.startedAt < window.to,
  );
  const all = inWeek.map(({ session }) => ({
    ...session,
    worksiteId: session.worksiteId ?? linkFor.get(session.startEventId) ?? null,
  }));
  const visible = scope.all
    ? all
    : all.filter((session) => session.worksiteId !== null && scope.siteIds.has(session.worksiteId));
  const lastSequence = recorded.reduce((max, event) => Math.max(max, event.sequence), 0);
  return {
    summary: summarizeWeek(visible, window.monday, window.timeZone),
    revision: revisionOf(lastSequence, links.length, adjustments.length),
    complete: visible.length === all.length,
    night: () => nightWork(inWeek, window.monday, window.timeZone),
  };
}

const startIds = (recorded: readonly TimeEvent[], adjustments: readonly Adjustment[]): string[] =>
  effectiveEvents(recorded, adjustments)
    .filter((event) => event.type === 'start')
    .map((event) => event.id);

async function workerWeek(
  deps: TimesheetDeps,
  workerId: string,
  monday: LocalDate,
  scope: Scope,
): Promise<WorkerWeek> {
  const window = await weekWindow(deps, monday);
  const [recorded, adjustments] = await Promise.all([
    deps.time.eventsBetween(workerId, window.readFrom, window.readTo),
    deps.time.adjustmentsBetween(workerId, window.readFrom, window.readTo),
  ]);
  const links = await deps.time.siteLinksFor(startIds(recorded, adjustments));
  return weekOf(deps, recorded, adjustments, links, window, scope);
}

/** One worker's daily totals of `count` weeks from `first`, read in one go. */
export async function weeklyTotals(
  deps: TimesheetDeps,
  workerId: string,
  first: LocalDate,
  count: number,
): Promise<{ readonly monday: LocalDate; readonly dailyMs: readonly number[] }[]> {
  const windows = await Promise.all(
    Array.from({ length: count }, (_, week) => weekWindow(deps, addDays(first, 7 * week))),
  );
  const from = windows[0]?.readFrom;
  const to = windows.at(-1)?.readTo;
  if (from === undefined || to === undefined) return [];
  const [recorded, adjustments] = await Promise.all([
    deps.time.eventsBetween(workerId, from, to),
    deps.time.adjustmentsBetween(workerId, from, to),
  ]);
  return windows.map((window) => ({
    monday: window.monday,
    // Where the time was worked does not matter here, so the site links are not read.
    dailyMs: weekOf(deps, recorded, adjustments, [], window, { all: true }).summary.dailyMs,
  }));
}

/** Every listed worker's week from three D1 calls, however large the crew. */
async function crewWeeks(
  deps: TimesheetDeps,
  workerIds: readonly string[],
  monday: LocalDate,
  scope: Scope,
): Promise<Map<string, WorkerWeek>> {
  const window = await weekWindow(deps, monday);
  const [allEvents, allAdjustments] = await Promise.all([
    deps.time.eventsBetweenForAll(window.readFrom, window.readTo),
    deps.time.adjustmentsBetweenForAll(window.readFrom, window.readTo),
  ]);
  const group = <T extends { readonly workerId: string }>(
    items: readonly T[],
  ): Map<string, T[]> => {
    const byWorker = new Map<string, T[]>();
    for (const item of items) {
      const list = byWorker.get(item.workerId);
      if (list === undefined) byWorker.set(item.workerId, [item]);
      else list.push(item);
    }
    return byWorker;
  };
  const events = group(allEvents);
  const adjustments = group(allAdjustments);
  const starts = new Map(
    workerIds.map((id) => [id, startIds(events.get(id) ?? [], adjustments.get(id) ?? [])]),
  );
  const links = new Map(
    (await deps.time.siteLinksFor([...starts.values()].flat())).map((link) => [link.eventId, link]),
  );
  const weeks = new Map<string, WorkerWeek>();
  for (const id of workerIds) {
    const own = (starts.get(id) ?? []).flatMap((eventId) => {
      const link = links.get(eventId);
      return link === undefined ? [] : [link];
    });
    weeks.set(
      id,
      weekOf(deps, events.get(id) ?? [], adjustments.get(id) ?? [], own, window, scope),
    );
  }
  return weeks;
}

/** Everyone whose time the actor may review for the week. */
export async function listTimesheets(
  deps: TimesheetDeps,
  actor: Actor | null,
  week: unknown,
): Promise<Result<TimesheetRow[]>> {
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  const scope = await scopeFor(deps, actor, week);
  if (!scope.ok) return scope;
  const range = { startsOn: week, endsOn: addDays(week, 6) };

  const [workers, engagements, employers, records] = await Promise.all([
    deps.store.listWorkers(),
    deps.store.listEngagements(),
    deps.store.listEmployers(),
    deps.timesheets.listWeek(week),
  ]);
  let candidates = workers.filter((worker) =>
    engagements.some((e) => e.workerId === worker.id && overlaps(e, range)),
  );
  if (!scope.value.all) {
    const crew = new Set<string>();
    for (const siteId of scope.value.siteIds) {
      for (const assignment of await deps.store.listAssignmentsForWorksite(siteId)) {
        if (overlaps(assignment, range)) crew.add(assignment.workerId);
      }
    }
    candidates = candidates.filter((worker) => crew.has(worker.id));
  }

  const weeks = await crewWeeks(
    deps,
    candidates.map((worker) => worker.id),
    week,
    scope.value,
  );
  const rows: TimesheetRow[] = [];
  for (const worker of candidates) {
    const week_ = weeks.get(worker.id);
    if (week_ === undefined) continue;
    const record = records.find((candidate) => candidate.workerId === worker.id);
    const engagement =
      engagements.find((e) => e.workerId === worker.id && isActiveOn(e, week)) ??
      engagements.find((e) => e.workerId === worker.id && overlaps(e, range));
    rows.push({
      ...week_.summary,
      workerId: worker.id,
      workerName: worker.displayName,
      employerName:
        employers.find((employer) => employer.id === engagement?.employerId)?.displayName ?? null,
      state: record?.state ?? 'draft',
      revision: week_.revision,
      approvedRevision: record?.state === 'approved' ? record.revision : null,
      approvedAt: record?.approvedAt ?? null,
      complete: week_.complete,
    });
  }
  return ok(rows);
}

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** Approves one worker's week at the revision the reviewer saw, and keeps a snapshot for export. */
export async function approveTimesheet(
  deps: TimesheetDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<TimesheetRecord>> {
  const body = asBody(raw);
  const week = body['week'];
  const workerId = body['workerId'];
  const revision = body['revision'];
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  if (typeof workerId !== 'string')
    return fail({ kind: 'invalid', field: 'workerId', reason: 'required' });
  if (typeof revision !== 'string')
    return fail({ kind: 'invalid', field: 'revision', reason: 'required' });
  const scope = await scopeFor(deps, actor, week);
  if (!scope.ok) return scope;
  const worker = await deps.store.getWorker(workerId);
  if (worker === null) return fail({ kind: 'not-found' });
  // Nobody approves their own time, administrators included.
  if (worker.userId !== null && worker.userId === actor?.userId)
    return fail({ kind: 'conflict', reason: 'self-approval' });

  const current = await workerWeek(deps, workerId, week, scope.value);
  // A supervisor who cannot see all of a worker's week cannot approve it; it looks like any other unknown worker.
  if (!scope.value.all && current.summary.sessionCount === 0) return fail({ kind: 'not-found' });
  if (!current.complete) return fail({ kind: 'forbidden' });
  const existing = await deps.timesheets.get(workerId, week);
  const violation = checkApproval(
    { state: existing?.state ?? 'draft', revision: current.revision },
    revision,
    current.summary,
  );
  if (violation !== null) return fail({ kind: 'conflict', reason: violation });

  const now = deps.clock.now();
  const record: TimesheetRecord = {
    workerId,
    weekStart: week,
    state: 'approved',
    revision: current.revision,
    approvedBy: actor?.userId ?? null,
    approvedAt: now,
    snapshot: JSON.stringify({
      dailyMs: current.summary.dailyMs,
      totalMs: current.summary.totalMs,
      night: current.night(),
      workerName: worker.displayName,
    }),
    version: (existing?.version ?? 0) + 1,
  };
  const saved = await deps.timesheets.save(
    record,
    existing?.version ?? null,
    actor?.userId ?? '',
    'timesheet.approved',
    now,
    { kind: 'approved', id: deps.random.uuid() },
  );
  return saved ? ok(record) : fail({ kind: 'conflict', reason: 'version-mismatch' });
}

/** Reopens an approved week for correction. The reason is recorded in the audit trail. */
export async function reopenTimesheet(
  deps: TimesheetDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<TimesheetRecord>> {
  const body = asBody(raw);
  const week = body['week'];
  const workerId = body['workerId'];
  const reason = typeof body['reason'] === 'string' ? body['reason'].trim() : '';
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  if (typeof workerId !== 'string')
    return fail({ kind: 'invalid', field: 'workerId', reason: 'required' });
  if (reason.length < 3 || reason.length > 500)
    return fail({ kind: 'invalid', field: 'reason', reason: 'length' });
  const scope = await scopeFor(deps, actor, week);
  if (!scope.ok) return scope;
  const existing = await deps.timesheets.get(workerId, week);
  if (existing === null) return fail({ kind: 'not-found' });
  const current = await workerWeek(deps, workerId, week, scope.value);
  if (!current.complete || (!scope.value.all && current.summary.sessionCount === 0))
    return fail({ kind: 'not-found' });
  if (existing.state !== 'approved') return fail({ kind: 'conflict', reason: 'not-approved' });

  const record: TimesheetRecord = {
    ...existing,
    state: 'draft',
    approvedBy: null,
    approvedAt: null,
    snapshot: null,
    version: existing.version + 1,
  };
  const saved = await deps.timesheets.save(
    record,
    existing.version,
    actor?.userId ?? '',
    `timesheet.reopened: ${reason.slice(0, 200)}`,
    deps.clock.now(),
    { kind: 'reopened', reason },
  );
  return saved ? ok(record) : fail({ kind: 'conflict', reason: 'version-mismatch' });
}

/** The worker hands in their own week for review. */
export async function submitOwnWeek(
  deps: TimesheetDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<TimesheetRecord>> {
  const week = asBody(raw)['week'];
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return fail({ kind: 'conflict', reason: 'no-worker' });
  const current = await workerWeek(deps, worker.id, week, { all: true });
  if (current.summary.sessionCount === 0)
    return fail({ kind: 'conflict', reason: 'nothing-to-approve' });
  if (current.summary.openSessions > 0) return fail({ kind: 'conflict', reason: 'open-session' });
  const existing = await deps.timesheets.get(worker.id, week);
  if (existing?.state === 'approved') return fail({ kind: 'conflict', reason: 'already-approved' });
  const record: TimesheetRecord = {
    workerId: worker.id,
    weekStart: week,
    state: 'submitted',
    revision: current.revision,
    approvedBy: null,
    approvedAt: null,
    snapshot: null,
    version: (existing?.version ?? 0) + 1,
  };
  const saved = await deps.timesheets.save(
    record,
    existing?.version ?? null,
    actor.userId,
    'timesheet.submitted',
    deps.clock.now(),
  );
  return saved ? ok(record) : fail({ kind: 'conflict', reason: 'version-mismatch' });
}

/**
 * CSV of approved weeks, from the snapshots taken at approval, so the same
 * week always exports the same figures. Administrators only.
 */
export async function exportWeek(
  deps: TimesheetDeps,
  actor: Actor | null,
  week: unknown,
  approvalId: string | null = null,
): Promise<Result<string>> {
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const timeZone = await deps.companyTimeZone();
  let records: Pick<
    TimesheetRecord,
    'workerId' | 'weekStart' | 'snapshot' | 'revision' | 'approvedAt'
  >[];
  if (approvalId === null) {
    // The latest approval of each week that is approved now.
    records = (await deps.timesheets.listWeek(week)).filter(
      (record) => record.state === 'approved',
    );
  } else {
    // One named approval, also an earlier one that was later reopened.
    const approval = await deps.timesheets.getApproval(approvalId);
    if (approval?.weekStart !== week) return fail({ kind: 'not-found' });
    records = [approval];
  }
  const header = [
    'worker_id',
    'worker_name',
    'week_start',
    'time_zone',
    'mon_minutes',
    'tue_minutes',
    'wed_minutes',
    'thu_minutes',
    'fri_minutes',
    'sat_minutes',
    'sun_minutes',
    'total_minutes',
    'revision',
    'approved_at',
  ];
  const lines = [csvLine(header)];
  for (const record of records.sort((a, b) => a.workerId.localeCompare(b.workerId))) {
    const snapshot = JSON.parse(record.snapshot ?? '{}') as {
      dailyMs?: number[];
      totalMs?: number;
      workerName?: string;
    };
    const minutes = (ms: number | undefined): number => Math.round((ms ?? 0) / 60_000);
    lines.push(
      csvLine([
        record.workerId,
        snapshot.workerName ?? '',
        record.weekStart,
        timeZone,
        ...[0, 1, 2, 3, 4, 5, 6].map((day) => minutes(snapshot.dailyMs?.[day])),
        minutes(snapshot.totalMs),
        record.revision,
        record.approvedAt ?? '',
      ]),
    );
  }
  return ok(`${lines.join('\r\n')}\r\n`);
}

export interface ApprovalView {
  readonly id: string;
  readonly sequence: number;
  readonly revision: string;
  readonly totalMs: number;
  readonly approvedAt: string;
  readonly approvedByName: string | null;
  readonly reopenedAt: string | null;
  readonly reopenedByName: string | null;
  readonly reopenReason: string | null;
}

/** Every approval of a worker's week, oldest first, with who reopened it and why. */
export async function approvalHistory(
  deps: TimesheetDeps,
  actor: Actor | null,
  workerId: unknown,
  week: unknown,
): Promise<Result<ApprovalView[]>> {
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  if (typeof workerId !== 'string')
    return fail({ kind: 'invalid', field: 'workerId', reason: 'required' });
  const scope = await scopeFor(deps, actor, week);
  if (!scope.ok) return scope;
  if (!scope.value.all) {
    // Supervisors see the history of weeks they could approve: all of the worker's time is at their sites.
    const current = await workerWeek(deps, workerId, week, scope.value);
    if (!current.complete || current.summary.sessionCount === 0) return fail({ kind: 'not-found' });
  }
  const approvals = await deps.timesheets.approvals(workerId, week);
  return ok(
    approvals.map((approval) => ({
      id: approval.id,
      sequence: approval.sequence,
      revision: approval.revision,
      totalMs: (JSON.parse(approval.snapshot) as { totalMs?: number }).totalMs ?? 0,
      approvedAt: approval.approvedAt,
      approvedByName: approval.approvedByName,
      reopenedAt: approval.reopenedAt,
      reopenedByName: approval.reopenedByName,
      reopenReason: approval.reopenReason,
    })),
  );
}

/**
 * The worker's own week as Today needs it to offer "Hand in this week" (decision of 6 December
 * 2026): the Monday, the last day the published plan has them working this week (null without
 * one; the phone then waits until Friday) and the week's state. The phone decides when to show
 * the button; handing in is checked here as before.
 */
export interface HandInWeek {
  readonly weekStart: LocalDate;
  readonly lastPlannedDay: LocalDate | null;
  readonly state: TimesheetState;
}

export interface MyTimeWithWeek extends MyTime {
  readonly handIn: HandInWeek;
}

export async function myTimeWithWeek(
  deps: TimesheetDeps & { readonly planning: Pick<PlanningStore, 'latestRevisions'> },
  actor: Actor | null,
): Promise<Result<MyTimeWithWeek>> {
  const time = await myTime(deps, actor);
  if (!time.ok) return time;
  const worker = actor === null ? null : await deps.store.findWorkerByUser(actor.userId);
  const monday = weekStart(time.value.date);
  const sunday = addDays(monday, 6);
  const [record, [latest]] = await Promise.all([
    worker === null ? null : deps.timesheets.get(worker.id, monday),
    deps.planning.latestRevisions(1),
  ]);
  const planned = (latest?.shifts ?? [])
    .filter(
      (shift) => shift.workerId === worker?.id && shift.date >= monday && shift.date <= sunday,
    )
    .map((shift) => shift.date)
    .sort();
  return ok({
    ...time.value,
    handIn: {
      weekStart: monday,
      lastPlannedDay: planned.at(-1) ?? null,
      state: record?.state ?? 'draft',
    },
  });
}
