import { describe, expect, it } from 'vitest';
import {
  changedFacts,
  evaluate,
  isStale,
  RULES,
  versionOn,
  type EvaluationInputs,
  type SiteFacts,
  type Subcontractors,
} from '../../src/domain/compliance';
import {
  ownRoleIn,
  subcontractorsFromLevels,
  subcontractorsIn,
  type ChainParty,
} from '../../src/domain/chain';

// ADR 0042: the declaration of works, art. 30bis of the Act of 27 June 1969 and art. 31 of the
// royal decree of 27 December 2007 as amended from 1 January 2014. Synthetic facts only.

// A day version 2 decides; version 3 (ADR 0045) is tested below.
const DAY = '2026-12-05';
const base: SiteFacts = {
  date: DAY,
  region: 'flanders',
  activity: 'construction',
  declarationReference: null,
  amountExclVatEur: null,
  subcontractingLevels: null,
  ciaoStartDate: null,
  contractValueExclVatEur: 10_000,
  contractRole: 'main-contractor',
  projectSubcontractingLevels: null,
  subcontractors: 'none',
  priorNotice: false,
  chainRole: null,
};
const company = (facts: Partial<SiteFacts>) =>
  evaluate(RULES, 'declaration-of-works', { ...base, ...facts }, 'company');

describe('version 2 of the declaration of works', () => {
  it('starts the day it shipped and does not reach back', () => {
    expect(versionOn(RULES, 'declaration-of-works', '2026-12-02')?.version).toBe(1);
    expect(versionOn(RULES, 'declaration-of-works', '2026-12-03')?.version).toBe(2);
    expect(company({ date: '2026-12-02', contractValueExclVatEur: 1_000_000 })).toMatchObject({
      ruleVersion: 1,
      state: 'unknown',
      reason: 'rule-not-validated',
    });
    const v2 = versionOn(RULES, 'declaration-of-works', DAY);
    expect(v2?.validated).toBe(true);
    expect(v2?.instruments.map((source) => source.citation).join(' ')).toMatch(/30bis.*art\. 31/);
  });

  // "Lager dan": exactly €30,000 or €5,000 is required.
  const table: [number, Subcontractors, string][] = [
    [4_999.99, 'none', 'not-applicable'],
    [5_000, 'none', 'not-applicable'],
    [29_999.99, 'none', 'not-applicable'],
    [30_000, 'none', 'required'],
    [4_999.99, 'one', 'not-applicable'],
    [5_000, 'one', 'required'],
    [29_999.99, 'one', 'required'],
    [30_000, 'one', 'required'],
    [4_999.99, 'several', 'required'],
    [5_000, 'several', 'required'],
    [29_999.99, 'several', 'required'],
    [30_000, 'several', 'required'],
  ];
  it.each(table)('€%s with %s subcontractor(s) is %s', (value, subcontractors, expected) => {
    expect(company({ contractValueExclVatEur: value, subcontractors }).state).toBe(expected);
  });

  it('gives the main contractor its duty, due before the works start', () => {
    expect(company({ contractValueExclVatEur: 30_000 })).toEqual({
      obligation: 'declaration-of-works',
      ruleVersion: 2,
      party: 'company',
      state: 'required',
      reason: 'threshold-reached',
      nextAction: 'declare-works-before-start',
      timing: 'before-works-start',
    });
    expect(company({ subcontractors: 'several', contractValueExclVatEur: null })).toMatchObject({
      state: 'required',
      reason: 'several-subcontractors',
    });
  });

  it('leaves works needing a prior notice unknown below the amounts, and unrecorded too', () => {
    // The saved texts do not settle whether a prior notice ends the exemption for construction
    // works (owner's decision, 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4).
    const notice = company({ priorNotice: true });
    expect(notice).toMatchObject({
      state: 'unknown',
      reason: 'prior-notice-works',
      nextAction: 'ask-adviser',
    });
    expect(notice).not.toHaveProperty('timing');
    expect(company({ priorNotice: true, activity: 'ready-mixed-concrete' })).toMatchObject({
      state: 'unknown',
      reason: 'prior-notice-works',
    });
    expect(company({ priorNotice: null })).toMatchObject({
      state: 'unknown',
      reason: 'prior-notice-unknown',
      nextAction: 'record-contract-and-chain',
    });
    expect(company({ priorNotice: false })).toMatchObject({
      state: 'not-applicable',
      reason: 'below-declaration-threshold',
      nextAction: null,
    });
    // Above the threshold the prior notice does not matter.
    expect(company({ priorNotice: null, contractValueExclVatEur: 30_000 }).state).toBe('required');
  });

  it('keeps one direct subcontractor with its own unknown below €5,000 only', () => {
    expect(company({ subcontractors: 'unclear', contractValueExclVatEur: 4_999.99 })).toMatchObject(
      { state: 'unknown', reason: 'subcontractor-count-unclear', nextAction: 'ask-adviser' },
    );
    expect(company({ subcontractors: 'unclear', contractValueExclVatEur: 5_000 }).state).toBe(
      'required',
    );
  });

  it('stays unknown for a missing role, value or count, with the fact to record', () => {
    expect(company({ contractRole: null })).toMatchObject({
      state: 'unknown',
      reason: 'contract-role-unknown',
      nextAction: 'record-contract-and-chain',
    });
    expect(company({ contractValueExclVatEur: null })).toMatchObject({
      state: 'unknown',
      reason: 'contract-value-unknown',
    });
    expect(company({ subcontractors: null })).toMatchObject({
      state: 'unknown',
      reason: 'subcontractors-unknown',
    });
    expect(company({ subcontractors: null, contractValueExclVatEur: 30_000 }).state).toBe(
      'required',
    );
  });

  it('does not decide for an unrecorded or unmodelled activity', () => {
    expect(company({ activity: null })).toMatchObject({
      state: 'unknown',
      reason: 'activity-unknown',
      nextAction: 'record-declaration',
    });
    expect(company({ activity: 'cleaning' })).toMatchObject({
      state: 'unknown',
      reason: 'activity-not-modelled',
    });
    expect(
      company({ activity: 'ready-mixed-concrete', contractValueExclVatEur: 30_000 }).state,
    ).toBe('required');
  });

  it('gives a subcontractor a duty only when it engaged one', () => {
    const sub = { contractRole: 'subcontractor' as const, contractValueExclVatEur: 100_000 };
    expect(company({ ...sub, subcontractors: 'none' })).toMatchObject({
      state: 'not-applicable',
      reason: 'no-subcontractor',
    });
    const engaged = company({ ...sub, subcontractors: 'one' });
    expect(engaged).toMatchObject({
      state: 'required',
      reason: 'engaged-subcontractor',
      nextAction: 'inform-contractor-before-subcontracting',
    });
    expect(engaged).not.toHaveProperty('timing');
    expect(company({ ...sub, subcontractors: null })).toMatchObject({
      state: 'unknown',
      reason: 'subcontractors-unknown',
    });
  });

  it('takes the role from the chain and stays unknown when the two disagree', () => {
    expect(
      company({ contractRole: null, chainRole: 'main-contractor', contractValueExclVatEur: 30_000 })
        .state,
    ).toBe('required');
    expect(company({ contractRole: 'subcontractor', chainRole: 'main-contractor' })).toMatchObject({
      state: 'unknown',
      reason: 'contract-role-conflict',
      nextAction: 'record-contract-and-chain',
    });
    expect(company({ chainRole: 'client' })).toMatchObject({ reason: 'contract-role-conflict' });
  });

  it('gives a person on site no duty', () => {
    expect(
      evaluate(
        RULES,
        'declaration-of-works',
        { ...base, contractValueExclVatEur: 1e6 },
        'person-on-site',
      ),
    ).toMatchObject({ state: 'not-applicable', reason: 'no-duty-for-party', nextAction: null });
  });
});

describe('counting subcontractors from the chain', () => {
  let n = 0;
  const party = (over: Partial<ChainParty>): ChainParty => ({
    id: `p${(n += 1)}`,
    projectId: 'project',
    parentId: null,
    role: 'subcontractor',
    name: 'Synthetic party',
    companyNumber: null,
    ownCompany: false,
    contractValueExclVatCents: null,
    startsOn: null,
    endsOn: null,
    declarationStatus: 'not-declared',
    declarationReference: null,
    declaredOn: null,
    declarationNote: null,
    instructionsClause: false,
    instructionsClauseOn: null,
    instructionsClauseReference: null,
    statementReceivedOn: null,
    evidenceAskedOn: null,
    evidenceCompleteOn: null,
    evidenceReportedOn: null,
    wageStatementSignedOn: null,
    wageStatementReference: null,
    contractClauses: [],
    version: 1,
    ...over,
  });
  const client = party({ id: 'client', role: 'client', declarationStatus: null });
  const own = party({ id: 'own', role: 'main-contractor', parentId: 'client', ownCompany: true });

  it('is null without the company in the chain', () => {
    expect(subcontractorsIn([])).toBeNull();
    expect(subcontractorsIn([client, party({ parentId: 'client' })])).toBeNull();
  });

  it('counts none, one and several direct subcontractors', () => {
    expect(subcontractorsIn([client, own])).toBe('none');
    expect(subcontractorsIn([client, own, party({ parentId: 'own' })])).toBe('one');
    expect(
      subcontractorsIn([client, own, party({ parentId: 'own' }), party({ parentId: 'own' })]),
    ).toBe('several');
  });

  it('counts a subcontractor whose contract ended, or has not started yet', () => {
    // § 9: works for which a subcontractor "is gedaan"; leaving does not undo it.
    const ended = party({ parentId: 'own', endsOn: '2026-12-09' });
    expect(subcontractorsIn([client, own, ended])).toBe('one');
    expect(subcontractorsIn([client, own, ended, party({ parentId: 'own' })])).toBe('several');
    expect(
      subcontractorsIn([client, own, party({ parentId: 'own', startsOn: '2027-01-01' })]),
    ).toBe('one');
  });

  it('names the company’s own role in the chain', () => {
    expect(ownRoleIn([client, own])).toBe('main-contractor');
    expect(ownRoleIn([client])).toBeNull();
  });

  it('calls one direct subcontractor with its own unclear', () => {
    const direct = party({ id: 'direct', parentId: 'own' });
    expect(subcontractorsIn([client, own, direct, party({ parentId: 'direct' })])).toBe('unclear');
  });

  it('counts only below the company, not beside or above it', () => {
    const sub = party({ id: 'own-sub', role: 'subcontractor', parentId: 'main', ownCompany: true });
    const main = party({
      id: 'main',
      role: 'main-contractor',
      parentId: 'client',
      ownCompany: false,
    });
    const sibling = party({ parentId: 'main' });
    expect(subcontractorsIn([client, main, sub, sibling])).toBe('none');
  });

  it('falls back to the project levels only where they are unambiguous', () => {
    expect(subcontractorsFromLevels(null)).toBeNull();
    expect(subcontractorsFromLevels(0)).toBe('none');
    expect(subcontractorsFromLevels(1)).toBe('unclear');
    expect(subcontractorsFromLevels(2)).toBe('unclear');
  });
});

describe('kept declaration-of-works evaluations', () => {
  const inputs: EvaluationInputs = {
    declarationId: null,
    declarationVersion: null,
    activity: 'construction',
    amountExclVatCents: null,
    subcontractingLevels: null,
    ciaoStartDate: null,
    contractValueExclVatCents: 1_000_000,
    contractRole: 'main-contractor',
    subcontractors: 'none',
    priorNotice: false,
  };
  const evaluation = company({});

  it('goes stale when the count or the prior notice changes', () => {
    expect(changedFacts(inputs, { ...inputs, subcontractors: 'one' })).toEqual(['subcontractors']);
    expect(changedFacts(inputs, { ...inputs, priorNotice: true })).toEqual(['priorNotice']);
    expect(
      isStale(
        { inputs, evaluation },
        { inputs: { ...inputs, priorNotice: true }, evaluation: company({ priorNotice: true }) },
      ),
    ).toBe(true);
  });

  it('does not compare the new facts on a record kept before they were read', () => {
    const older: EvaluationInputs = { ...inputs };
    delete (older as { subcontractors?: unknown }).subcontractors;
    delete (older as { priorNotice?: unknown }).priorNotice;
    expect(changedFacts(older, { ...inputs, subcontractors: 'several' })).toEqual([]);
  });

  it('goes stale when another version decides the day', () => {
    const v1 = evaluate(RULES, 'declaration-of-works', { ...base, date: '2026-12-02' }, 'company');
    expect(isStale({ inputs, evaluation: v1 }, { inputs, evaluation })).toBe(true);
  });
});

// ADR 0045: version 3 follows the company's choice for "one single subcontractor".
describe('version 3 of the declaration of works, by the company’s counting choice', () => {
  const V3 = '2026-12-06';
  const onV3 = (facts: Partial<SiteFacts>) =>
    evaluate(RULES, 'declaration-of-works', { ...base, date: V3, ...facts }, 'company');
  // One direct subcontractor with one of its own, from a chain that records the company.
  const oneWithOwn: Partial<SiteFacts> = {
    subcontractors: 'unclear',
    chainRole: 'main-contractor',
    contractRole: null,
    contractValueExclVatEur: 4_999.99,
  };

  it('starts the day it shipped; version 2 keeps the days before', () => {
    expect(versionOn(RULES, 'declaration-of-works', '2026-12-05')?.version).toBe(2);
    expect(versionOn(RULES, 'declaration-of-works', V3)?.version).toBe(3);
    expect(company(oneWithOwn)).toMatchObject({
      ruleVersion: 2,
      reason: 'subcontractor-count-unclear',
    });
  });

  it('counts every level by default: one direct with its own is two, so required', () => {
    expect(onV3(oneWithOwn)).toMatchObject({
      ruleVersion: 3,
      state: 'required',
      reason: 'subcontractors-every-level',
      nextAction: 'declare-works-before-start',
    });
    expect(onV3({ ...oneWithOwn, subcontractorCounting: 'every-level' }).state).toBe('required');
  });

  it('counts direct subcontractors only when the company chose so, naming the careful reading', () => {
    const direct = { ...oneWithOwn, subcontractorCounting: 'direct-only' as const };
    expect(onV3(direct)).toMatchObject({
      state: 'not-applicable',
      reason: 'below-threshold-direct-only',
      nextAction: null,
    });
    // The prior notice still decides first (unknown), and from €5,000 both readings require it.
    expect(onV3({ ...direct, priorNotice: true })).toMatchObject({
      state: 'unknown',
      reason: 'prior-notice-works',
      nextAction: 'ask-adviser',
    });
    expect(onV3({ ...direct, priorNotice: null }).reason).toBe('prior-notice-unknown');
    expect(onV3({ ...direct, contractValueExclVatEur: 5_000 }).state).toBe('required');
  });

  it('reads two project levels as two subcontractors at every level; one level stays unknown', () => {
    const levels = (n: number, counting?: 'every-level' | 'direct-only') =>
      onV3({
        subcontractors: 'unclear',
        projectSubcontractingLevels: n,
        contractValueExclVatEur: 4_000,
        ...(counting === undefined ? {} : { subcontractorCounting: counting }),
      });
    expect(levels(2)).toMatchObject({ state: 'required', reason: 'subcontractors-every-level' });
    expect(levels(1)).toMatchObject({ state: 'unknown', reason: 'subcontractor-count-unclear' });
    expect(levels(2, 'direct-only')).toMatchObject({
      state: 'unknown',
      reason: 'subcontractor-count-unclear',
    });
  });

  it('changes nothing else that version 2 decided', () => {
    for (const facts of [
      { subcontractors: 'none' as const },
      { subcontractors: 'one' as const, contractValueExclVatEur: 4_000 },
      { subcontractors: 'several' as const },
      { contractValueExclVatEur: null },
    ])
      for (const counting of ['every-level', 'direct-only'] as const) {
        const v2 = company(facts);
        const v3 = onV3({ ...facts, subcontractorCounting: counting });
        expect([v3.state, v3.reason]).toEqual([v2.state, v2.reason]);
      }
  });

  it('goes stale when the company changes its choice', () => {
    const inputs: EvaluationInputs = {
      declarationId: null,
      declarationVersion: null,
      activity: 'construction',
      amountExclVatCents: null,
      subcontractingLevels: null,
      ciaoStartDate: null,
      subcontractorCounting: 'every-level',
    };
    expect(changedFacts(inputs, { ...inputs, subcontractorCounting: 'direct-only' })).toEqual([
      'subcontractorCounting',
    ]);
  });
});
