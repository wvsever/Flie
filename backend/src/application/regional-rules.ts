/**
 * Which rules a site's page shows (BC39, ADR 0093): the federal ones and those of the site's region
 * that the company switched on, on a site in Belgium. The page holds the text; the server answers which ones apply. Advice only:
 * nothing is stored about the site and nothing is refused because of a rule.
 */
import { regionalRulesFor, type RegionalRule } from '../domain/company-choices';
import { localDateIn } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { currentChoices } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDiaryDeps } from './site-diary';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** For administrators, and for a supervisor of the site today; anyone else learns nothing. */
export async function readRegionalRules(
  deps: Pick<SiteDiaryDeps, 'store' | 'choices' | 'clock' | 'companyTimeZone'>,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ rules: readonly RegionalRule[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const today = localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, today, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  const rules =
    site.state === 'active' && site.country === 'BE'
      ? regionalRulesFor(site.region ?? null, await currentChoices(deps.choices))
      : [];
  return ok({ rules });
}
