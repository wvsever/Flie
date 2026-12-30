/**
 * What is still open on a project or a site before the office archives it (BC40, ADR 0216). An
 * archived site leaves the lists and reminders, so what is open there is easily lost. Counts only,
 * for administrators; nothing is refused and nothing is changed.
 */
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

export const OPEN_ENDS = [
  'sites',
  'work-orders',
  'snags',
  'purchase-requests',
  'purchase-orders',
  'tools',
  'receipts',
  'draft-invoices',
  'held-amounts',
  'site-power',
] as const;
export type OpenEnd = (typeof OPEN_ENDS)[number];
export type OpenEndCounts = Readonly<Record<OpenEnd, number>>;

export interface OpenEndDeps extends SiteDeps {
  readonly openEnds: {
    /** On the project and its active sites. */
    ofProject(id: string): Promise<OpenEndCounts>;
    /** On one site; what belongs to the project itself is 0. */
    ofSite(id: string): Promise<OpenEndCounts>;
  };
}
export interface OpenEnds {
  /** Only what is open, in the order of `OPEN_ENDS`. */
  readonly open: readonly { readonly kind: OpenEnd; readonly count: number }[];
}

export async function getOpenEnds(
  deps: OpenEndDeps,
  actor: Actor | null,
  of: 'project' | 'site',
  id: string,
): Promise<Result<OpenEnds>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const found =
    of === 'project' ? await deps.store.getProject(id) : await deps.store.getWorksite(id);
  if (found === null) return fail({ kind: 'not-found' });
  const counts = await (of === 'project' ? deps.openEnds.ofProject(id) : deps.openEnds.ofSite(id));
  return ok({
    open: OPEN_ENDS.flatMap((kind) => (counts[kind] > 0 ? [{ kind, count: counts[kind] }] : [])),
  });
}
