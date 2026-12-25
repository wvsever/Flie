import { describe, expect, it } from 'vitest';
import {
  readCheckedOn,
  readCriteria,
  readDayPassReference,
  readDayPassesPerYear,
  readExceptionReason,
  readFact,
  readFirstRegistration,
  readSourceUrl,
  readWithdrawalReason,
  ruleInForce,
  isFuel,
  type ZoneRule,
} from '../../src/domain/low-emission-zones';

// BC21, ADR 0035: Flie ships no zone rule; these check what an administrator records.

const rule = (id: string, effectiveFrom: string, recordedAt: string): ZoneRule => ({
  id,
  zoneId: 'zone',
  effectiveFrom,
  sourceTitle: 'Synthetic city notice',
  sourceUrl: 'https://city.example.invalid/lez',
  sourceCheckedOn: '2026-11-01',
  criteria: [],
  dayPassesPerYear: null,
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

// ADR 0035 amendment of 5 December 2026: weight classes, day passes and the first registration.
describe('N1 weight classes in a criterion', () => {
  it('splits vans by class, and stores every class as no class named', () => {
    expect(
      readCriteria([
        {
          fuel: 'diesel',
          categories: ['n1'],
          access: 'minimum',
          minimumEuro: 'euro-5',
          n1Classes: ['iii', 'ii'],
        },
        {
          fuel: 'diesel',
          categories: ['n1'],
          access: 'minimum',
          minimumEuro: 'euro-6',
          n1Classes: ['i'],
        },
        { fuel: 'petrol', categories: ['n1'], access: 'allowed', n1Classes: ['i', 'ii', 'iii'] },
      ]),
    ).toEqual([
      {
        fuel: 'diesel',
        categories: ['n1'],
        access: 'minimum',
        minimumEuro: 'euro-5',
        n1Classes: ['ii', 'iii'],
      },
      {
        fuel: 'diesel',
        categories: ['n1'],
        access: 'minimum',
        minimumEuro: 'euro-6',
        n1Classes: ['i'],
      },
      { fuel: 'petrol', categories: ['n1'], access: 'allowed', minimumEuro: null },
    ]);
  });

  it('refuses a class covered twice, classes beside other categories and unknown classes', () => {
    expect(
      readCriteria([
        { fuel: 'diesel', categories: ['m1', 'n1'], access: 'banned' },
        { fuel: 'diesel', categories: ['n1'], access: 'allowed', n1Classes: ['i'] },
      ]),
    ).toEqual({ field: 'criteria', reason: 'overlapping-criteria' });
    expect(
      readCriteria([
        { fuel: 'diesel', categories: ['m1', 'n1'], access: 'banned', n1Classes: ['i'] },
      ]),
    ).toEqual({ field: 'criteria.n1Classes', reason: 'only-for-n1' });
    expect(
      readCriteria([{ fuel: 'diesel', categories: ['n1'], access: 'banned', n1Classes: ['iv'] }]),
    ).toEqual({ field: 'criteria.n1Classes', reason: 'unknown-value' });
    expect(
      readCriteria([{ fuel: 'diesel', categories: ['n1'], access: 'banned', n1Classes: [] }]),
    ).toEqual({ field: 'criteria.n1Classes', reason: 'unknown-value' });
  });
});

// ADR 0035 amendment of 5 December 2026, built 24 December 2026.
describe('masses, mobile cranes and hybrids in a criterion', () => {
  const crane = { fuel: 'diesel', categories: ['n3'], kind: 'mobile-crane' };
  const minimum = { access: 'minimum', minimumEuro: 'euro-vi-d' };

  it('keeps each apart from the criterion for the other vehicles', () => {
    const criteria = [
      {
        fuel: 'diesel',
        categories: ['n2'],
        access: 'banned',
        minimumEuro: null,
        n2Masses: ['light'],
      },
      { fuel: 'diesel', categories: ['n2'], ...minimum, n2Masses: ['heavy'] },
      { fuel: 'diesel', categories: ['n3'], ...minimum },
      { ...crane, access: 'derogation', minimumEuro: null },
      {
        fuel: 'diesel',
        categories: ['m1', 'n1'],
        access: 'allowed',
        minimumEuro: null,
        hybridMaxCo2: 50,
      },
      { fuel: 'diesel', categories: ['m1', 'n1'], access: 'banned', minimumEuro: null },
    ];
    expect(readCriteria(criteria)).toEqual(criteria);
    expect(
      readCriteria([
        { fuel: 'gas', categories: ['n2'], access: 'allowed', n2Masses: ['heavy', 'light'] },
      ]),
    ).toEqual([{ fuel: 'gas', categories: ['n2'], access: 'allowed', minimumEuro: null }]);
  });

  it.each([
    [{ fuel: 'diesel', categories: ['n3'], access: 'banned', n2Masses: ['light'] }, 'only-for-n2'],
    [{ fuel: 'diesel', categories: ['n2'], access: 'banned', n2Masses: [] }, 'unknown-value'],
    [{ ...crane, categories: ['n2', 'n3'], access: 'banned' }, 'only-for-n3'],
    [{ ...crane, kind: 'tractor', access: 'banned' }, 'unknown-value'],
    [{ ...crane, ...minimum }, 'access-for-kind'],
    [{ fuel: 'diesel', categories: ['n3'], access: 'derogation' }, 'access-for-kind'],
    [{ fuel: 'diesel', categories: ['m1'], access: 'allowed', hybridMaxCo2: 49.5 }, 'range'],
    [{ ...crane, access: 'allowed', hybridMaxCo2: 50 }, 'not-for-kind'],
  ])('refuses %j', (criterion, reason) => {
    expect(readCriteria([criterion])).toMatchObject({ reason });
  });

  it('refuses two criteria for the same cranes or hybrids', () => {
    const hybrid = { fuel: 'diesel', categories: ['m1'], access: 'allowed' };
    for (const pair of [
      [
        { ...crane, access: 'allowed' },
        { ...crane, access: 'banned' },
      ],
      [
        { ...hybrid, hybridMaxCo2: 50 },
        { ...hybrid, hybridMaxCo2: 60 },
      ],
    ])
      expect(readCriteria(pair)).toEqual({ field: 'criteria', reason: 'overlapping-criteria' });
  });
});

describe('day passes and the first registration', () => {
  it('takes a number of passes per year from 0 to 366, or none', () => {
    expect(readDayPassesPerYear(undefined)).toEqual({ value: null });
    expect(readDayPassesPerYear(null)).toEqual({ value: null });
    expect(readDayPassesPerYear(12)).toEqual({ value: 12 });
    expect(readDayPassesPerYear(0)).toEqual({ value: 0 });
    expect(readDayPassesPerYear(367)).toBeNull();
    expect(readDayPassesPerYear(2.5)).toBeNull();
    expect(readDayPassesPerYear('12')).toBeNull();
  });

  it('takes an optional reference of up to 100 characters', () => {
    expect(readDayPassReference(undefined)).toEqual({ value: null });
    expect(readDayPassReference('   ')).toEqual({ value: null });
    expect(readDayPassReference(' DP-1 ')).toEqual({ value: 'DP-1' });
    expect(readDayPassReference('x'.repeat(101))).toBeNull();
    expect(readDayPassReference(5)).toBeNull();
  });

  it('takes an optional withdrawal reason of at most 200 characters', () => {
    expect(readWithdrawalReason(undefined)).toEqual({ value: null });
    expect(readWithdrawalReason(null)).toEqual({ value: null });
    expect(readWithdrawalReason('   ')).toEqual({ value: null });
    expect(readWithdrawalReason(' Wrong van ')).toEqual({ value: 'Wrong van' });
    expect(readWithdrawalReason('x'.repeat(200))).toEqual({ value: 'x'.repeat(200) });
    expect(readWithdrawalReason('x'.repeat(201))).toBeNull();
    expect(readWithdrawalReason(true)).toBeNull();
  });

  it('takes a first registration from 1900 to today', () => {
    expect(readFirstRegistration(undefined, '2026-12-05')).toEqual({ value: undefined });
    expect(readFirstRegistration(null, '2026-12-05')).toEqual({ value: null });
    expect(readFirstRegistration('2014-05-12', '2026-12-05')).toEqual({ value: '2014-05-12' });
    expect(readFirstRegistration('2026-12-06', '2026-12-05')).toEqual({
      field: 'firstRegisteredOn',
      reason: 'in-the-future',
    });
    expect(readFirstRegistration('1899-12-31', '2026-12-05')).toMatchObject({ reason: 'date' });
  });
});
