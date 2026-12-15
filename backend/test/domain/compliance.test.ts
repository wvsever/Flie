import { describe, expect, it } from 'vitest';
import {
  CIAO_IN_LAW_FROM,
  evaluate,
  changedFacts,
  evaluateAll,
  isStale,
  readReference,
  statusAllowed,
  OBLIGATIONS,
  RULES,
  versionOn,
  type ObligationId,
  type RuleVersion,
  type SiteFacts,
} from '../../src/domain/compliance';
import { resolveProvider } from '../../src/domain/official-attendance';

// BC1, ADR 0025: versioned rules evaluated as required, not applicable or unknown, never a guess.

const construction: SiteFacts = {
  date: '2026-12-01',
  region: null,
  activity: 'construction',
  declarationReference: 'SYNTH0000001A',
  amountExclVatEur: 600_000,
  subcontractingLevels: null,
  ciaoStartDate: '2027-04-01',
  contractValueExclVatEur: null,
  contractRole: null,
  projectSubcontractingLevels: null,
  subcontractors: null,
  priorNotice: null,
  chainRole: null,
};

const state = (
  facts: SiteFacts,
  obligation: ObligationId = 'attendance-ciaw',
  party = 'company' as const,
) => evaluate(RULES, obligation, facts, party);

function ruleFor(obligation: ObligationId): RuleVersion {
  const rule = RULES.find((candidate) => candidate.obligation === obligation);
  if (rule === undefined) throw new Error(`no rule for ${obligation}`);
  return rule;
}

describe('rule catalogue', () => {
  it('records an instrument and a validated start for every validated rule', () => {
    for (const rule of RULES) {
      expect(rule.register).toMatch(/^REG-[0-9a-f-]{36}$/);
      expect(rule.validFrom).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (rule.validated) {
        expect(rule.instruments.length).toBeGreaterThan(0);
        for (const source of rule.instruments) expect(source.url).toMatch(/^https:\/\//);
      } else {
        expect(rule.instruments).toEqual([]);
      }
    }
  });

  it('keeps one version per obligation and day', () => {
    for (const obligation of OBLIGATIONS) {
      for (const date of ['2024-09-01', '2026-11-29', '2027-04-01', '2030-01-01']) {
        const covering = RULES.filter(
          (rule) =>
            rule.obligation === obligation &&
            rule.validFrom <= date &&
            (rule.validUntil === null || date < rule.validUntil),
        );
        expect(covering.length).toBeLessThanOrEqual(1);
      }
    }
  });
});

describe('official attendance obligations', () => {
  it('require CIAW for covered construction before the CIaO start, and CIaO from it', () => {
    expect(state(construction, 'attendance-ciaw')).toEqual({
      obligation: 'attendance-ciaw',
      ruleVersion: 1,
      party: 'company',
      state: 'required',
      reason: 'threshold-reached',
      nextAction: 'register-ciaw-before-work',
      timing: 'before-work-each-day',
    });
    expect(state(construction, 'attendance-ciao-construction')).toMatchObject({
      state: 'not-applicable',
      reason: 'before-ciao-start',
    });
    const later = { ...construction, date: '2027-04-01' };
    expect(state(later, 'attendance-ciaw')).toMatchObject({
      state: 'not-applicable',
      reason: 'from-ciao-start',
    });
    expect(state(later, 'attendance-ciao-construction')).toMatchObject({
      state: 'required',
      nextAction: 'provide-registration-means',
    });
    expect(evaluate(RULES, 'attendance-ciao-construction', later, 'person-on-site')).toMatchObject({
      state: 'required',
      nextAction: 'register-arrival-departure',
    });
  });

  it('leaves 1 January 2027 to a later configured CIaO start unknown, as the law starts CIaO then', () => {
    const between = { ...construction, date: '2027-01-04' };
    for (const obligation of ['attendance-ciaw', 'attendance-ciao-construction'] as const)
      expect(state(between, obligation)).toMatchObject({
        state: 'unknown',
        reason: 'ciao-in-law-before-configured-start',
      });
    // A start on 1 January 2027 or earlier leaves nothing between the two.
    expect(
      state({ ...between, ciaoStartDate: '2027-01-01' }, 'attendance-ciao-construction'),
    ).toMatchObject({ state: 'required' });
    // Below the threshold the day stays settled.
    expect(state({ ...between, amountExclVatEur: 100_000 }, 'attendance-ciaw')).toMatchObject({
      state: 'not-applicable',
      reason: 'below-threshold',
    });
  });

  it('gives a required duty its recorded deadline, and nothing else a deadline', () => {
    const later = { ...construction, date: '2027-04-01' };
    expect(evaluate(RULES, 'attendance-ciao-construction', later, 'person-on-site').timing).toBe(
      'in-real-time',
    );
    // The company's duty to provide the means has no recorded deadline.
    expect(
      evaluate(RULES, 'attendance-ciao-construction', later, 'company').timing,
    ).toBeUndefined();
    // Not applicable and unknown carry none, even for a rule that records one.
    expect(evaluate(RULES, 'attendance-ciaw', later, 'company')).not.toHaveProperty('timing');
    const undeclared: SiteFacts = { ...construction, activity: null, amountExclVatEur: null };
    expect(evaluate(RULES, 'attendance-ciaw', undeclared, 'company')).not.toHaveProperty('timing');
    expect(evaluate(RULES, 'declaration-of-works', construction, 'company')).not.toHaveProperty(
      'timing',
    );
  });

  it('gives each party only its own duty', () => {
    expect(evaluate(RULES, 'attendance-ciaw', construction, 'person-on-site')).toMatchObject({
      state: 'not-applicable',
      reason: 'no-duty-for-party',
      nextAction: null,
    });
  });

  it('gives a party no duty under a validated rule whatever the facts, but keeps an unvalidated rule unknown', () => {
    const undeclared: SiteFacts = {
      ...construction,
      activity: null,
      declarationReference: null,
      amountExclVatEur: null,
    };
    // CIAW is the company's duty: a missing declaration leaves it unknown for the company only.
    expect(evaluate(RULES, 'attendance-ciaw', undeclared, 'company')).toMatchObject({
      state: 'unknown',
      reason: 'activity-unknown',
    });
    expect(evaluate(RULES, 'attendance-ciaw', undeclared, 'person-on-site')).toMatchObject({
      state: 'not-applicable',
      reason: 'no-duty-for-party',
    });
    // The person's own CIaO duty stays unknown until the declaration is recorded.
    expect(
      evaluate(RULES, 'attendance-ciao-construction', undeclared, 'person-on-site'),
    ).toMatchObject({ state: 'unknown', reason: 'activity-unknown' });
    // Without its instrument, the declaration of works is unknown for every party.
    expect(evaluate(RULES, 'declaration-of-works', undeclared, 'person-on-site')).toMatchObject({
      state: 'unknown',
      reason: 'rule-not-validated',
    });
  });

  it('is not applicable below the €500,000 threshold and at it is required', () => {
    expect(
      state({ ...construction, amountExclVatEur: 499_999.99 }, 'attendance-ciaw'),
    ).toMatchObject({ state: 'not-applicable', reason: 'below-threshold' });
    expect(state({ ...construction, amountExclVatEur: 500_000 }, 'attendance-ciaw')).toMatchObject({
      state: 'required',
    });
  });

  it('stays unknown when scope is missing, and names what to record', () => {
    const missing = {
      ...construction,
      activity: null,
      declarationReference: null,
      amountExclVatEur: null,
    };
    for (const obligation of OBLIGATIONS.filter((o) => o.startsWith('attendance')))
      expect(state(missing, obligation)).toMatchObject({
        state: 'unknown',
        reason: 'activity-unknown',
        nextAction: 'record-declaration',
      });
    expect(state({ ...construction, amountExclVatEur: null }, 'attendance-ciaw')).toMatchObject({
      state: 'unknown',
      reason: 'declaration-unknown',
      nextAction: 'record-declaration',
    });
    expect(
      state(
        { ...construction, activity: 'cleaning', subcontractingLevels: null },
        'attendance-ciao-cleaning',
      ),
    ).toMatchObject({ state: 'unknown', reason: 'declaration-unknown' });
  });

  it('follows the law’s 1 January 2027 without a configured CIaO start', () => {
    // Royal decree of 16 September 2026, art. 8: the duty does not wait for the installation.
    const unset = { ...construction, ciaoStartDate: null };
    expect(state({ ...unset, date: '2026-12-31' }, 'attendance-ciaw')).toMatchObject({
      state: 'required',
      nextAction: 'register-ciaw-before-work',
    });
    expect(state({ ...unset, date: '2026-12-31' }, 'attendance-ciao-construction')).toMatchObject({
      state: 'not-applicable',
      reason: 'before-ciao-start',
    });
    expect(state({ ...unset, date: '2027-01-01' }, 'attendance-ciaw')).toMatchObject({
      state: 'not-applicable',
      reason: 'from-ciao-start',
    });
    expect(
      evaluate(
        RULES,
        'attendance-ciao-construction',
        { ...unset, date: '2027-01-01' },
        'person-on-site',
      ),
    ).toMatchObject({ state: 'required', nextAction: 'register-arrival-departure' });
  });

  it('keeps daily presence until 1 January 2027 even where CIaO is configured earlier', () => {
    const early = { ...construction, ciaoStartDate: '2026-12-01', date: '2026-12-15' };
    expect(state(early, 'attendance-ciaw')).toMatchObject({ state: 'required' });
    expect(state(early, 'attendance-ciao-construction')).toMatchObject({
      state: 'not-applicable',
      reason: 'before-ciao-start',
    });
  });

  it('applies the cleaning thresholds by subcontracting level from 1 September 2024', () => {
    const cleaning = { ...construction, activity: 'cleaning' as const, amountExclVatEur: 10_000 };
    expect(
      state({ ...cleaning, subcontractingLevels: 0 }, 'attendance-ciao-cleaning'),
    ).toMatchObject({ state: 'not-applicable', reason: 'below-threshold' });
    expect(
      state({ ...cleaning, subcontractingLevels: 1 }, 'attendance-ciao-cleaning'),
    ).toMatchObject({ state: 'required' });
    expect(state({ ...cleaning, subcontractingLevels: 1 }, 'attendance-ciaw')).toMatchObject({
      state: 'not-applicable',
      reason: 'activity-not-covered',
    });
    expect(
      state(
        { ...cleaning, subcontractingLevels: 1, date: '2024-08-31' },
        'attendance-ciao-cleaning',
      ),
    ).toMatchObject({ state: 'unknown', reason: 'period-not-validated', ruleVersion: null });
  });

  it('never decides a day before the rule was validated', () => {
    expect(state({ ...construction, date: '2026-11-28' }, 'attendance-ciaw')).toMatchObject({
      state: 'unknown',
      reason: 'period-not-validated',
      nextAction: 'ask-adviser',
      ruleVersion: null,
    });
  });

  it('agrees with the resolver at the law’s CIaO start, except where the installation starts later', () => {
    const activities = ['construction', 'ready-mixed-concrete', 'cleaning', 'other', null] as const;
    for (const activity of activities)
      for (const amount of [null, 4_000, 40_000, 500_000])
        for (const levels of [null, 0, 1, 2])
          for (const date of ['2026-12-01', '2027-01-04', '2027-04-01'])
            for (const start of [null, '2026-12-01', '2027-04-01']) {
              const facts: SiteFacts = {
                ...construction,
                activity,
                amountExclVatEur: amount,
                subcontractingLevels: levels,
                date,
                ciaoStartDate: start,
              };
              const decision = resolveProvider({ ...facts, ciaoStartDate: CIAO_IN_LAW_FROM });
              const required = evaluateAll(RULES, facts, 'company')
                .filter((evaluation) => evaluation.state === 'required')
                .map((evaluation) => evaluation.obligation);
              const configuredLater =
                activity !== 'cleaning' &&
                start !== null &&
                date >= CIAO_IN_LAW_FROM &&
                date < start;
              if (decision.kind === 'provider' && !configuredLater) {
                expect(required).toHaveLength(1);
                expect(required[0]).toBe(
                  decision.provider === 'ciaw'
                    ? 'attendance-ciaw'
                    : activity === 'cleaning'
                      ? 'attendance-ciao-cleaning'
                      : 'attendance-ciao-construction',
                );
              } else {
                expect(required).toEqual([]);
              }
            }
  });
});

describe('unvalidated rules', () => {
  it('evaluate the declaration of works only as unknown until its instrument is recorded', () => {
    expect(state(construction, 'declaration-of-works')).toEqual({
      obligation: 'declaration-of-works',
      ruleVersion: 1,
      party: 'company',
      state: 'unknown',
      reason: 'rule-not-validated',
      nextAction: 'ask-adviser',
    });
  });
});

describe('versions', () => {
  const base = ruleFor('attendance-ciaw');
  const v1: RuleVersion = { ...base, validUntil: '2027-01-01' };
  // A synthetic second version that lowers the threshold from 1 January 2027.
  const v2: RuleVersion = {
    ...base,
    version: 2,
    validFrom: '2027-01-01',
    decide: () => ({ state: 'required', reason: 'threshold-reached' }),
  };
  const rules = [v1, v2];
  const small = { ...construction, amountExclVatEur: 100_000, ciaoStartDate: '2099-01-01' };

  it('changes only the days from its start, never an earlier day', () => {
    expect(
      evaluate(rules, 'attendance-ciaw', { ...small, date: '2026-12-31' }, 'company'),
    ).toMatchObject({ ruleVersion: 1, state: 'not-applicable', reason: 'below-threshold' });
    expect(
      evaluate(rules, 'attendance-ciaw', { ...small, date: '2027-01-01' }, 'company'),
    ).toMatchObject({ ruleVersion: 2, state: 'required' });
    expect(versionOn(rules, 'attendance-ciaw', '2026-12-31')?.version).toBe(1);
  });

  it('is not in force after a version that ended without a successor', () => {
    expect(
      evaluate([v1], 'attendance-ciaw', { ...small, date: '2027-02-01' }, 'company'),
    ).toMatchObject({ ruleVersion: null, state: 'not-applicable', reason: 'not-in-force' });
  });
});

describe('regional rules', () => {
  const regional: RuleVersion = {
    ...ruleFor('attendance-ciaw'),
    obligation: 'declaration-of-works',
    jurisdiction: 'flanders',
    decide: () => ({ state: 'required', reason: 'threshold-reached' }),
  };

  it('stay unknown while the site has no region, and do not apply in another region', () => {
    expect(evaluate([regional], 'declaration-of-works', construction, 'company')).toMatchObject({
      state: 'unknown',
      reason: 'region-unknown',
      nextAction: 'record-region',
    });
    expect(
      evaluate(
        [regional],
        'declaration-of-works',
        { ...construction, region: 'wallonia' },
        'company',
      ),
    ).toMatchObject({ state: 'not-applicable', reason: 'other-region' });
    expect(
      evaluate(
        [regional],
        'declaration-of-works',
        { ...construction, region: 'flanders' },
        'company',
      ),
    ).toMatchObject({ state: 'required' });
  });
});

describe('kept evaluations', () => {
  it('let a person move pending to confirmed, remarks or refused, and remarks on once', () => {
    expect(statusAllowed('pending', 'confirmed')).toBe(true);
    expect(statusAllowed('pending', 'remarks')).toBe(true);
    expect(statusAllowed('remarks', 'refused')).toBe(true);
    expect(statusAllowed('remarks', 'remarks')).toBe(false);
    expect(statusAllowed('confirmed', 'refused')).toBe(false);
    expect(statusAllowed('refused', 'confirmed')).toBe(false);
  });

  it('accept a one-line reference only', () => {
    expect(readReference(undefined)).toEqual({ valid: true, reference: null });
    expect(readReference('  ')).toEqual({ valid: true, reference: null });
    expect(readReference(' CIAW-2026/0042 ')).toEqual({ valid: true, reference: 'CIAW-2026/0042' });
    expect(readReference('a'.repeat(64))).toEqual({ valid: true, reference: 'a'.repeat(64) });
    expect(readReference('a'.repeat(65))).toEqual({ valid: false });
    expect(readReference('line\nbreak')).toEqual({ valid: false });
    expect(readReference('<script>')).toEqual({ valid: false });
    expect(readReference(42)).toEqual({ valid: false });
  });

  it('are stale when the facts, the rule version or the result for that day changed', () => {
    const inputs = {
      declarationId: 'd1',
      declarationVersion: 1,
      activity: 'construction' as const,
      amountExclVatCents: 60_000_000,
      subcontractingLevels: null,
      ciaoStartDate: '2027-04-01',
    };
    const evaluation = evaluate(RULES, 'attendance-ciaw', construction, 'company');
    const kept = { inputs, evaluation };
    expect(isStale(kept, kept)).toBe(false);
    expect(isStale(kept, { inputs: { ...inputs, declarationVersion: 2 }, evaluation })).toBe(true);
    expect(isStale(kept, { inputs: { ...inputs, ciaoStartDate: null }, evaluation })).toBe(true);
    expect(isStale(kept, { inputs, evaluation: { ...evaluation, ruleVersion: 2 } })).toBe(true);
    expect(isStale(kept, { inputs, evaluation: { ...evaluation, state: 'unknown' } })).toBe(true);
  });

  it('are stale when the site region or the project scope changed (second amendment)', () => {
    const inputs = {
      declarationId: 'd1',
      declarationVersion: 1,
      activity: 'construction' as const,
      amountExclVatCents: 60_000_000,
      subcontractingLevels: null,
      ciaoStartDate: '2027-04-01',
      region: null,
      projectId: 'p1',
      contractValueExclVatCents: null,
      contractRole: null,
      projectSubcontractingLevels: null,
    };
    const evaluation = evaluate(RULES, 'attendance-ciaw', construction, 'company');
    const kept = { inputs, evaluation };
    expect(isStale(kept, { inputs: { ...inputs }, evaluation })).toBe(false);
    const changes = [
      { region: 'flanders' as const },
      { projectId: 'p2' },
      { projectId: null },
      { contractValueExclVatCents: 120_000_000 },
      { contractRole: 'subcontractor' as const },
      { projectSubcontractingLevels: 1 },
    ];
    for (const change of changes) {
      const current = { ...inputs, ...change };
      expect(isStale(kept, { inputs: current, evaluation }), JSON.stringify(change)).toBe(true);
      expect(changedFacts(inputs, current)).toEqual(Object.keys(change));
    }
  });

  it('kept before the second amendment are not stale for facts they never read', () => {
    const before = {
      declarationId: 'd1',
      declarationVersion: 1,
      activity: 'construction' as const,
      amountExclVatCents: 60_000_000,
      subcontractingLevels: null,
      ciaoStartDate: '2027-04-01',
    };
    const evaluation = evaluate(RULES, 'attendance-ciaw', construction, 'company');
    const now = {
      ...before,
      region: 'wallonia' as const,
      projectId: 'p1',
      contractValueExclVatCents: 1,
      contractRole: 'main-contractor' as const,
      projectSubcontractingLevels: 0,
    };
    expect(isStale({ inputs: before, evaluation }, { inputs: now, evaluation })).toBe(false);
    expect(
      isStale(
        { inputs: before, evaluation },
        { inputs: { ...now, declarationVersion: 2 }, evaluation },
      ),
    ).toBe(true);
  });
});

describe('project scope (second amendment)', () => {
  it('changes no evaluation of the current catalogue, which has no rule reading it', () => {
    const scoped: SiteFacts = {
      ...construction,
      region: 'brussels',
      contractValueExclVatEur: 9_000_000,
      contractRole: 'subcontractor',
      projectSubcontractingLevels: 2,
    };
    for (const party of ['company', 'person-on-site'] as const) {
      expect(evaluateAll(RULES, scoped, party)).toEqual(evaluateAll(RULES, construction, party));
    }
  });
});
