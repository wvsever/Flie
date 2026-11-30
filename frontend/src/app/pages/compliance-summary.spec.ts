import type { ComplianceEvaluation, SiteCompliance } from '../api/models';
import { byAttention, countStates, groupByProject, lines } from './compliance-summary';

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
});
