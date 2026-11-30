/**
 * The owner's view of statutory obligations per site for one day (BC1, ADR 0025). The server
 * evaluates the recorded rule versions, because the versions and the site data it reads are
 * the server's; wording and order are the page's work. Administrators see every open site,
 * supervisors only the sites they supervise that day, workers nothing.
 */
import { RULES, evaluateSite, type Evaluation, type RuleVersion } from '../domain/compliance';
import { localDateIn, type LocalDate } from '../domain/dates';
import { declarationOn } from '../domain/declarations';
import { hasPermission } from '../domain/roles';
import { isSelectable } from '../domain/sites';
import type { DeclarationStore } from './declarations';
import type { Actor, Clock } from './identity-ports';
import type { OfficialAttendanceProvider } from './official-attendance-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface ComplianceDeps {
  readonly declarations: Pick<DeclarationStore, 'listOn'>;
  readonly store: Pick<SiteStore, 'listWorksites' | 'listProjects' | 'worksiteIdsForUser'>;
  readonly providers: readonly Pick<OfficialAttendanceProvider, 'id'>[];
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
  readonly ciaoStartDate: LocalDate | null;
}

export interface SiteCompliance {
  readonly worksiteId: string;
  readonly evaluations: readonly Evaluation[];
}

export interface ComplianceOverview {
  readonly date: LocalDate;
  readonly sites: readonly SiteCompliance[];
  /** The recorded rule versions, with their instruments, so the page can show its sources. */
  readonly rules: readonly RuleVersion[];
}

export async function complianceOverview(
  deps: ComplianceDeps,
  actor: Actor | null,
): Promise<Result<ComplianceOverview>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const date = localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
  const visible = admin
    ? null
    : await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor');
  if (visible !== null && visible.length === 0) return ok({ date, sites: [], rules: RULES });
  const [sites, projects, declarations] = await Promise.all([
    visible === null ? deps.store.listWorksites() : deps.store.listWorksites(visible),
    deps.store.listProjects(),
    deps.declarations.listOn(date),
  ]);
  const byProject = new Map(projects.map((project) => [project.id, project]));
  const open = sites.filter((site) =>
    isSelectable(site, site.projectId === null ? null : (byProject.get(site.projectId) ?? null)),
  );
  return ok({
    date,
    rules: RULES,
    sites: open.map((site) => {
      const declaration = declarationOn(
        declarations.filter((d) => d.worksiteId === site.id),
        date,
      );
      return {
        worksiteId: site.id,
        evaluations: evaluateSite({
          date,
          declaration:
            declaration === null
              ? null
              : {
                  activity: declaration.activity,
                  declarationReference: declaration.declarationReference,
                  amountExclVatEur: declaration.amountExclVatCents / 100,
                  subcontractingLevels: declaration.subcontractingLevels,
                },
          ciaoStartDate: deps.ciaoStartDate,
          providerEnabled: (provider) => deps.providers.some((p) => p.id === provider),
        }),
      };
    }),
  });
}
