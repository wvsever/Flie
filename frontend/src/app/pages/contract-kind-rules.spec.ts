import {
  asksForALook,
  contractChains,
  contractNotes,
  lengthOf,
  planContractNotes,
  type ContractKind,
  type ContractKindName,
  type DatedContract,
} from './contract-kind-rules';

// BC121, ADR 0240; synthetic data. 1 March 2027 is a Monday.
const contract = (over: Partial<DatedContract> = {}): DatedContract => ({
  kind: 'fixed-term',
  startsOn: '2027-03-01',
  endsOn: '2027-08-31',
  engagedUntil: '2027-08-31',
  signedOn: '2027-02-26',
  ...over,
});
const row = (startsOn: string, endsOn: string | null, kind: ContractKindName = 'fixed-term') => ({
  ...contract({ kind, startsOn, endsOn, engagedUntil: endsOn }),
  workerId: 'an',
  engagementId: startsOn,
});

describe('contractNotes', () => {
  it('asks for a signature from the week before the start, and after it', () => {
    const open = contract({ signedOn: null });
    expect(contractNotes(open, '2027-02-21')).toEqual([]);
    expect(contractNotes(open, '2027-02-22')).toEqual(['unsigned']);
    expect(contractNotes(open, '2027-03-01')).toEqual(['unsigned-late']);
    expect(contractNotes(contract({ signedOn: '2027-03-03' }), '2027-03-10')).toEqual([
      'signed-late',
    ]);
    // Flie does not know the hour, so the first day itself is in time.
    expect(contractNotes(contract({ signedOn: '2027-03-01' }), '2027-03-10')).toEqual([]);
  });

  it('shows the end four weeks ahead, and that work goes on after it', () => {
    expect(contractNotes(contract(), '2027-08-02')).toEqual([]);
    expect(contractNotes(contract(), '2027-08-03')).toEqual(['ends-soon']);
    expect(contractNotes(contract({ engagedUntil: null }), '2027-05-01')).toEqual(['other-end']);
    expect(contractNotes(contract({ engagedUntil: null }), '2027-09-01')).toEqual(['runs-on']);
    // Over is over.
    expect(contractNotes(contract({ signedOn: null }), '2027-09-01')).toEqual(['unsigned-late']);
  });

  it('says nothing about a contract without an end', () => {
    const free = contract({ kind: 'no-end', endsOn: null, engagedUntil: null, signedOn: null });
    expect(contractNotes(free, '2027-03-02')).toEqual([]);
    expect(asksForALook(free, '2027-03-02')).toBe(false);
  });

  it('shows the two years of a replacement without a last day four weeks ahead', () => {
    const open = contract({ kind: 'replacement', endsOn: null, engagedUntil: null });
    expect(contractNotes(open, '2029-01-30')).toEqual([]);
    expect(contractNotes(open, '2029-01-31')).toEqual(['two-years']);
    expect(asksForALook(open, '2029-03-10')).toBe(true);
  });

  it('counts on the Overview only what can still be done', () => {
    expect(asksForALook(contract({ signedOn: '2027-03-03' }), '2027-03-10')).toBe(false);
    expect(asksForALook(contract({ signedOn: null }), '2027-03-10')).toBe(true);
  });
});

describe('lengthOf', () => {
  it('counts whole months and the days left', () => {
    expect(lengthOf('2027-03-01', '2027-08-31')).toEqual({ months: 6, days: 0 });
    expect(lengthOf('2027-01-31', '2027-02-27')).toEqual({ months: 1, days: 0 });
    expect(lengthOf('2027-01-15', '2027-02-20')).toEqual({ months: 1, days: 6 });
    expect(lengthOf('2027-03-01', '2027-03-01')).toEqual({ months: 0, days: 1 });
  });
});

describe('contractChains', () => {
  const three = [
    row('2027-03-01', '2027-08-31'),
    row('2027-09-01', '2028-02-29'),
    row('2028-03-01', '2028-08-31'),
  ];
  const chains = (rows: ReturnType<typeof row>[]) => contractChains(rows, '2028-06-01');

  it('counts three contracts of six months, and stops at the fourth', () => {
    expect(chains(three)).toEqual([
      {
        workerId: 'an',
        lastEngagementId: '2028-03-01',
        count: 3,
        total: { months: 18, days: 0 },
        gap: false,
        limits: [],
        over: false,
      },
    ]);
    expect(chains([...three, row('2028-09-01', '2029-02-28')])[0]).toMatchObject({
      count: 4,
      total: { months: 24, days: 0 },
      limits: ['four-contracts', 'two-years'],
      over: false,
    });
    expect(
      chains([...three, row('2028-09-01', '2029-02-28'), row('2029-03-01', '2029-08-31')])[0]?.over,
    ).toBe(true);
  });

  it('names a contract under three months and days between, and goes on counting', () => {
    expect(chains([row('2027-03-01', '2027-04-30'), row('2027-06-01', '2027-11-30')])[0]).toEqual({
      workerId: 'an',
      lastEngagementId: '2027-06-01',
      count: 2,
      total: { months: 8, days: 0 },
      gap: true,
      limits: ['short'],
      over: false,
    });
  });

  it('starts again after a contract without an end, and needs two', () => {
    expect(chains([...three, row('2028-09-01', null, 'no-end')])[0]?.count).toBe(3);
    const split = [
      row('2027-03-01', '2027-08-31'),
      row('2027-09-01', '2028-02-29', 'no-end'),
      row('2028-03-01', '2028-08-31'),
    ];
    expect(chains(split)).toEqual([]);
    expect(contractChains([row('2027-03-01', '2027-08-31')], '2027-04-01')).toEqual([]);
    const other = { ...row('2027-09-01', '2028-02-29'), workerId: 'bo' };
    expect(chains([row('2027-03-01', '2027-08-31'), other])).toEqual([]);
  });

  it('asks about defined work in a row, and a replacement of two years', () => {
    expect(
      chains([row('2027-03-01', '2027-08-31'), row('2027-09-01', '2028-02-29', 'defined-work')])[0]
        ?.limits,
    ).toEqual(['defined-work']);
    expect(chains([row('2027-03-01', '2028-02-29', 'replacement')])).toEqual([]);
    // Without a last day it counts up to today.
    expect(chains([row('2026-06-02', null, 'replacement')])[0]).toMatchObject({
      count: 1,
      total: { months: 24, days: 0 },
      limits: ['two-years'],
      over: false,
    });
    expect(chains([row('2026-05-02', null, 'replacement')])[0]?.over).toBe(true);
  });
});

describe('planned days and temporary contracts (BC121)', () => {
  const period = (id: string, startsOn: string, endsOn: string | null = null) => ({
    id,
    workerId: 'w',
    startsOn,
    endsOn,
  });
  const record = (over: Partial<ContractKind> = {}): ContractKind => ({
    workerId: 'w',
    engagementId: 'e1',
    kind: 'fixed-term',
    endsOn: '2027-03-10',
    signedOn: '2027-01-04',
    ...over,
  });
  const days = (...dates: string[]) => dates.map((date) => ({ workerId: 'w', date }));

  it('names planned days after the last day, once per day', () => {
    const shifts = days('2027-03-12', '2027-03-10', '2027-03-11', '2027-03-11');
    expect(planContractNotes([record()], [period('e1', '2027-01-04')], shifts)).toEqual([
      {
        workerId: 'w',
        engagementId: 'e1',
        kind: 'after-end',
        last: '2027-03-10',
        dates: ['2027-03-11', '2027-03-12'],
      },
    ]);
  });

  it('says nothing once a next contract covers the day, or without an engagement', () => {
    const next = period('e2', '2027-03-11');
    expect(
      planContractNotes(
        [record(), record({ engagementId: 'e2', endsOn: '2027-06-30', signedOn: '2027-03-09' })],
        [period('e1', '2027-01-04'), next],
        days('2027-03-11'),
      ),
    ).toEqual([]);
    const ended = [period('e1', '2027-01-04', '2027-03-10')];
    expect(planContractNotes([record()], ended, days('2027-03-11'))).toEqual([]);
    expect(planContractNotes([], [next], days('2027-03-11'))).toEqual([]);
  });

  it('names an unsigned contract and a replacement past two years, never one without an end', () => {
    const kinds = (over: Partial<ContractKind>) =>
      planContractNotes([record(over)], [period('e1', '2025-03-10')], days('2027-03-10')).map(
        ({ kind, last }) => [kind, last],
      );
    expect(kinds({ signedOn: null })).toEqual([['unsigned', null]]);
    expect(kinds({ kind: 'replacement', endsOn: null })).toEqual([
      ['after-two-years', '2027-03-09'],
    ]);
    expect(kinds({ kind: 'defined-work', endsOn: null })).toEqual([]);
    expect(kinds({ kind: 'no-end', endsOn: null, signedOn: null })).toEqual([]);
  });
});
