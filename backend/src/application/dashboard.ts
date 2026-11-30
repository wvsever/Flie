import { isActiveOn } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { stateAfterLast, type TimeEvent } from '../domain/time';
import { addDays, weekStart } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import type { TimesheetDeps } from './timesheets';
import type { WorkOrderDeps } from './work-orders';

export type DashboardDeps = TimesheetDeps & WorkOrderDeps;

export interface WorkingNow {
  readonly workerId: string;
  readonly workerName: string;
  readonly state: 'working' | 'on-break';
  readonly since: string;
  readonly worksiteId: string | null;
  readonly worksiteLabel: string | null;
}

export interface PendingStart {
  readonly workerId: string;
  readonly workerName: string;
  readonly startedAt: string;
}

export interface AwaitingApproval {
  readonly workerId: string;
  readonly workerName: string;
  readonly week: string;
}

export interface AwaitingAcceptance {
  readonly id: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly assigneeName: string | null;
}

/** Figures for the people and sites the actor is responsible for, all as of one instant. */
export interface Dashboard {
  readonly asOf: string;
  readonly workingNow: WorkingNow[];
  /** Starts in the last seven days whose site is still unknown. */
  readonly pendingSites: PendingStart[];
  /** Weeks handed in, this week and last, waiting for approval. */
  readonly awaitingApproval: AwaitingApproval[];
  /** Completed work orders waiting for acceptance. */
  readonly awaitingAcceptance: AwaitingAcceptance[];
}

/** Administrators see everyone; supervisors the crews and work at sites they supervise today. */
export async function dashboard(
  deps: DashboardDeps,
  actor: Actor | null,
): Promise<Result<Dashboard>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });

  const now = new Date(deps.clock.now()).toISOString();
  const date = await today(deps);
  const [workers, sites] = await Promise.all([
    deps.store.listWorkers(),
    deps.store.listWorksites(),
  ]);
  const siteLabel = new Map(sites.map((site) => [site.id, site.label]));

  // Scope: which sites and which workers the actor answers for today.
  let siteIds: ReadonlySet<string> | null = null;
  let crew: ReadonlySet<string> | null = null;
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor');
    siteIds = new Set(supervised);
    const members = new Set<string>();
    for (const siteId of supervised) {
      for (const a of await deps.store.listAssignmentsForWorksite(siteId)) {
        if (isActiveOn(a, date)) members.add(a.workerId);
      }
    }
    crew = members;
  }
  const inScope = workers.filter(
    (worker) => worker.active && (crew === null || crew.has(worker.id)),
  );
  const siteVisible = (id: string | null): boolean =>
    siteIds === null || (id !== null && siteIds.has(id));

  const monday = weekStart(date);
  // A rolling seven days, so an unlinked start just before Monday midnight does not drop off.
  const pendingFrom = new Date(Date.parse(now) - 7 * 86_400_000).toISOString();
  const workingNow: WorkingNow[] = [];
  const pendingSites: PendingStart[] = [];
  // Whole-crew reads, so the number of D1 calls stays the same as the crew grows.
  const scoped = new Set(inScope.map((worker) => worker.id));
  const [latest, recent] = await Promise.all([
    deps.time.latestEventsForAll(),
    deps.time.startsWithoutSiteBetweenForAll(pendingFrom, now),
  ]);
  const lastEvent = new Map<string, TimeEvent>();
  const lastStart = new Map<string, TimeEvent>();
  for (const event of latest) {
    // Ordered by sequence within each worker, so later rows replace earlier ones.
    lastEvent.set(event.workerId, event);
    if (event.type === 'start') lastStart.set(event.workerId, event);
  }
  const unlinkedStarts = recent.filter((event) => scoped.has(event.workerId));
  const openStarts = inScope.flatMap((worker) => {
    const start = lastStart.get(worker.id);
    return stateAfterLast(lastEvent.get(worker.id)?.type ?? null) !== 'off' &&
      start !== undefined &&
      start.worksiteId === null
      ? [start.id]
      : [];
  });
  const linkedSite = new Map(
    (
      await deps.time.siteLinksFor([
        ...new Set([...openStarts, ...unlinkedStarts.map((event) => event.id)]),
      ])
    ).map((link) => [link.eventId, link.worksiteId]),
  );

  for (const worker of inScope) {
    const state = stateAfterLast(lastEvent.get(worker.id)?.type ?? null);
    const start = lastStart.get(worker.id);
    if (state !== 'off' && start !== undefined) {
      const worksiteId = start.worksiteId ?? linkedSite.get(start.id) ?? null;
      // A supervisor sees a pending site for their crew, but not time at another supervisor's site.
      if (worksiteId === null || siteVisible(worksiteId)) {
        workingNow.push({
          workerId: worker.id,
          workerName: worker.displayName,
          state,
          since: start.occurredAt,
          worksiteId,
          worksiteLabel: worksiteId === null ? null : (siteLabel.get(worksiteId) ?? null),
        });
      }
    }
  }
  const names = new Map(inScope.map((worker) => [worker.id, worker.displayName]));
  for (const event of unlinkedStarts) {
    if (!linkedSite.has(event.id))
      pendingSites.push({
        workerId: event.workerId,
        workerName: names.get(event.workerId) ?? '',
        startedAt: event.occurredAt,
      });
  }

  const awaitingApproval: AwaitingApproval[] = [];
  for (const week of [addDays(monday, -7), monday]) {
    for (const record of await deps.timesheets.listWeek(week)) {
      const name = names.get(record.workerId);
      if (record.state === 'submitted' && name !== undefined)
        awaitingApproval.push({ workerId: record.workerId, workerName: name, week });
    }
  }

  const awaitingAcceptance = (await deps.workOrders.listByState('completed'))
    .filter((order) => siteVisible(order.worksiteId))
    .map((order) => ({
      id: order.id,
      title: order.title,
      worksiteId: order.worksiteId,
      worksiteLabel: order.worksiteLabel,
      assigneeName: order.assigneeName,
    }));

  const byName = <T extends { workerName: string }>(a: T, b: T): number =>
    a.workerName.localeCompare(b.workerName);
  return ok({
    asOf: now,
    workingNow: workingNow.sort(byName),
    pendingSites: pendingSites.sort(byName),
    awaitingApproval: awaitingApproval.sort(byName),
    awaitingAcceptance,
  });
}
