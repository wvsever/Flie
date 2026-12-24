import { readPlanShifts, type PlanRange } from './plan-reads';

it('reads each range once and keeps every shift, in the order of the ranges', async () => {
  const ranges: PlanRange[] = [
    { from: '2026-06-22', to: '2026-08-23' },
    { from: '2026-08-24', to: '2026-10-25' },
  ];
  const reads: PlanRange[] = [];
  const shifts = await readPlanShifts(ranges, (range) => {
    reads.push(range);
    return Promise.resolve({
      shifts: Array.from({ length: 2_500 }, (_, n) => `${range.from}#${n}`),
    });
  });
  expect(reads).toEqual(ranges);
  expect(shifts).toHaveLength(5_000);
  expect(new Set(shifts).size).toBe(5_000);
  expect(shifts.at(-1)).toBe('2026-08-24#2499');
});
