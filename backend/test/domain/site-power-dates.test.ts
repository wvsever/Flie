import { describe, expect, it } from 'vitest';
import { powerLines } from '../../../frontend/src/app/pages/site-power-rules';
import { powerDatesDue } from '../../src/domain/site-power-dates';
import { addDays } from '../../src/domain/timesheets';

// The weekly e-mail counts on the server what the Overview counts from the browser's rules (BC112):
// this compares the two, so a rule changed on one side only fails here.
const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

describe('site power in the weekly office e-mail', () => {
  // A leap day, the day after it a year later, a new year.
  const DAYS = ['2027-01-29', '2028-02-29', '2029-02-28', '2029-03-01'];

  it('counts the lines the Overview shows', () => {
    const seen = new Set<number>();
    for (const today of DAYS) {
      const connections = [null, ...range(28, 32).map((ago) => addDays(today, -ago))];
      const checks = [null, ...range(332, 369).map((ago) => addDays(today, -ago))];
      for (const region of ['flanders', 'wallonia', null] as const)
        for (const connectedOn of connections)
          for (const promisedOn of [null, addDays(today, -31), addDays(today, -30)])
            for (const checkedOn of checks)
              for (const [claimedOn, endedOn] of [
                [null, null],
                [today, null],
                [null, today],
              ] as const) {
                const card = {
                  kind: null,
                  region,
                  promisedOn,
                  connectedOn,
                  claimedOn,
                  checkedOn,
                  endedOn,
                };
                const count = powerDatesDue(card, today);
                if (count !== powerLines(card, region, today).length)
                  throw new Error(`Differs on ${today}: ${JSON.stringify(card)}`);
                seen.add(count);
              }
    }
    expect([...seen].sort()).toEqual([0, 1, 2]);
  });
});
