/**
 * The owner's compliance overview (BC1, ADR 0025): every obligation of the rule catalogue,
 * evaluated for each active site the actor answers for, from facts the server stores. Nothing
 * from the request body or the browser feeds an evaluation. Wording, grouping, sorting and
 * summaries are the page's work.
 *
 * An administrator can keep an evaluation as evidence (ADR 0025 amendment): the server
 * evaluates again from stored facts and stores the result with the facts and rule version it
 * used. A kept evaluation never changes; when today's evaluation of that day differs it is
 * shown as stale. A person may record a status on a required one, never Flie or an authority.
 */
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import {
  DEFAULT_COMPLIANCE_POLICY,
  evaluate,
  evaluateAll,
  isStale,
  readReference,
  RULES,
  statusAllowed,
  withoutContractValue,
  type CompliancePolicy,
  type Evaluation,
  type EvaluationInputs,
  type EvidenceStatus,
  type Jurisdiction,
  type LegalSource,
  type ObligationId,
  type RuleVersion,
  type SiteFacts,
} from '../domain/compliance';
import {
  ownRoleIn,
  subcontractorsFromLevels,
  subcontractorsIn,
  type ChainParty,
} from '../domain/chain';
import { DEFAULT_CHOICES, type SubcontractorCounting } from '../domain/company-choices';
import { declarationOn, type SiteDeclaration } from '../domain/declarations';
import { hasPermission } from '../domain/roles';
import { HOME_COUNTRY, type Project, type SiteRole, type Worksite } from '../domain/sites';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

/** A kept evaluation as stored. */
export interface KeptEvaluation {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly evaluation: Evaluation;
  readonly inputs: EvaluationInputs;
  readonly status: EvidenceStatus;
  readonly statusReference: string | null;
  readonly statusBy: string | null;
  readonly statusAt: string | null;
  readonly statusMutationId: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly version: number;
}

/** A kept evaluation as the page reads it, with names and whether it is stale. */
export interface KeptEvaluationView extends KeptEvaluation {
  readonly recordedByName: string;
  readonly statusByName: string | null;
  readonly stale: boolean;
}

export interface EvidenceStore {
  get(id: string): Promise<KeptEvaluation | null>;
  /** Every kept evaluation of a day, with the recording members' current names. */
  listOn(
    date: LocalDate,
  ): Promise<(KeptEvaluation & { recordedByName: string; statusByName: string | null })[]>;
  create(kept: KeptEvaluation): Promise<void>;
  /** False when the version no longer matches. */
  setStatus(
    id: string,
    version: number,
    change: {
      readonly status: EvidenceStatus;
      readonly reference: string | null;
      readonly mutationId: string;
      readonly by: string;
      readonly at: string;
    },
  ): Promise<boolean>;
}

/** The company's compliance choices; null until an administrator saves them. */
export interface CompliancePolicyStore {
  getPolicy(): Promise<CompliancePolicy | null>;
  /** False when the expected version (0 for none saved yet) no longer matches. */
  savePolicy(
    policy: Omit<CompliancePolicy, 'version'>,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
}

export interface ComplianceDeps {
  readonly policy: CompliancePolicyStore;
  readonly declarations: { listOn(date: LocalDate): Promise<SiteDeclaration[]> };
  /** Each project's chain of companies, to count its subcontractors (ADR 0042). */
  readonly chain: { list(projectId: string): Promise<ChainParty[]> };
  readonly evidence: EvidenceStore;
  readonly store: Pick<
    SiteStore,
    | 'listWorksites'
    | 'listProjects'
    | 'getProject'
    | 'worksiteIdsForUser'
    | 'findWorkerByUser'
    | 'listAssignmentsOn'
  >;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
  readonly ciaoStartDate: LocalDate | null;
  /** The catalogue; tests pass their own versions. */
  readonly rules?: readonly RuleVersion[];
  /** The company's choices (ADR 0045); every default when absent. */
  readonly choices?: CompanyChoicesStore;
}

/** The company's counting choice for the declaration of works, the careful reading by default. */
async function countingOf(deps: ComplianceDeps): Promise<SubcontractorCounting> {
  return deps.choices === undefined
    ? DEFAULT_CHOICES.subcontractorCounting
    : (await currentChoices(deps.choices)).subcontractorCounting;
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
export type ComplianceInputs = EvaluationInputs;

/**
 * A person assigned to a site on the day, with the duties the rules give the person on site
 * (ADR 0025 fourth amendment). Read from the site's facts; no fact about the person yet.
 */
export interface PersonOnSite {
  readonly workerId: string;
  readonly workerName: string;
  readonly siteRole: SiteRole;
  readonly evaluations: readonly Evaluation[];
}

export interface SiteCompliance {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /**
   * The site's country (BC28, ADR 0048 amendment of 7 December 2026). The catalogue's rules are
   * written for sites in Belgium: a site elsewhere gets no evaluation, for the company or for the
   * people on it, and the page says so once.
   */
  readonly country: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly inputs: ComplianceInputs;
  readonly evaluations: readonly Evaluation[];
  /** The people assigned to the site that day, supervisors first, and their own duties. */
  readonly people: readonly PersonOnSite[];
  /** Evaluations of this day kept as evidence, newest first. */
  readonly kept: readonly KeptEvaluationView[];
}

export interface ComplianceOverview {
  readonly date: LocalDate;
  readonly evaluatedAt: string;
  /** The versions that decided this day, one per obligation that has one. */
  readonly rules: readonly RuleSummary[];
  readonly sites: readonly SiteCompliance[];
  /**
   * False when the company does not show supervisors the contract value: it is then left out of
   * every input in this overview, the current and the kept ones (ADR 0025 third amendment).
   */
  readonly contractValueShown: boolean;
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

/** The chains of the given projects, by project id; a project without one maps to []. */
async function chainsOf(
  deps: ComplianceDeps,
  projectIds: readonly (string | null)[],
): Promise<ReadonlyMap<string, readonly ChainParty[]>> {
  const ids = [...new Set(projectIds.filter((id): id is string => id !== null))];
  const lists = await Promise.all(ids.map((id) => deps.chain.list(id)));
  return new Map(ids.map((id, index) => [id, lists[index] ?? []]));
}

/** The facts the server stores for one site and day, and the inputs to keep with them. */
function siteFacts(
  deps: ComplianceDeps,
  declarations: readonly SiteDeclaration[],
  site: Worksite,
  project: Project | null,
  chain: readonly ChainParty[],
  date: LocalDate,
  subcontractorCounting: SubcontractorCounting,
): { readonly facts: SiteFacts; readonly inputs: ComplianceInputs } {
  // The chain decides when it records the company; otherwise the project's levels, if any.
  // A recorded chain decides, and one that does not record the company leaves the count
  // unknown; only without any chain do the project's levels speak.
  const subcontractors =
    project === null
      ? null
      : chain.length > 0
        ? subcontractorsIn(chain)
        : subcontractorsFromLevels(project.subcontractingLevels);
  const chainRole = project === null ? null : ownRoleIn(chain);
  // Where the chain records the company, its role there is the company's role: the project's
  // own field is hidden then and not read, so a value left in it is not a conflict (ADR 0042
  // amendment of 4 December 2026). Only without the company in the chain does it speak.
  const contractRole = project === null || chainRole !== null ? null : project.contractRole;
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
    region: site.region,
    projectId: project?.id ?? null,
    contractValueExclVatCents: project?.contractValueExclVatCents ?? null,
    contractRole,
    projectSubcontractingLevels: project?.subcontractingLevels ?? null,
    subcontractors,
    priorNotice: project?.priorNotice ?? null,
    chainRole,
    subcontractorCounting,
  };
  return {
    inputs,
    facts: {
      date,
      // Null until recorded: a regional rule then stays unknown (region-unknown).
      region: site.region,
      activity: inputs.activity,
      declarationReference: declaration?.declarationReference ?? null,
      amountExclVatEur: declaration === null ? null : declaration.amountExclVatCents / 100,
      subcontractingLevels: inputs.subcontractingLevels,
      ciaoStartDate: deps.ciaoStartDate,
      contractValueExclVatEur:
        project === null || project.contractValueExclVatCents === null
          ? null
          : project.contractValueExclVatCents / 100,
      contractRole,
      projectSubcontractingLevels: project?.subcontractingLevels ?? null,
      subcontractors,
      priorNotice: inputs.priorNotice ?? null,
      chainRole,
      subcontractorCounting,
    },
  };
}

function reader(actor: Actor | null): Result<{ readonly admin: boolean; readonly actor: Actor }> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  return ok({ admin, actor });
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

async function todayIn(deps: ComplianceDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

/**
 * Administrators see every active site; supervisors only the sites they supervise on that day.
 * Workers are refused. Evaluated for the company's duties, the owner's view.
 */
export async function complianceOverview(
  deps: ComplianceDeps,
  actor: Actor | null,
  rawDate: string | null,
): Promise<Result<ComplianceOverview>> {
  const allowed = reader(actor);
  if (!allowed.ok) return allowed;
  const { admin } = allowed.value;
  const now = new Date(deps.clock.now());
  const date = rawDate ?? (await todayIn(deps));
  if (!isLocalDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const rules = deps.rules ?? RULES;

  const [worksites, projects, declarations, kept, assignments, supervised, policy, counting] =
    await Promise.all([
      deps.store.listWorksites(),
      deps.store.listProjects(),
      deps.declarations.listOn(date),
      deps.evidence.listOn(date),
      deps.store.listAssignmentsOn(date),
      admin
        ? Promise.resolve(null)
        : deps.store.worksiteIdsForUser(allowed.value.actor.userId, date, 'supervisor'),
      admin ? Promise.resolve(null) : deps.policy.getPolicy(),
      countingOf(deps),
    ]);
  // Staleness is decided on the full facts; only what is shown is trimmed afterwards.
  const contractValueShown =
    admin || (policy ?? DEFAULT_COMPLIANCE_POLICY).supervisorsSeeContractValue;
  const shown = (inputs: EvaluationInputs): EvaluationInputs =>
    contractValueShown ? inputs : withoutContractValue(inputs);
  const scope = supervised === null ? null : new Set(supervised);
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const projectOf = (site: Worksite): Project | null =>
    site.projectId === null ? null : (projectById.get(site.projectId) ?? null);

  const visible = worksites.filter(
    (site) => site.state === 'active' && (scope === null || scope.has(site.id)),
  );
  const chains = await chainsOf(
    deps,
    visible.map((site) => projectOf(site)?.id ?? null),
  );
  const sites: SiteCompliance[] = visible.map((site) => {
    const project = projectOf(site);
    const chain = project === null ? [] : (chains.get(project.id) ?? []);
    const { facts, inputs } = siteFacts(deps, declarations, site, project, chain, date, counting);
    const belgian = site.country === HOME_COUNTRY;
    const evaluations = belgian ? evaluateAll(rules, facts, 'company') : [];
    const people = assignments
      .filter((assignment) => assignment.worksiteId === site.id)
      .map((assignment) => ({
        workerId: assignment.workerId,
        workerName: assignment.workerName,
        siteRole: assignment.siteRole,
        evaluations: belgian ? evaluateAll(rules, facts, 'person-on-site') : [],
      }));
    const current = new Map(evaluations.map((evaluation) => [evaluation.obligation, evaluation]));
    return {
      worksiteId: site.id,
      worksiteLabel: site.label,
      country: site.country,
      projectId: site.projectId,
      projectLabel: project?.label ?? null,
      inputs: shown(inputs),
      evaluations,
      people,
      kept: kept
        .filter((row) => row.worksiteId === site.id)
        .sort((a, b) => (a.recordedAt < b.recordedAt ? 1 : a.recordedAt > b.recordedAt ? -1 : 0))
        .map((row) => {
          const now = current.get(row.evaluation.obligation);
          return {
            ...row,
            inputs: shown(row.inputs),
            stale: now === undefined || isStale(row, { inputs, evaluation: now }),
          };
        }),
    };
  });

  const deciding = rules.filter(
    (rule) => rule.validFrom <= date && (rule.validUntil === null || date < rule.validUntil),
  );
  return ok({
    date,
    evaluatedAt: now.toISOString(),
    rules: deciding.map(summary),
    sites,
    contractValueShown,
  });
}

/** One site the caller is assigned to today, with only their own duties there. */
export interface MyDutiesSite {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly siteRole: SiteRole;
  readonly evaluations: readonly Evaluation[];
}

export interface MyDuties {
  readonly date: LocalDate;
  readonly evaluatedAt: string;
  /** The versions that decided today, with their sources. */
  readonly rules: readonly RuleSummary[];
  readonly sites: readonly MyDutiesSite[];
}

/**
 * The caller's own duties as a person on site, today in the company's time zone and no other
 * day (ADR 0025 fourth amendment). Any signed-in member may ask; only their own worker's
 * assignments are read, and the answer holds no site facts, kept record or other person. A
 * member without a worker, or an inactive one, gets no sites.
 */
export async function myDuties(
  deps: ComplianceDeps,
  actor: Actor | null,
): Promise<Result<MyDuties>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const now = new Date(deps.clock.now());
  const date = await todayIn(deps);
  const rules = deps.rules ?? RULES;
  const deciding = rules
    .filter(
      (rule) => rule.validFrom <= date && (rule.validUntil === null || date < rule.validUntil),
    )
    .map(summary);
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null || !worker.active)
    return ok({ date, evaluatedAt: now.toISOString(), rules: deciding, sites: [] });

  const assignments = await deps.store.listAssignmentsOn(date, worker.id);
  const ids = [...new Set(assignments.map((assignment) => assignment.worksiteId))];
  const [worksites, projects, declarations] =
    ids.length === 0
      ? [[], [], []]
      : await Promise.all([
          deps.store.listWorksites(ids),
          deps.store.listProjects(),
          deps.declarations.listOn(date),
        ]);
  const siteById = new Map(worksites.map((site) => [site.id, site]));
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const counting = await countingOf(deps);
  const sites: MyDutiesSite[] = [];
  for (const assignment of assignments) {
    const site = siteById.get(assignment.worksiteId);
    // Defence in depth: the query already names only this worker.
    if (site === undefined || site.state !== 'active' || assignment.workerId !== worker.id)
      continue;
    const project = site.projectId === null ? null : (projectById.get(site.projectId) ?? null);
    // No rule gives a person on site a duty that reads the chain, so it is not read here.
    const { facts } = siteFacts(deps, declarations, site, project, [], date, counting);
    sites.push({
      worksiteId: site.id,
      worksiteLabel: site.label,
      siteRole: assignment.siteRole,
      // BC28, ADR 0048 amendment: the catalogue's rules are for sites in Belgium.
      evaluations: site.country === HOME_COUNTRY ? evaluateAll(rules, facts, 'person-on-site') : [],
    });
  }
  return ok({ date, evaluatedAt: now.toISOString(), rules: deciding, sites });
}

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/**
 * Keeps today's or an earlier day's evaluation of one obligation at one site. The id is
 * chosen by the browser: the same request again returns the stored evaluation, a different
 * one under the same id is refused. The server evaluates; the body names only what to keep.
 */
export async function keepEvaluation(
  deps: ComplianceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly kept: KeptEvaluation; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const { id, worksiteId, date, obligation } = body;
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  if (typeof worksiteId !== 'string')
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'required' });
  if (!isLocalDate(date)) return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const rules = deps.rules ?? RULES;
  if (typeof obligation !== 'string' || !rules.some((rule) => rule.obligation === obligation))
    return fail({ kind: 'invalid', field: 'obligation', reason: 'unknown-obligation' });

  const existing = await deps.evidence.get(id);
  if (existing !== null) {
    return existing.worksiteId === worksiteId &&
      existing.date === date &&
      existing.evaluation.obligation === obligation &&
      existing.recordedBy === allowed.value.userId
      ? ok({ kept: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  // A day that has not happened yet has no evidence to keep.
  if (date > (await todayIn(deps)))
    return fail({ kind: 'invalid', field: 'date', reason: 'future' });
  const [site] = await deps.store.listWorksites([worksiteId]);
  if (site === undefined) return fail({ kind: 'not-found' });
  // BC28, ADR 0048 amendment: no Belgian rule is evaluated for a site abroad, so none is kept.
  if (site.country !== HOME_COUNTRY)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'outside-belgium' });

  const project = site.projectId === null ? null : await deps.store.getProject(site.projectId);
  const { facts, inputs } = siteFacts(
    deps,
    await deps.declarations.listOn(date),
    site,
    project,
    project === null ? [] : await deps.chain.list(project.id),
    date,
    await countingOf(deps),
  );
  const now = new Date(deps.clock.now()).toISOString();
  const kept: KeptEvaluation = {
    id,
    worksiteId: site.id,
    date,
    evaluation: evaluate(rules, obligation as ObligationId, facts, 'company'),
    inputs,
    status: 'pending',
    statusReference: null,
    statusBy: null,
    statusAt: null,
    statusMutationId: null,
    recordedBy: allowed.value.userId,
    recordedAt: now,
    version: 1,
  };
  await deps.evidence.create(kept);
  return ok({ kept, replayed: false });
}

/**
 * Records what a person learned about a required obligation: confirmed, remarks or refused,
 * with an optional reference. Flie records who said so and when, never that an authority did.
 */
export async function recordEvidenceStatus(
  deps: ComplianceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly kept: KeptEvaluation; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const { mutationId, version, status } = body;
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (status !== 'confirmed' && status !== 'remarks' && status !== 'refused')
    return fail({ kind: 'invalid', field: 'status', reason: 'unknown-status' });
  const read = readReference(body['reference']);
  if (!read.valid) return fail({ kind: 'invalid', field: 'reference', reason: 'format' });
  const reference = read.reference;

  const kept = await deps.evidence.get(id);
  if (kept === null) return fail({ kind: 'not-found' });
  if (kept.statusMutationId === mutationId) {
    return kept.status === status && kept.statusReference === reference
      ? ok({ kept, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (kept.evaluation.state !== 'required')
    return fail({ kind: 'conflict', reason: 'not-required' });
  if (kept.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  if (!statusAllowed(kept.status, status))
    return fail({ kind: 'conflict', reason: 'status-not-allowed' });
  const at = new Date(deps.clock.now()).toISOString();
  const change = { status, reference, mutationId, by: allowed.value.userId, at } as const;
  if (!(await deps.evidence.setStatus(id, version, change)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({
    kept: {
      ...kept,
      status,
      statusReference: reference,
      statusBy: change.by,
      statusAt: at,
      statusMutationId: mutationId,
      version: version + 1,
    },
    replayed: false,
  });
}

/** The company's compliance choices, for administrators; the defaults until one is saved. */
export async function getCompliancePolicy(
  deps: Pick<ComplianceDeps, 'policy'>,
  actor: Actor | null,
): Promise<Result<CompliancePolicy>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  return ok((await deps.policy.getPolicy()) ?? DEFAULT_COMPLIANCE_POLICY);
}

/** Saves both choices at once against the version read; an older version is refused. */
export async function updateCompliancePolicy(
  deps: Pick<ComplianceDeps, 'policy' | 'clock'>,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<CompliancePolicy>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const { supervisorsSeeContractValue, exportIncludesEvidence, version } = body;
  if (typeof supervisorsSeeContractValue !== 'boolean')
    return fail({ kind: 'invalid', field: 'supervisorsSeeContractValue', reason: 'boolean' });
  if (typeof exportIncludesEvidence !== 'boolean')
    return fail({ kind: 'invalid', field: 'exportIncludesEvidence', reason: 'boolean' });
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const saved = await deps.policy.savePolicy(
    { supervisorsSeeContractValue, exportIncludesEvidence },
    version,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  if (!saved) return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ supervisorsSeeContractValue, exportIncludesEvidence, version: version + 1 });
}
