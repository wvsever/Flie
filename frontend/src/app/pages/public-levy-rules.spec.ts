import { costTest, extraCents, levyTest } from './public-levy-rules';

// The acceptance evidence of BC118: a synthetic contract of €400,000.
describe('a new levy or a price shock (BC118)', () => {
  it('compares the levy’s first day with the tenth day before the tenders', () => {
    expect(levyTest('2027-03-05', '2027-03-15')).toEqual({
      tenthDay: '2027-03-05',
      inForceAfter: false,
    });
    expect(levyTest('2027-03-06', '2027-03-15').inForceAfter).toBe(true);
  });

  it('compares the extra cost with 2.5% of the original amount', () => {
    expect(costTest(999_900, 40_000_000, true)).toEqual({
      limitCents: 1_000_000,
      fixed: false,
      reached: false,
    });
    expect(costTest(1_000_000, 40_000_000, true).reached).toBe(true);
    expect(extraCents(1_250, 1_400, 12_500)).toBe(1875);
    expect(extraCents(1_400, 1_250, 1000)).toBe(-150);
  });

  it('takes the fixed amount above €7,500,000 when price weighs at least half', () => {
    expect(costTest(0, 750_000_000, true)).toMatchObject({ limitCents: 18_750_000, fixed: false });
    expect(costTest(17_500_000, 750_000_100, true)).toEqual({
      limitCents: 17_500_000,
      fixed: true,
      reached: true,
    });
    expect(costTest(0, 750_000_100, false).fixed).toBe(false);
    expect(costTest(0, 1_500_000_100, true).limitCents).toBe(22_500_000);
    expect(costTest(0, 3_000_000_100, true).limitCents).toBe(30_000_000);
  });
});
