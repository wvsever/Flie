import type { ComplianceEvaluation, SiteCompliance } from '../api/models';
import {
  byAttention,
  changedFactKeys,
  countStates,
  groupByProject,
  installationLines,
  lines,
  scopeFacts,
} from './compliance-summary';

const evaluation = (
  obligation: ComplianceEvaluation['obligation'],
  state: ComplianceEvaluation['state'],
): ComplianceEvaluation => ({
  obligation,
  ruleVersion: 1,
  party: 'company',
  state,
  reason: 'threshold-reached',
  nextAction: null,
});

const site = (
  id: string,
  label: string,
  projectId: string | null,
  evaluations: ComplianceEvaluation[],
): SiteCompliance => ({
  worksiteId: id,
  worksiteLabel: label,
  people: [],
  projectId,
  projectLabel: projectId === null ? null : `Project ${projectId}`,
  inputs: {
    declarationId: null,
    declarationVersion: null,
    activity: null,
    amountExclVatCents: null,
    subcontractingLevels: null,
    ciaoStartDate: null,
  },
  evaluations,
  kept: [],
});

describe('compliance summary', () => {
  it('puts unknown first, then required, keeping catalogue order within a state', () => {
    const sorted = byAttention([
      evaluation('attendance-ciaw', 'required'),
      evaluation('attendance-ciao-construction', 'not-applicable'),
      evaluation('attendance-ciao-cleaning', 'unknown'),
      evaluation('declaration-of-works', 'unknown'),
    ]).map((row) => row.obligation);
    expect(sorted).toEqual([
      'attendance-ciao-cleaning',
      'declaration-of-works',
      'attendance-ciaw',
      'attendance-ciao-construction',
    ]);
  });

  it('keeps a mixed project unknown when one of its sites has no declaration', () => {
    const declared = site('s1', 'Harbour', 'p', [
      evaluation('attendance-ciaw', 'required'),
      evaluation('attendance-ciao-construction', 'not-applicable'),
    ]);
    const missing = site('s2', 'Yard', 'p', [
      evaluation('attendance-ciaw', 'unknown'),
      evaluation('attendance-ciao-construction', 'unknown'),
    ]);
    const [project] = groupByProject([missing, declared], new Intl.Collator('en'));
    expect(project?.counts).toEqual({ required: 1, unknown: 2, 'not-applicable': 1 });
    expect(project?.sites.map((s) => s.worksiteLabel)).toEqual(['Harbour', 'Yard']);
    expect(countStates([declared])).toEqual({ required: 1, unknown: 0, 'not-applicable': 1 });
  });

  it('joins obligations that say the same thing into one line, keeping attention order', () => {
    const missing = (obligation: ComplianceEvaluation['obligation']): ComplianceEvaluation => ({
      ...evaluation(obligation, 'unknown'),
      reason: 'activity-unknown',
      nextAction: 'record-declaration',
    });
    const joined = lines([
      evaluation('declaration-of-works', 'required'),
      missing('attendance-ciaw'),
      missing('attendance-ciao-construction'),
      { ...missing('attendance-ciao-cleaning'), nextAction: 'ask-adviser' },
    ]);
    expect(joined.map((line) => [line.state, line.obligations])).toEqual([
      ['unknown', ['attendance-ciaw', 'attendance-ciao-construction']],
      ['unknown', ['attendance-ciao-cleaning']],
      ['required', ['declaration-of-works']],
    ]);
  });

  it('sorts projects by label and puts sites without a project last', () => {
    const groups = groupByProject(
      [site('a', 'A', null, []), site('b', 'B', 'z', []), site('c', 'C', 'b', [])],
      new Intl.Collator('en'),
    );
    expect(groups.map((group) => group.projectId)).toEqual(['b', 'z', null]);
  });

  const base: SiteCompliance['inputs'] = {
    declarationId: 'd1',
    declarationVersion: 1,
    activity: 'construction',
    amountExclVatCents: 75_000_000,
    subcontractingLevels: null,
    ciaoStartDate: null,
    region: null,
    projectId: 'p1',
    contractValueExclVatCents: null,
    contractRole: null,
    projectSubcontractingLevels: null,
  };
  // Echoes the key and its parameters, so the test reads which words were chosen.
  const t = (key: string, params: Readonly<Record<string, string | number>> = {}): string =>
    Object.keys(params).length === 0 ? key : `${key}(${Object.values(params).join(',')})`;
  const money = (cents: number): string => `€${cents / 100}`;

  it('says which site and project facts are not recorded', () => {
    expect(scopeFacts(base, t, money)).toEqual({
      region: 'scope.noRegion',
      project: ['scope.noValue', 'scope.noRole', 'scope.noLevels'],
    });
    // A site without a project says nothing about a project's scope.
    expect(scopeFacts({ ...base, projectId: null }, t, money).project).toEqual([]);
    // A record kept before these facts were read has none of them.
    const { region, projectId, ...older } = base;
    expect([region, projectId]).toEqual([null, 'p1']);
    expect(scopeFacts(older, t, money)).toEqual({ region: 'scope.noRegion', project: [] });
  });

  it('names the recorded facts', () => {
    const facts = scopeFacts(
      {
        ...base,
        region: 'brussels',
        contractValueExclVatCents: 90_000_050,
        contractRole: 'subcontractor',
        projectSubcontractingLevels: 2,
      },
      t,
      money,
    );
    expect(facts).toEqual({
      region: 'scope.region(scope.region.brussels)',
      project: ['scope.value(€900000.5)', 'scope.role.subcontractor', 'scope.levels2'],
    });
  });

  it('names the role and subcontractors from the chain where it marks the company', () => {
    // ADR 0042 amendment of 4 December 2026: the chain decides; the project's levels are not read.
    const facts = scopeFacts(
      {
        ...base,
        contractRole: null,
        projectSubcontractingLevels: 0,
        chainRole: 'main-contractor',
        subcontractors: 'several',
      },
      t,
      money,
    );
    expect(facts.project).toEqual([
      'scope.noValue',
      'scope.role.main-contractor',
      'scope.chain.several',
    ]);
  });

  it('lists what changed since a record was kept, skipping facts it never read', () => {
    expect(changedFactKeys(base, base)).toEqual([]);
    expect(
      changedFactKeys(base, {
        ...base,
        region: 'flanders',
        declarationVersion: 2,
        amountExclVatCents: 1,
        projectSubcontractingLevels: 1,
        contractRole: 'main-contractor',
      }),
    ).toEqual(['scope.changed.declaration', 'scope.changed.region', 'scope.changed.chain']);
    const { region, ...older } = base;
    expect(region).toBeNull();
    expect(changedFactKeys(older, { ...base, region: 'wallonia' })).toEqual([]);
  });

  it('names the prior-notice fact and its change once it was read (ADR 0042)', () => {
    const read = { ...base, subcontractors: 'none' as const, priorNotice: null };
    expect(scopeFacts(read, t, money).project).toEqual([
      'scope.noValue',
      'scope.noRole',
      'scope.noLevels',
      'scope.noPriorNotice',
    ]);
    expect(scopeFacts({ ...read, priorNotice: true }, t, money).project.at(-1)).toBe(
      'scope.priorNotice',
    );
    expect(scopeFacts({ ...read, priorNotice: false }, t, money).project.at(-1)).toBe(
      'scope.noPriorNoticeNeeded',
    );
    expect(changedFactKeys(read, { ...read, priorNotice: true, subcontractors: 'one' })).toEqual([
      'scope.changed.chain',
      'scope.changed.priorNotice',
    ]);
    // A record kept before ADR 0042 did not read them and is not compared on them.
    expect(changedFactKeys(base, { ...read, priorNotice: true })).toEqual([]);
  });
});

describe('installation-wide unknowns (amendment of 4 December 2026)', () => {
  const wide = (
    obligation: ComplianceEvaluation['obligation'],
    reason: string,
    nextAction: ComplianceEvaluation['nextAction'],
  ): ComplianceEvaluation => ({ ...evaluation(obligation, 'unknown'), reason, nextAction });

  it('says each once for every site, and counts a site only for its own facts', () => {
    const own = { ...evaluation('declaration-of-works', 'unknown'), reason: 'activity-unknown' };
    const sites = [
      site('s1', 'Harbour', 'p', [
        wide('attendance-ciaw', 'start-date-unknown', 'configure-ciao-start'),
        wide('attendance-ciao-construction', 'start-date-unknown', 'configure-ciao-start'),
        wide('attendance-ciao-cleaning', 'rule-not-validated', 'ask-adviser'),
        own,
      ]),
      site('s2', 'Yard', 'p', [
        wide('attendance-ciaw', 'start-date-unknown', 'configure-ciao-start'),
        wide('attendance-ciao-cleaning', 'rule-not-validated', 'ask-adviser'),
      ]),
    ];
    expect(
      installationLines(sites).map((line) => [line.reason, line.nextAction, line.obligations]),
    ).toEqual([
      [
        'start-date-unknown',
        'configure-ciao-start',
        ['attendance-ciaw', 'attendance-ciao-construction'],
      ],
      ['rule-not-validated', 'ask-adviser', ['attendance-ciao-cleaning']],
    ]);
    expect(countStates(sites)).toEqual({ required: 0, unknown: 1, 'not-applicable': 0 });
  });
});
