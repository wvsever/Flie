/**
 * Grouping and counting for the compliance card (BC1, ADR 0025). The server decides each
 * obligation; this only arranges the result for reading. A project is never summarised as
 * clear: its counts keep every unknown visible.
 */
import type {
  ComplianceEvaluation,
  ComplianceNextAction,
  ComplianceState,
  ObligationId,
  SiteCompliance,
} from '../api/models';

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
}

/**
 * Joins a site's obligations that say the same thing, such as every attendance rule waiting for
 * the same missing declaration, in attention order. Counts stay per obligation.
 */
export function lines(evaluations: readonly ComplianceEvaluation[]): ComplianceLine[] {
  const joined = new Map<string, ComplianceLine>();
  for (const row of byAttention(evaluations)) {
    const key = `${row.state}|${row.reason}|${row.nextAction ?? ''}`;
    const line = joined.get(key);
    joined.set(
      key,
      line === undefined
        ? {
            obligations: [row.obligation],
            state: row.state,
            reason: row.reason,
            nextAction: row.nextAction,
          }
        : { ...line, obligations: [...line.obligations, row.obligation] },
    );
  }
  return [...joined.values()];
}

export function countStates(
  sites: readonly SiteCompliance[],
): Readonly<Record<ComplianceState, number>> {
  const counts: Record<ComplianceState, number> = {
    required: 0,
    unknown: 0,
    'not-applicable': 0,
  };
  for (const site of sites) for (const evaluation of site.evaluations) counts[evaluation.state]++;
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
