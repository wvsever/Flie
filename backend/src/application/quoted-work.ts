/**
 * The work a customer accepted, for whoever runs the site (B1, BC69, ADR 0067 amendment).
 *
 * Who: administrators and the supervisors of the site today, while the company chose so
 * (`siteQuotedWork`, off by default). Workers are forbidden and another site is not found.
 *
 * What: per quotation of the site's project, the lines of the newest accepted version: what, how
 * much and whether it is a prevention measure. Never a price, a cost, a tax code or a margin, and
 * nothing of a draft, a sent or a refused version. This is a serialisation of its own on purpose:
 * no quotation route answers a supervisor.
 */
import type { QuotationLine } from '../domain/quotations';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export type QuotedLine = Pick<
  QuotationLine,
  'kind' | 'description' | 'quantityThousandths' | 'unit' | 'prevention'
>;

export interface QuotedWork {
  readonly title: string;
  /** Which version of the quotation this is; above 1, an earlier one was replaced. */
  readonly version: number;
  /** When the office recorded that the customer accepted. */
  readonly acceptedAt: string;
  readonly lines: readonly QuotedLine[];
}

export interface QuotedWorkStore {
  /** The newest accepted version of each quotation of a project, the first accepted first. */
  accepted(projectId: string): Promise<QuotedWork[]>;
}

export interface QuotedWorkDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly quotedWork: QuotedWorkStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function siteQuotedWork(
  deps: QuotedWorkDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly quotations: readonly QuotedWork[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'quotations:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const day = await today(deps);
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  if (site.projectId === null || !(await currentChoices(deps.choices)).siteQuotedWork)
    return ok({ quotations: [] });
  return ok({ quotations: await deps.quotedWork.accepted(site.projectId) });
}
