import { describe, expect, it } from 'vitest';
import {
  RULES,
  evaluateSite,
  ruleOn,
  type RuleVersion,
  type SiteFacts,
} from '../../src/domain/compliance';

const construction = {
  activity: 'construction' as const,
  declarationReference: '1Y1SYNTHETXC0',
  amountExclVatEur: 750_000,
  subcontractingLevels: null,
};
const facts = (overrides: Partial<SiteFacts> = {}): SiteFacts => ({
  date: '2026-11-30',
  declaration: construction,
  ciaoStartDate: '2027-04-01',
  providerEnabled: () => false,
  ...overrides,
});
const attendance = (f: SiteFacts, rules?: readonly RuleVersion[]) =>
  evaluateSite(f, rules).find((e) => e.obligation === 'official-attendance');

describe('the compliance engine', () => {
  it('every recorded rule names its source, and a validated one its instrument and date', () => {
    for (const rule of RULES) {
      expect(rule.source).not.toBe('');
      if (rule.validated) {
        expect(rule.instrument).not.toBeNull();
        expect(rule.effectiveFrom).not.toBeNull();
      }
    }
  });

  it('says CIAW is required and points to Checkinatwork when no provider is enabled', () => {
    expect(attendance(facts())).toEqual({
      obligation: 'official-attendance',
      ruleVersion: 'official-attendance/2024-09-01',
      state: 'required',
      reason: 'ciaw',
      provider: 'ciaw',
      nextAction: 'register-in-checkinatwork',
    });
    expect(attendance(facts({ providerEnabled: () => true }))?.nextAction).toBe(
      'register-through-provider',
    );
    expect(attendance(facts({ date: '2027-04-01' }))).toMatchObject({
      state: 'required',
      provider: 'ciao',
      nextAction: 'workers-register-in-ciao',
    });
  });

  it('keeps a site with missing scope unknown, and asks for what is missing', () => {
    expect(attendance(facts({ declaration: null }))).toMatchObject({
      state: 'unknown',
      reason: 'activity-unknown',
      nextAction: 'record-declaration',
    });
    expect(
      attendance(facts({ declaration: { ...construction, amountExclVatEur: null } })),
    ).toMatchObject({ state: 'unknown', nextAction: 'record-declaration' });
    expect(attendance(facts({ ciaoStartDate: null }))).toMatchObject({
      state: 'unknown',
      reason: 'start-date-unknown',
      nextAction: 'configure-ciao-start',
    });
  });

  it('says not applicable only for a recorded reason', () => {
    expect(
      attendance(facts({ declaration: { ...construction, amountExclVatEur: 499_999 } })),
    ).toMatchObject({ state: 'not-applicable', reason: 'below-threshold', nextAction: 'none' });
  });

  it('keeps the declaration of works unknown while its instrument and date are not recorded', () => {
    expect(evaluateSite(facts()).find((e) => e.obligation === 'declaration-of-works')).toEqual({
      obligation: 'declaration-of-works',
      ruleVersion: 'declaration-of-works/unrecorded',
      state: 'unknown',
      reason: 'rule-not-validated',
      provider: null,
      nextAction: 'review',
    });
  });

  it('treats a day without a recorded rule as unknown, never as no duty', () => {
    expect(attendance(facts({ date: '2024-08-31' }))).toMatchObject({
      ruleVersion: null,
      state: 'unknown',
      reason: 'no-rule-recorded',
    });
  });

  it('applies a new rule version from its date only, so earlier days keep their evaluation', () => {
    const base = RULES.find((rule) => rule.obligation === 'official-attendance');
    if (base === undefined) throw new Error('rule');
    const rules: RuleVersion[] = [
      { ...base, effectiveUntil: '2027-06-30' },
      {
        ...base,
        version: 'official-attendance/2027-07-01',
        effectiveFrom: '2027-07-01',
        validated: false,
      },
      ...RULES.filter((rule) => rule.obligation !== 'official-attendance'),
    ];
    expect(ruleOn('official-attendance', '2027-06-30', rules)?.version).toBe(
      'official-attendance/2024-09-01',
    );
    expect(attendance(facts({ date: '2027-06-30' }), rules)).toEqual(
      attendance(facts({ date: '2027-06-30' })),
    );
    expect(attendance(facts({ date: '2027-07-01' }), rules)).toMatchObject({
      ruleVersion: 'official-attendance/2027-07-01',
      state: 'unknown',
      reason: 'rule-not-validated',
    });
  });
});
