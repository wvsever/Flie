import { asksForConfirmation, serviceLines, type ServiceYear } from './long-service-rules';

// BC126, ADR 0241; synthetic data.
type Engagement = ServiceYear['engagements'][number];
const engagement = (startsOn: string, over: Partial<Engagement> = {}): Engagement => ({
  id: 'e',
  workerId: 'an',
  startsOn,
  endsOn: null,
  category: 'manual',
  ...over,
});
const read = (engagements: Engagement[], over: Partial<ServiceYear> = {}): ServiceYear => ({
  enabled: true,
  year: 2027,
  committee: '124',
  records: [],
  engagements,
  worked: ['e'],
  allowances: null,
  ...over,
});
const lines = (engagements: Engagement[], over: Partial<ServiceYear> = {}, today = '2027-02-01') =>
  serviceLines(read(engagements, over), today);

describe('serviceLines', () => {
  it('gives the day, the leave days and the years', () => {
    expect(lines([engagement('2002-06-01')])).toEqual([
      {
        engagementId: 'e',
        workerId: 'an',
        record: null,
        from: '2002-06-01',
        years: 25,
        days: 2,
        reachedOn: '2027-06-01',
        noWork: false,
        earlier: null,
        categoryUnknown: false,
      },
    ]);
    const facts = (startsOn: string) =>
      lines([engagement(startsOn)]).map(({ years, days, reachedOn }) => [years, days, reachedOn]);
    expect(facts('2012-06-01')).toEqual([[15, 1, '2027-06-01']]);
    expect(facts('2012-02-29')).toEqual([[15, 1, '2027-03-01']]);
    expect(facts('1997-06-01')).toEqual([[30, 3, '2027-06-01']]);
    expect(facts('1992-06-01')).toEqual([[35, 3, '2027-06-01']]);
    expect(facts('2010-06-01')).toEqual([[17, 1, null]]);
    expect(facts('2013-06-01')).toEqual([]);
  });

  it('asks about the bonus only when a year without work has begun', () => {
    const none = { worked: [] };
    expect(lines([engagement('2002-06-01')], none)[0]?.noWork).toBe(true);
    expect(lines([engagement('2002-06-01')], none, '2026-05-31')[0]?.noWork).toBe(false);
    expect(lines([engagement('2012-06-01')], none)[0]?.noWork).toBe(false);
  });

  it('leaves out office staff, who left before the day, and another committee', () => {
    expect(lines([engagement('2002-06-01', { category: 'other' })])).toEqual([]);
    expect(lines([engagement('2012-06-01', { endsOn: '2027-05-31' })])).toEqual([]);
    expect(lines([engagement('2002-06-01', { endsOn: '2027-05-31' })], {}, '2027-06-02')).toEqual(
      [],
    );
    expect(lines([engagement('2002-06-01', { endsOn: '2027-06-01' })])).toHaveLength(1);
    expect(lines([engagement('2010-06-01', { endsOn: '2027-01-31' })])).toEqual([]);
    expect(lines([engagement('2002-06-01')], { committee: '121' })).toEqual([]);
    expect(lines([engagement('2002-06-01')], { committee: null })).toHaveLength(1);
    expect(lines([engagement('2002-06-01', { category: 'unknown' })])[0]?.categoryUnknown).toBe(
      true,
    );
  });

  it('keeps the day of 15 years for who leaves before 25', () => {
    expect(
      lines([engagement('2002-06-01', { endsOn: '2027-05-31' })], { worked: [] })[0],
    ).toMatchObject({ years: 24, days: 1, reachedOn: null, noWork: false });
  });

  it('lists who reaches 15 years only with an earlier contract, without a day or an amount', () => {
    const both = [
      engagement('2020-06-01'),
      engagement('2011-06-01', { id: 'old', endsOn: '2019-05-31' }),
    ];
    const [line] = lines(both);
    expect(line).toMatchObject({ days: 0, reachedOn: null, earlier: '2011-06-01' });
    expect(line && asksForConfirmation(line)).toBe(true);
    const record = {
      id: 'r',
      version: 1,
      workerId: 'an',
      engagementId: 'e',
      seniorityFrom: '2020-06-01',
      leaveYears: [],
    };
    expect(lines(both, { records: [record] })).toEqual([]);
    expect(
      lines([
        engagement('2020-06-01'),
        engagement('2013-06-01', { id: 'old', endsOn: '2019-05-31' }),
      ]),
    ).toEqual([]);
  });

  it('counts from the confirmed day, and names an earlier contract until then', () => {
    const both = [
      engagement('2012-06-01'),
      engagement('2001-06-01', { id: 'old', endsOn: '2012-05-31' }),
    ];
    expect(lines(both)[0]).toMatchObject({ from: '2012-06-01', earlier: '2001-06-01' });
    const record = {
      id: 'r',
      version: 1,
      workerId: 'an',
      engagementId: 'e',
      seniorityFrom: '2001-06-01',
      leaveYears: [],
    };
    expect(lines(both, { records: [record] })[0]).toMatchObject({
      years: 26,
      days: 2,
      record,
      earlier: null,
    });
  });

  it('puts who reaches something first', () => {
    const people = [
      engagement('2010-06-01', { id: 'a' }),
      engagement('2002-09-01', { id: 'b' }),
      engagement('2012-03-01', { id: 'c' }),
    ];
    expect(lines(people).map(({ engagementId }) => engagementId)).toEqual(['c', 'b', 'a']);
  });
});
