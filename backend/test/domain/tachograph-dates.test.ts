import { describe, expect, it } from 'vitest';
import { cardsDue, vehiclesDue } from '../../../frontend/src/app/pages/tachograph-rules';
import { driverCardDue, tachographDue } from '../../src/domain/tachograph-dates';
import { addDays } from '../../src/domain/timesheets';

// The weekly e-mail counts on the server what the Overview counts from the browser's rules (BC119):
// this compares the two, so a rule changed on one side only fails here.
const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

describe('tachographs in the weekly office e-mail', () => {
  // Days after a month's end, a leap day and a new year, where counting in months differs.
  const DAYS = ['2026-12-31', '2027-02-24', '2028-02-29', '2028-04-23'];

  it('counts a vehicle exactly when the Overview does', () => {
    let [due, all] = [0, 0];
    for (const today of DAYS) {
      const downloads = [null, ...range(45, 65).map((ago) => addDays(today, -ago))];
      const inspections = [null, ...range(695, 735).map((ago) => addDays(today, -ago))];
      for (const needed of [true, false])
        for (const downloadedOn of downloads)
          for (const inspectedOn of inspections) {
            const tachograph = { needed, downloadedOn, inspectedOn, version: 1 };
            const line = { vehicleId: 'v', label: 'v', plate: null, tachograph };
            const counts = tachographDue(tachograph, today);
            if (counts !== (vehiclesDue({ today, vehicles: [line] }).length === 1))
              throw new Error(`Differs on ${today}: ${JSON.stringify(tachograph)}`);
            all += 1;
            due += counts ? 1 : 0;
          }
    }
    expect(all).toBe(7392);
    expect(due).toBeGreaterThan(0);
    expect(due).toBeLessThan(all / 2);
  });

  it('counts a driver’s card exactly when the Overview does', () => {
    const today = '2027-02-24';
    const seen = new Set<boolean>();
    for (const downloadedOn of [null, ...range(0, 30).map((ago) => addDays(today, -ago))])
      for (const endsOn of [null, ...range(-5, 65).map((ahead) => addDays(today, ahead))]) {
        const card = { workerId: 'w', engagementId: 'e', downloadedOn, endsOn };
        const counts = driverCardDue(card, today);
        expect(counts, JSON.stringify(card)).toBe(cardsDue([card], today).length === 1);
        seen.add(counts);
      }
    expect(seen.size).toBe(2);
  });
});
