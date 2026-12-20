/**
 * Manual or not, per engagement (BC29, ADR 0050 amendment accepted by the owner on 16 December
 * 2026), for wording the PC 124 notes in the browser. Administrators read every engagement; a
 * supervisor reads only those of the workers with an assignment at a site they supervise today,
 * to word the notes on Hours; workers are refused. The company's joint committee for manual
 * workers comes with it, without who recorded it, because the note's wording needs both. Nothing
 * reads either to refuse anything.
 */
import { hasPermission } from '../domain/roles';
import type { LocalDate } from '../domain/dates';
import type { WorkerCategory } from '../domain/sites';
import type { Actor } from './identity-ports';
import type { JointCommitteeStore } from './joint-committees';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface WorkerCategoryDeps extends SiteDeps {
  readonly committees: Pick<JointCommitteeStore, 'list'>;
}

export interface WorkerCategories {
  readonly engagements: readonly {
    readonly workerId: string;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
    readonly workerCategory: WorkerCategory;
  }[];
  /** The company's values for its manual workers, from a date; null: none stated from then. */
  readonly manualCommittee: readonly {
    readonly committee: string | null;
    readonly startsOn: LocalDate;
  }[];
}

/**
 * The workers a supervisor may see for these notes: those with an assignment, past or present, at
 * a site they supervise today. Administrators see everyone (null).
 */
export async function visibleWorkerIds(
  deps: SiteDeps,
  actor: Actor,
): Promise<ReadonlySet<string> | null> {
  if (hasPermission(actor.role, 'workers:manage')) return null;
  const sites = await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
  const crews = await Promise.all(sites.map((site) => deps.store.listAssignmentsForWorksite(site)));
  return new Set(crews.flat().map((assignment) => assignment.workerId));
}

export async function listWorkerCategories(
  deps: WorkerCategoryDeps,
  actor: Actor | null,
): Promise<Result<WorkerCategories>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (
    !hasPermission(actor.role, 'workers:manage') &&
    !hasPermission(actor.role, 'sites:read-supervised')
  )
    return fail({ kind: 'forbidden' });
  const visible = await visibleWorkerIds(deps, actor);
  const [engagements, committees] = await Promise.all([
    visible === null
      ? deps.store.listEngagements()
      : deps.store.crewRecords([...visible]).then((records) => records.engagements),
    deps.committees.list(),
  ]);
  return ok({
    engagements: engagements.map((engagement) => ({
      workerId: engagement.workerId,
      startsOn: engagement.startsOn,
      endsOn: engagement.endsOn,
      workerCategory: engagement.workerCategory ?? 'unknown',
    })),
    manualCommittee: committees
      .filter((value) => value.staffGroup === 'manual')
      .map((value) => ({ committee: value.committee, startsOn: value.startsOn })),
  });
}
