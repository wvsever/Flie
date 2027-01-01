import { describe, expect, it } from 'vitest';
import {
  addMonths,
  APPLIANCE_KINDS,
  BOILER_VISITS,
  COOLING_VISITS,
  FUELS,
  GAS_GROUPS,
  maintenanceTasks,
  type Appliance,
  type ApplianceVisit,
} from '../../../frontend/src/app/pages/maintenance-rules';
import { maintenanceDue, monthsLater } from '../../src/domain/maintenance-dates';
import { addDays } from '../../src/domain/timesheets';

// The weekly e-mail counts on the server what the Overview counts from the browser's rules (BC57,
// ADR 0116): this compares the two, so a rule changed on one side only fails here.
const TODAY = '2026-12-14';
const UNTIL = addDays(TODAY, 30);
const REGIONS = ['flanders', 'brussels', 'wallonia', null] as const;

const visit = (
  kind: ApplianceVisit['kind'],
  doneOn: string,
  reportedOn: string | null = null,
): ApplianceVisit => ({
  id: `${kind}-${doneOn}`,
  applianceId: 'a',
  doneOn,
  kind,
  workerId: null,
  workerName: null,
  workerNumber: null,
  companyNumber: null,
  reference: null,
  refrigerant: null,
  quantityGrams: null,
  reason: null,
  gasOrigin: null,
  gasSource: null,
  findings: null,
  parts: null,
  reportedOn,
  recordedAt: '2026-01-01T00:00:00Z',
});
const EMPTY: Appliance = {
  id: 'a',
  worksiteId: 's',
  kind: 'boiler',
  label: 'Synthetic appliance',
  identifier: null,
  buildYear: null,
  fuel: null,
  powerWatts: null,
  refrigerant: null,
  gasGroup: null,
  chargeGrams: null,
  co2eKg: null,
  sealed: null,
  residential: null,
  leakDetection: null,
  marketProof: null,
  endedOn: null,
  version: 1,
  visits: [],
};
const counted = new Map<string, number>();
let compared = 0;
/** Compares only what differs, because a test per case would be slow. */
function compare(change: Partial<Appliance>): void {
  const appliance = { ...EMPTY, ...change };
  for (const region of REGIONS) {
    const listed = maintenanceTasks([appliance], () => region).filter(
      ({ by }) => by !== null && by <= UNTIL,
    );
    for (const { kind } of listed) counted.set(kind, (counted.get(kind) ?? 0) + 1);
    compared += 1;
    const here = maintenanceDue({ ...appliance, region }, UNTIL);
    if (here !== listed.length)
      expect(here, `${String(region)} ${JSON.stringify(change)}`).toBe(listed.length);
  }
}

describe('maintenance the weekly office e-mail counts', () => {
  it('adds months as the browser does', () => {
    for (let day = '2024-01-01'; day < '2028-01-01'; day = addDays(day, 1))
      for (const months of [1, 3, 6, 12, 24])
        expect(monthsLater(day, months), day).toBe(addMonths(day, months));
  });

  it('counts a boiler’s services and reports as the Overview does', () => {
    const near = [-1, 0, 1, 29, 30, 31, 32, 60, 90, 95, 365, 730];
    const starts = [
      ...near.map((days) => addDays(TODAY, -days)),
      // Around the last day counted, one and two years after the visit, with and without margin.
      ...[-1, 0, 1].flatMap((shift) =>
        [12, 24, 15, 27].map((months) => addDays(monthsLater(UNTIL, -months), shift)),
      ),
      '2024-06-30',
      '2024-07-01',
      '2024-11-30',
      '2024-12-01',
    ];
    for (const fuel of [null, ...FUELS])
      for (const powerWatts of [null, 19_999, 20_000])
        for (const endedOn of [null, '2026-12-01']) {
          const facts = { fuel, powerWatts, endedOn };
          compare(facts);
          for (const first of starts)
            for (const kind of BOILER_VISITS) {
              compare({ ...facts, visits: [visit(kind, first)] });
              compare({ ...facts, visits: [visit(kind, first, first)] });
              for (const second of starts)
                compare({ ...facts, visits: [visit('full-service', second), visit(kind, first)] });
            }
        }
  });

  it('counts leak checks and the check after a repair as the Overview does', () => {
    const days = [0, 1, 31, 91, 183, 335, 365, 700, 731].map((ago) => addDays(TODAY, -ago));
    const histories: ApplianceVisit[][] = [
      [],
      ...days.flatMap((day) => COOLING_VISITS.map((kind) => [visit(kind, day)])),
      ...days.flatMap((day) =>
        days.flatMap((other) => [
          [visit('leak-check', day), visit('leak-repair', other)],
          [visit('installed', day), visit('leak-check', other)],
        ]),
      ),
    ];
    const flags = [null, true, false];
    for (const kind of ['heat-pump'] as const)
      for (const gasGroup of [null, ...GAS_GROUPS])
        for (const co2eKg of [null, 4_999, 5_000, 10_000, 50_000, 500_000])
          for (const chargeGrams of [null, 999, 1_000, 2_000, 3_000, 10_000, 100_000])
            for (const sealed of flags)
              for (const residential of flags)
                for (const leakDetection of [null, true]) {
                  const facts = { kind, gasGroup, co2eKg, chargeGrams };
                  // Every rhythm with one check; the histories only for a few, below.
                  compare({
                    ...facts,
                    sealed,
                    residential,
                    leakDetection,
                    visits: [visit('leak-check', addDays(TODAY, -160))],
                  });
                }
    for (const kind of APPLIANCE_KINDS)
      for (const co2eKg of [5_000, 50_000, 500_000])
        for (const leakDetection of [null, true])
          for (const endedOn of [null, TODAY])
            for (const visits of histories)
              if (kind !== 'boiler')
                compare({
                  kind,
                  gasGroup: 'hfc',
                  co2eKg,
                  sealed: false,
                  leakDetection,
                  endedOn,
                  visits,
                });
  });

  it('compared every kind of job', () => {
    expect([...counted.keys()].sort()).toEqual(['leak-check', 'recheck', 'report', 'service']);
    expect(compared).toBeGreaterThan(10_000);
  });
});
