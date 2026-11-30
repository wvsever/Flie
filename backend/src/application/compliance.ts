/**
 * The owner's compliance overview (BC1, ADR 0025): every obligation of the rule catalogue,
 * evaluated for each active site the actor answers for, from facts the server stores. Nothing
 * from the request body or the browser feeds an evaluation. Wording, grouping, sorting and
 * summaries are the page's work.
 */
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import {
  evaluateAll,
  RULES,
  type Evaluation,
  type Jurisdiction,
  type LegalSource,
  type ObligationId,
  type RuleVersion,
} from '../domain/compliance';
import { declarationOn, type SiteDeclaration } from '../domain/declarations';
import type { OfficialActivity } from '../domain/official-attendance';
import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface ComplianceDeps {
  readonly declarations: { listOn(date: LocalDate): Promise<SiteDeclaration[]> };
  readonly store: Pick<SiteStore, 'listWorksites' | 'listProjects' | 'worksiteIdsForUser'>;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
  readonly ciaoStartDate: LocalDate | null;
  /** The catalogue; tests pass their own versions. */
  readonly rules?: readonly RuleVersion[];
}

/** A rule version as the page shows it, without its decision function. */
export interface RuleSummary {
  readonly obligation: ObligationId;
  readonly version: number;
  readonly jurisdiction: Jurisdiction;
  readonly instruments: readonly LegalSource[];
  readonly register: string;
  readonly validFrom: LocalDate;
  readonly validUntil: LocalDate | null;
  readonly validated: boolean;
}

/** The stored facts an evaluation read, so it can be checked against the declaration. */
export interface ComplianceInputs {
  readonly declarationId: string | null;
  readonly declarationVersion: number | null;
  readonly activity: OfficialActivity | null;
  readonly amountExclVatCents: number | null;
  readonly subcontractingLevels: number | null;
  readonly ciaoStartDate: LocalDate | null;
}

export interface SiteCompliance {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly inputs: ComplianceInputs;
  readonly evaluations: readonly Evaluation[];
}

export interface ComplianceOverview {
  readonly date: LocalDate;
  readonly evaluatedAt: string;
  /** The versions that decided this day, one per obligation that has one. */
  readonly rules: readonly RuleSummary[];
  readonly sites: readonly SiteCompliance[];
}

const summary = (rule: RuleVersion): RuleSummary => ({
  obligation: rule.obligation,
  version: rule.version,
  jurisdiction: rule.jurisdiction,
  instruments: rule.instruments,
  register: rule.register,
  validFrom: rule.validFrom,
  validUntil: rule.validUntil,
  validated: rule.validated,
});

/**
 * Administrators see every active site; supervisors only the sites they supervise on that day.
 * Workers are refused. Evaluated for the company's duties, the owner's view.
 */
export async function complianceOverview(
  deps: ComplianceDeps,
  actor: Actor | null,
  rawDate: string | null,
): Promise<Result<ComplianceOverview>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const now = new Date(deps.clock.now());
  const date = rawDate ?? localDateIn(now, await deps.companyTimeZone());
  if (!isLocalDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const rules = deps.rules ?? RULES;

  const [worksites, projects, declarations, supervised] = await Promise.all([
    deps.store.listWorksites(),
    deps.store.listProjects(),
    deps.declarations.listOn(date),
    admin ? Promise.resolve(null) : deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor'),
  ]);
  const scope = supervised === null ? null : new Set(supervised);
  const projectLabel = new Map(projects.map((project) => [project.id, project.label]));

  const sites: SiteCompliance[] = worksites
    .filter((site) => site.state === 'active' && (scope === null || scope.has(site.id)))
    .map((site) => {
      const declaration = declarationOn(
        declarations.filter((candidate) => candidate.worksiteId === site.id),
        date,
      );
      const inputs: ComplianceInputs = {
        declarationId: declaration?.id ?? null,
        declarationVersion: declaration?.version ?? null,
        activity: declaration?.activity ?? null,
        amountExclVatCents: declaration?.amountExclVatCents ?? null,
        subcontractingLevels: declaration?.subcontractingLevels ?? null,
        ciaoStartDate: deps.ciaoStartDate,
      };
      const evaluations = evaluateAll(
        rules,
        {
          date,
          // Sites record no region yet; a regional rule therefore stays unknown.
          region: null,
          activity: inputs.activity,
          declarationReference: declaration?.declarationReference ?? null,
          amountExclVatEur: declaration === null ? null : declaration.amountExclVatCents / 100,
          subcontractingLevels: inputs.subcontractingLevels,
          ciaoStartDate: deps.ciaoStartDate,
        },
        'company',
      );
      return {
        worksiteId: site.id,
        worksiteLabel: site.label,
        projectId: site.projectId,
        projectLabel: site.projectId === null ? null : (projectLabel.get(site.projectId) ?? null),
        inputs,
        evaluations,
      };
    });

  const deciding = rules.filter(
    (rule) => rule.validFrom <= date && (rule.validUntil === null || date < rule.validUntil),
  );
  return ok({ date, evaluatedAt: now.toISOString(), rules: deciding.map(summary), sites });
}
