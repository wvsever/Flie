import { PLAN_READ_LIMIT, readPlanShifts, type PlanRange } from './plan-reads';
import { shiftDays } from './today';

/** A server with `perDay` shifts on each day that, as /plan does, silently returns the first 2,000. */
const server = (perDay: number) => {
  const reads: PlanRange[] = [];
  return {
    reads,
    read: (range: PlanRange): Promise<{ shifts: string[] }> => {
      reads.push(range);
      const shifts: string[] = [];
      for (let day = range.from; day <= range.to; day = shiftDays(day, 1))
        for (let n = 0; n < perDay; n++) shifts.push(`${day}#${String(n)}`);
      return Promise.resolve({ shifts: shifts.slice(0, PLAN_READ_LIMIT) });
    },
  };
};
const RANGES = [
  { from: '2026-06-22', to: '2026-08-23' },
  { from: '2026-08-24', to: '2026-10-25' },
];

it('reads a range once when it fits', async () => {
  const plan = server(10);
  expect(await readPlanShifts(RANGES, plan.read)).toHaveLength(2 * 63 * 10);
  expect(plan.reads).toEqual(RANGES);
});

it('reads a full answer again in halves, so no shift is lost or counted twice', async () => {
  for (const perDay of [45, 700]) {
    const shifts = await readPlanShifts(RANGES, server(perDay).read);
    expect(shifts).toHaveLength(2 * 63 * perDay);
    expect(new Set(shifts).size).toBe(shifts.length);
    expect(shifts.at(-1)).toMatch(/^2026-10-25/);
  }
});

it('fails rather than answer with part of a day', async () => {
  await expect(readPlanShifts(RANGES, server(PLAN_READ_LIMIT).read)).rejects.toThrow();
});
