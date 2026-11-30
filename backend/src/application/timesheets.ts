import { isActiveOn, overlaps, startOfLocalDay, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { sessions as toSessions } from '../domain/time';
import {
  addDays,
  checkApproval,
  csvLine,
  isWeekStart,
  revisionOf,
  summarizeWeek,
  type TimesheetState,
  type WeekSummary,
} from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { TimesheetRecord, TimesheetStore } from './time-ports';
import { effectiveTimeline, type TimeDeps } from './time';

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
}

async function workerWeek(
  deps: TimesheetDeps,
  workerId: string,
  monday: LocalDate,
  scope: Scope,
): Promise<WorkerWeek> {
  const timeZone = await deps.companyTimeZone();
  const from = startOfLocalDay(monday, timeZone);
  const to = startOfLocalDay(addDays(monday, 7), timeZone);
  // A day of margin either side so sessions crossing the week boundary are complete.
  const timeline = await effectiveTimeline(
    deps,
    workerId,
    new Date(Date.parse(from) - 86_400_000).toISOString(),
    new Date(Date.parse(to) + 86_400_000).toISOString(),
  );
  const events = timeline.events;
  const links = await deps.time.siteLinksFor(
    events.filter((event) => event.type === 'start').map((event) => event.id),
  );
  const linkFor = new Map(links.map((link) => [link.eventId, link.worksiteId]));
  const all = toSessions(events, deps.clock.now())
    .filter((session) => session.startedAt >= from && session.startedAt < to)
    .map((session) => ({
      ...session,
      worksiteId: session.worksiteId ?? linkFor.get(session.startEventId) ?? null,
    }));
  const visible = scope.all
    ? all
    : all.filter((session) => session.worksiteId !== null && scope.siteIds.has(session.worksiteId));
  return {
    summary: summarizeWeek(visible, monday, timeZone),
    revision: revisionOf(timeline.lastSequence, links.length, timeline.adjustmentCount),
    complete: visible.length === all.length,
  };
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

  const rows: TimesheetRow[] = [];
  for (const worker of candidates) {
    const week_ = await workerWeek(deps, worker.id, week, scope.value);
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
