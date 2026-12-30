import { judge, paymentPlan, payments, type Deduction } from './wage-deduction-rules';

// BC99, ADR 0242; synthetic figures.
const input = (changes: Partial<Deduction> = {}): Deduction => ({
  reason: 'damage',
  netCents: 100_000,
  sumCents: 45_000,
  cause: 'serious',
  happenedOn: '2027-03-01',
  agreedOn: '2027-03-03',
  leftFreely: false,
  dayWageCents: null,
  foundOn: '',
  ...changes,
});
const spread = (net: number, sum: number) => {
  const plan = paymentPlan(net, sum);
  return plan === null ? null : payments(plan);
};

describe('paymentPlan', () => {
  it('spreads a sum over payments of at most one fifth', () => {
    expect(spread(100_000, 45_000)).toEqual([20_000, 20_000, 5_000]);
    expect(spread(100_000, 20_000)).toEqual([20_000]);
    expect(spread(100_000, 20_001)).toEqual([20_000, 1]);
  });
  it('rounds one fifth down, and gives none when nothing fits', () => {
    expect(paymentPlan(99_999, 10_000)?.limitCents).toBe(19_999);
    expect(paymentPlan(4, 100)).toBeNull();
    expect(paymentPlan(100_000, 0)).toBeNull();
  });
});

describe('judge', () => {
  it('plans damage the worker answers for, and an advance', () => {
    expect(judge(input()).plan).toEqual({ limitCents: 20_000, count: 3, lastCents: 5_000 });
    for (const cause of ['fraud', 'habitual'] as const)
      expect(judge(input({ cause })).refusal).toBeNull();
    expect(judge(input({ reason: 'advance', cause: 'unknown' })).plan?.count).toBe(3);
  });

  it('gives no plan where the worker does not answer for it, or nobody judged it yet', () => {
    const refusal = (cause: Deduction['cause']) => judge(input({ reason: 'lost', cause })).refusal;
    expect(refusal('accident')).toBe('accident');
    expect(refusal('wear')).toBe('wear');
    expect(refusal('single')).toBe('single-fault');
    expect(refusal('unknown')).toBe('cause-unknown');
  });

  it('wants the agreement after the facts', () => {
    const early = judge(input({ agreedOn: '2027-02-28' }));
    expect(early.refusal).toBe('agreed-too-early');
    expect(early.plan).toBeNull();
    expect(judge(input({ agreedOn: '' })).refusal).toBeNull();
    expect(judge(input({ agreedOn: '2027-03-01' })).refusal).toBeNull();
  });

  it('shows no limit for damage when the worker left of their own accord', () => {
    const left = judge(input({ leftFreely: true }));
    expect(left).toMatchObject({ noLimit: true, plan: null, refusal: null });
    expect(judge(input({ reason: 'advance', leftFreely: true })).noLimit).toBe(false);
  });

  it('holds a fine to one fifth of the day, and names the last day to tell the worker', () => {
    const fine = judge(
      // Friday 5 March 2027: Saturday counts, so the earlier day is given.
      input({ reason: 'fine', sumCents: 3_000, dayWageCents: 14_000, foundOn: '2027-03-05' }),
    );
    expect(fine).toMatchObject({
      refusal: 'above-day-limit',
      dayLimitCents: 2_800,
      tellBy: '2027-03-06',
    });
    expect(
      judge(input({ reason: 'fine', sumCents: 2_800, dayWageCents: 14_000 })).refusal,
    ).toBeNull();
    // 27 March 2027 is the Saturday before Easter.
    expect(judge(input({ reason: 'fine', foundOn: '2027-03-27' })).tellBy).toBe('2027-03-30');
  });

  it('leaves a traffic fine to the payroll office', () => {
    expect(judge(input({ reason: 'traffic' }))).toMatchObject({
      refusal: 'not-listed',
      plan: null,
    });
  });
});
