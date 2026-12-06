/**
 * Grouping and counting for the compliance card (BC1, ADR 0025). The server decides each
 * obligation; this only arranges the result for reading. A project is never summarised as
 * clear: its counts keep every unknown visible.
 */
import type {
  ComplianceEvaluation,
  ComplianceNextAction,
  ComplianceState,
  ComplianceTiming,
  ContractRole,
  ObligationId,
  SiteCompliance,
  SiteRegion,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';

export interface ProjectCompliance {
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly sites: readonly SiteCompliance[];
  readonly counts: Readonly<Record<ComplianceState, number>>;
}

const ORDER: Readonly<Record<ComplianceState, number>> = {
  unknown: 0,
  required: 1,
  'not-applicable': 2,
};

/** Unknown first, then required, then not applicable; otherwise in catalogue order. */
export function byAttention(evaluations: readonly ComplianceEvaluation[]): ComplianceEvaluation[] {
  return evaluations
    .map((evaluation, index) => ({ evaluation, index }))
    .sort((a, b) => ORDER[a.evaluation.state] - ORDER[b.evaluation.state] || a.index - b.index)
    .map(({ evaluation }) => evaluation);
}

/** Obligations of one site that share a state, reason and next action, read as one line. */
export interface ComplianceLine {
  readonly obligations: readonly ObligationId[];
  readonly state: ComplianceState;
  readonly reason: string;
  readonly nextAction: ComplianceNextAction | null;
  /** When the line's duty is due, where the rule records it. */
  readonly timing: ComplianceTiming | null;
}

/**
 * Joins a site's obligations that say the same thing, such as every attendance rule waiting for
 * the same missing declaration, in attention order. Counts stay per obligation.
 */
export function lines(evaluations: readonly ComplianceEvaluation[]): ComplianceLine[] {
  const joined = new Map<string, ComplianceLine>();
  for (const row of byAttention(evaluations)) {
    const key = `${row.state}|${row.reason}|${row.nextAction ?? ''}|${row.timing ?? ''}`;
    const line = joined.get(key);
    joined.set(
      key,
      line === undefined
        ? {
            obligations: [row.obligation],
            state: row.state,
            reason: row.reason,
            nextAction: row.nextAction,
            timing: row.timing ?? null,
          }
        : { ...line, obligations: [...line.obligations, row.obligation] },
    );
  }
  return [...joined.values()];
}

/** Counts per state of the sites' own evaluations, without the installation-wide unknowns. */
export function countStates(
  sites: readonly SiteCompliance[],
): Readonly<Record<ComplianceState, number>> {
  const counts: Record<ComplianceState, number> = {
    required: 0,
    unknown: 0,
    'not-applicable': 0,
  };
  // The installation-wide unknowns are said once on the page, not counted per site.
  for (const site of sites)
    for (const evaluation of siteOwn(site.evaluations)) counts[evaluation.state]++;
  return counts;
}

/** Sites grouped by project, projects by label and sites without a project last. */
export function groupByProject(
  sites: readonly SiteCompliance[],
  collator: Intl.Collator,
): ProjectCompliance[] {
  const groups = new Map<string | null, SiteCompliance[]>();
  for (const site of sites) {
    const list = groups.get(site.projectId) ?? [];
    list.push(site);
    groups.set(site.projectId, list);
  }
  return [...groups.entries()]
    .map(([projectId, members]) => ({
      projectId,
      projectLabel: members[0]?.projectLabel ?? null,
      sites: [...members].sort((a, b) => collator.compare(a.worksiteLabel, b.worksiteLabel)),
      counts: countStates(members),
    }))
    .sort((a, b) => {
      if (a.projectId === null) return 1;
      if (b.projectId === null) return -1;
      return collator.compare(a.projectLabel ?? '', b.projectLabel ?? '');
    });
}

type Inputs = SiteCompliance['inputs'];

/** Words for a message key in the reader's language (I18n.t). */
export type Translate = (
  key: MessageKey,
  params?: Readonly<Record<string, string | number>>,
) => string;

/** The site and project facts an evaluation read, worded. */
export interface ScopeFacts {
  readonly region: string;
  /** Empty when the site has no project, whose scope there is then nothing to say about. */
  readonly project: readonly string[];
}

/**
 * The site and project facts an evaluation read (ADR 0025, second amendment), each named, or
 * said to be not recorded, so a reader sees what a missing fact keeps unknown. The amount is
 * formatted by the caller's locale. When the company does not show the reader the contract
 * value, the server leaves it out and this says so rather than calling it not recorded.
 */
export function scopeFacts(
  inputs: Inputs,
  t: Translate,
  money: (cents: number) => string,
  valueShown = true,
): ScopeFacts {
  const region =
    inputs.region === undefined || inputs.region === null
      ? t('scope.noRegion')
      : t('scope.region', { region: t(regionKey(inputs.region)) });
  if (inputs.projectId === undefined || inputs.projectId === null) return { region, project: [] };
  const value = inputs.contractValueExclVatCents ?? null;
  // Where the chain marks the company, it decides the role and the subcontractors, as on the
  // server (ADR 0042 amendment of 4 December 2026); the project's own fields are not read then.
  const chainRole = inputs.chainRole ?? null;
  const fromChain = chainRole !== null && chainRole !== 'client';
  const role = fromChain ? chainRole : (inputs.contractRole ?? null);
  const levels = inputs.projectSubcontractingLevels ?? null;
  const subcontractors = inputs.subcontractors ?? null;
  return {
    region,
    project: [
      !valueShown
        ? t('scope.valueHidden')
        : value === null
          ? t('scope.noValue')
          : t('scope.value', { amount: money(value) }),
      t(role === null ? 'scope.noRole' : roleKey(role)),
      fromChain
        ? t(subcontractors === null ? 'scope.noLevels' : `scope.chain.${subcontractors}`)
        : t(levels === null ? 'scope.noLevels' : chainKey(levels)),
      // Absent from a record kept before ADR 0042, which did not read it.
      ...(inputs.priorNotice === undefined
        ? []
        : [
            t(
              inputs.priorNotice === null
                ? 'scope.noPriorNotice'
                : inputs.priorNotice
                  ? 'scope.priorNotice'
                  : 'scope.noPriorNoticeNeeded',
            ),
          ]),
    ],
  };
}

/** The levels below the company, worded to read inside a sentence. */
function chainKey(levels: number): MessageKey {
  return levels <= 0 ? 'scope.levels0' : levels === 1 ? 'scope.levels1' : 'scope.levels2';
}

/** The message key of a region's name. */
export function regionKey(region: SiteRegion): MessageKey {
  return `scope.region.${region}` as MessageKey;
}

export function roleKey(role: ContractRole): MessageKey {
  return `scope.role.${role}` as MessageKey;
}

export function levelsKey(levels: number): MessageKey {
  return levels <= 0
    ? 'declarations.levels0'
    : levels === 1
      ? 'declarations.levels1'
      : 'declarations.levels2';
}

/** The facts the reader sees as changed on a stale record: the server's comparison, worded. */
const FACT_KEYS: Readonly<Record<keyof Inputs, MessageKey>> = {
  declarationId: 'scope.changed.declaration',
  declarationVersion: 'scope.changed.declaration',
  activity: 'scope.changed.declaration',
  amountExclVatCents: 'scope.changed.declaration',
  subcontractingLevels: 'scope.changed.declaration',
  ciaoStartDate: 'scope.changed.ciaoStart',
  region: 'scope.changed.region',
  projectId: 'scope.changed.project',
  contractValueExclVatCents: 'scope.changed.value',
  contractRole: 'scope.changed.chain',
  projectSubcontractingLevels: 'scope.changed.chain',
  subcontractors: 'scope.changed.chain',
  priorNotice: 'scope.changed.priorNotice',
  chainRole: 'scope.changed.chain',
  subcontractorCounting: 'scope.changed.counting',
};

/**
 * Which facts differ between a kept record and the day's evaluation, as message keys without
 * repeats. A fact absent from an older record was not read then and is not compared, as on
 * the server; a stale record whose facts all match changed by its rule or result.
 */
export function changedFactKeys(kept: Inputs, current: Inputs): MessageKey[] {
  const keys = (Object.keys(FACT_KEYS) as (keyof Inputs)[])
    .filter((key) => kept[key] !== undefined && kept[key] !== current[key])
    .map((key) => FACT_KEYS[key]);
  return [...new Set(keys)];
}

/**
 * One person's duties at one site, as the page words them (ADR 0025 fourth amendment): what the
 * rules ask them to do, and the obligations that cannot be settled yet. Not applicable is left
 * out; unknown is never folded into "nothing to do".
 */
export interface PersonDuties {
  readonly actions: readonly ComplianceNextAction[];
  readonly unknown: readonly ObligationId[];
}

export function personDuties(evaluations: readonly ComplianceEvaluation[]): PersonDuties {
  const actions: ComplianceNextAction[] = [];
  const unknown: ObligationId[] = [];
  for (const row of evaluations) {
    if (row.state === 'required' && row.nextAction !== null && !actions.includes(row.nextAction))
      actions.push(row.nextAction);
    if (row.state === 'unknown') unknown.push(row.obligation);
  }
  return { actions, unknown };
}

/**
 * Reasons an obligation is unknown that come from the installation, not from the site (ADR 0025
 * amendment of 4 December 2026): a rule or period the project has not validated, or the CIaO
 * start date nobody set. They read the same on every site and every day, so the pages say them
 * once, with their next step, and count a site only for what the site's own facts leave open.
 */
const INSTALLATION_REASONS: readonly string[] = [
  'start-date-unknown',
  'rule-not-validated',
  'period-not-validated',
];

export const installationWide = (row: Pick<ComplianceEvaluation, 'state' | 'reason'>): boolean =>
  row.state === 'unknown' && INSTALLATION_REASONS.includes(row.reason);

/** A site's evaluations without the installation-wide unknowns, which are said once. */
export function siteOwn(evaluations: readonly ComplianceEvaluation[]): ComplianceEvaluation[] {
  return evaluations.filter((row) => !installationWide(row));
}

/** The installation-wide unknowns of every site, each obligation once, one line per reason. */
export function installationLines(sites: readonly SiteCompliance[]): ComplianceLine[] {
  const seen = new Map<string, ComplianceEvaluation>();
  for (const site of sites)
    for (const row of site.evaluations)
      if (installationWide(row)) seen.set(`${row.obligation}|${row.reason}`, row);
  return lines([...seen.values()]);
}
