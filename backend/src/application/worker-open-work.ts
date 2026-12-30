/**
 * What a worker still has on the sites: running assignments and work orders not finished yet
 * (BC53, ADR 0095 amendment), so the office hands them over when someone leaves. Ending an
 * engagement changes neither. Administrators only; nothing is changed here.
 */
import type { LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { SiteRole } from '../domain/sites';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface WorkerOpenWork {
  /** On active sites, not ended before today. */
  readonly assignments: readonly {
    readonly worksiteId: string;
    readonly siteLabel: string;
    readonly siteRole: SiteRole;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }[];
  /** Assigned or started, whatever the day, the first planned first; at most 200. */
  readonly workOrders: readonly {
    readonly id: string;
    readonly worksiteId: string;
    readonly siteLabel: string;
    readonly title: string;
    readonly plannedOn: LocalDate;
  }[];
}
export interface WorkerOpenWorkDeps extends SiteDeps {
  readonly openWork: { of(workerId: string, today: LocalDate): Promise<WorkerOpenWork> };
}

export async function getWorkerOpenWork(
  deps: WorkerOpenWorkDeps,
  actor: Actor | null,
  workerId: string,
): Promise<Result<WorkerOpenWork>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  if ((await deps.store.getWorker(workerId)) === null) return fail({ kind: 'not-found' });
  return ok(await deps.openWork.of(workerId, await today(deps)));
}
