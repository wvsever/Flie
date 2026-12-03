import { describe, expect, it } from 'vitest';
import {
  readCheckedOn,
  readCriteria,
  readExceptionReason,
  readFact,
  readSourceUrl,
  ruleInForce,
  isFuel,
  type ZoneRule,
} from '../../src/domain/low-emission-zones';

// BC21, ADR 0034: Flie ships no zone rule; these check what an administrator records.

const rule = (id: string, effectiveFrom: string, recordedAt: string): ZoneRule => ({
  id,
  zoneId: 'zone',
  effectiveFrom,
  sourceTitle: 'Synthetic city notice',
  sourceUrl: 'https://city.example.invalid/lez',
  sourceCheckedOn: '2026-11-01',
  criteria: [],
  recordedBy: 'admin',
  recordedAt,
});

describe('criteria of a rule version', () => {
  it('accepts allowed, banned and minimum criteria and orders the categories', () => {
    expect(
      readCriteria([
        {
          fuel: 'diesel',
          categories: ['n1', 'm1', 'n1'],
          access: 'minimum',
          minimumEuro: 'euro-6',
        },
        { fuel: 'electric', categories: ['m1', 'n1', 'n2', 'n3'], access: 'allowed' },
        { fuel: 'petrol', categories: ['n3'], access: 'banned', minimumEuro: null },
      ]),
    ).toEqual([
      { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
      {
        fuel: 'electric',
        categories: ['m1', 'n1', 'n2', 'n3'],
        access: 'allowed',
        minimumEuro: null,
      },
      { fuel: 'petrol', categories: ['n3'], access: 'banned', minimumEuro: null },
    ]);
  });

  it('refuses a fuel and category covered twice, an empty list and too many', () => {
    expect(
      readCriteria([
        { fuel: 'diesel', categories: ['n1'], access: 'banned' },
        { fuel: 'diesel', categories: ['m1', 'n1'], access: 'allowed' },
      ]),
    ).toEqual({ field: 'criteria', reason: 'overlapping-criteria' });
    expect(readCriteria([])).toEqual({ field: 'criteria', reason: 'count' });
    const many = Array.from({ length: 41 }, () => ({
      fuel: 'diesel',
      categories: ['m1'],
      access: 'allowed',
    }));
    expect(readCriteria(many)).toEqual({ field: 'criteria', reason: 'count' });
  });

  it('wants a minimum Euro standard exactly when the access is minimum', () => {
    expect(readCriteria([{ fuel: 'diesel', categories: ['n1'], access: 'minimum' }])).toEqual({
      field: 'criteria.minimumEuro',
      reason: 'minimum-with-access',
    });
    expect(
      readCriteria([
        { fuel: 'diesel', categories: ['n1'], access: 'allowed', minimumEuro: 'euro-5' },
      ]),
    ).toEqual({ field: 'criteria.minimumEuro', reason: 'minimum-with-access' });
  });

  it('refuses unknown fuels, categories and access', () => {
    expect(readCriteria([{ fuel: 'coal', categories: ['n1'], access: 'allowed' }])).toMatchObject({
      field: 'criteria.fuel',
    });
    expect(
      readCriteria([{ fuel: 'diesel', categories: ['bus'], access: 'allowed' }]),
    ).toMatchObject({ field: 'criteria.categories' });
    expect(readCriteria([{ fuel: 'diesel', categories: [], access: 'allowed' }])).toMatchObject({
      field: 'criteria.categories',
    });
    expect(readCriteria([{ fuel: 'diesel', categories: ['n1'], access: 'maybe' }])).toMatchObject({
      field: 'criteria.access',
    });
  });
});

describe('the version in force on a day', () => {
  const first = rule('first', '2026-01-01', '2026-10-01T08:00:00Z');
  const later = rule('later', '2027-01-01', '2026-10-01T09:00:00Z');
  const fix = rule('fix', '2027-01-01', '2026-11-15T09:00:00Z');

  it('is none before the first version applies', () => {
    expect(ruleInForce([first, later], '2025-12-31')).toBeNull();
  });

  it('is the latest version from on or before the day', () => {
    expect(ruleInForce([later, first], '2026-12-31')?.id).toBe('first');
    expect(ruleInForce([first, later], '2027-01-01')?.id).toBe('later');
  });

  it('on equal days is the one recorded last, so a mistake is corrected by a new version', () => {
    expect(ruleInForce([fix, first, later], '2027-03-01')?.id).toBe('fix');
  });
});

describe('the other fields', () => {
  it('takes only https source addresses', () => {
    expect(readSourceUrl(' https://city.example.invalid/lez ')).toBe(
      'https://city.example.invalid/lez',
    );
    expect(readSourceUrl('http://city.example.invalid/lez')).toBeNull();
    expect(readSourceUrl('javascript:alert(1)')).toBeNull();
    expect(readSourceUrl(`https://example.invalid/${'a'.repeat(500)}`)).toBeNull();
  });

  it('takes a source read today or before, never later', () => {
    expect(readCheckedOn('2026-12-03', '2026-12-03')).toBe('2026-12-03');
    expect(readCheckedOn('2026-12-04', '2026-12-03')).toEqual({
      field: 'sourceCheckedOn',
      reason: 'in-the-future',
    });
    expect(readCheckedOn('03/12/2026', '2026-12-03')).toMatchObject({ reason: 'date' });
  });

  it('leaves an absent fact alone, clears a null one and refuses an unknown one', () => {
    expect(readFact(undefined, isFuel, 'fuel')).toEqual({ value: undefined });
    expect(readFact(null, isFuel, 'fuel')).toEqual({ value: null });
    expect(readFact('diesel', isFuel, 'fuel')).toEqual({ value: 'diesel' });
    expect(readFact('steam', isFuel, 'fuel')).toEqual({ field: 'fuel', reason: 'unknown-value' });
  });

  it('wants a reason of 3 to 500 characters', () => {
    expect(readExceptionReason('  Day permit P-1 ')).toBe('Day permit P-1');
    expect(readExceptionReason('ok')).toBeNull();
    expect(readExceptionReason('x'.repeat(501))).toBeNull();
  });
});
