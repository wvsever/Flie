import { acceptanceDays, breyneFinalFrom, endState, liability } from './acceptance-rules';

const fields = {
  contractOn: null,
  singleAcceptance: null,
  provisionalOn: null,
  finalOn: null,
};

describe('liability (BC65)', () => {
  it('gives no day without an acceptance', () => {
    expect(liability({ ...fields, contractOn: '2026-01-01' })).toEqual({ kind: 'no-day' });
  });

  it('counts from the provisional acceptance for public works (decree of 2013, art. 84, § 2)', () => {
    const days = { ...fields, provisionalOn: '2028-02-29', finalOn: '2029-03-01' };
    expect(liability({ ...days, contractOn: '2027-08-31' }, true)).toEqual({
      kind: 'public',
      period: { from: 'provisional', start: '2028-02-29', until: '2038-02-28', claimUntil: null },
      newLaw: false,
      other: null,
    });
    // The Civil Code gives another day for a contract from 1 September 2027: both are shown.
    expect(liability({ ...days, contractOn: '2027-09-01' }, true)).toMatchObject({
      kind: 'public',
      period: { until: '2038-02-28' },
      newLaw: true,
      other: { from: 'final', until: '2039-03-01', claimUntil: '2039-06-01' },
    });
  });

  it('shows both readings under the old Civil Code', () => {
    const advice = liability({
      ...fields,
      contractOn: '2027-08-31',
      provisionalOn: '2028-02-29',
      finalOn: '2029-03-01',
    });
    expect(advice).toEqual({
      kind: 'old',
      periods: [
        { from: 'provisional', start: '2028-02-29', until: '2038-02-28', claimUntil: null },
        { from: 'final', start: '2029-03-01', until: '2039-03-01', claimUntil: null },
      ],
    });
  });

  it('counts from the final acceptance for contracts from 1 September 2027', () => {
    const contractOn = '2027-09-01';
    expect(liability({ ...fields, contractOn, provisionalOn: '2028-05-01' })).toEqual({
      kind: 'new',
      period: null,
    });
    expect(
      liability({ ...fields, contractOn, singleAcceptance: true, finalOn: '2028-05-01' }),
    ).toEqual({
      kind: 'new',
      period: {
        from: 'single',
        start: '2028-05-01',
        until: '2038-05-01',
        claimUntil: '2038-08-01',
      },
    });
  });

  it('asks for the day of the contract only when it matters', () => {
    expect(liability({ ...fields, provisionalOn: '2027-09-01' }).kind).toBe('contract-unknown');
    expect(liability({ ...fields, provisionalOn: '2027-08-31' }).kind).toBe('old');
  });
});

describe('dates of a project (BC65)', () => {
  it('uses the days of a public contract', () => {
    expect(
      acceptanceDays({
        acceptance: null,
        publicContract: { provisionalOn: '2026-04-01', finalOn: null },
      }),
    ).toEqual({ provisionalOn: '2026-04-01', finalOn: null });
  });

  it('knows when a Breyne final acceptance can fall and when a guarantee ends', () => {
    expect(breyneFinalFrom('2026-05-10')).toBe('2027-05-10');
    expect(breyneFinalFrom(null)).toBeNull();
    expect(endState('2026-12-23', '2026-12-24')).toBe('ended');
    expect(endState('2026-12-24', '2026-12-24')).toBe('soon');
    expect(endState('2027-02-22', '2026-12-24')).toBe('soon');
    expect(endState('2027-02-23', '2026-12-24')).toBe('running');
  });
});
