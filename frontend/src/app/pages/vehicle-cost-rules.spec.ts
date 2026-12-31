import { costCsv, costYears, vehicleTotals, type VehicleCost } from './vehicle-cost-rules';

// BC45, ADR 0215: totals of synthetic lines.
const cost = (over: Partial<VehicleCost>): VehicleCost => ({
  id: 'c1',
  version: 1,
  vehicleId: 'v1',
  kind: 'fuel',
  costOn: '2026-03-01',
  amountCents: 8_000,
  reading: null,
  note: null,
  ...over,
});

describe('vehicle costs', () => {
  it('lists this year also without a line, newest first', () => {
    expect(costYears([cost({}), cost({ costOn: '2024-01-02' })], '2027-01-01')).toEqual([
      '2027',
      '2026',
      '2024',
    ]);
  });

  it('adds up per vehicle and kind, the most expensive first', () => {
    const totals = vehicleTotals([
      cost({ reading: 41_000 }),
      cost({ amountCents: 9_000, reading: 42_500 }),
      cost({ kind: 'insurance', amountCents: 60_000 }),
      cost({ vehicleId: 'v2', kind: 'service', amountCents: 90_000, reading: 10 }),
    ]);
    expect(totals).toEqual([
      {
        vehicleId: 'v2',
        totalCents: 90_000,
        kinds: [{ kind: 'service', cents: 90_000 }],
        distance: null,
      },
      {
        vehicleId: 'v1',
        totalCents: 77_000,
        kinds: [
          { kind: 'insurance', cents: 60_000 },
          { kind: 'fuel', cents: 17_000 },
        ],
        distance: 1_500,
      },
    ]);
    expect(vehicleTotals([])).toEqual([]);
  });

  it('takes money back off the kind and the total, also below zero', () => {
    const back = cost({ entry: 'credit', amountCents: 3_000 });
    expect(vehicleTotals([cost({ entry: 'cost' }), back])[0]).toMatchObject({
      totalCents: 5_000,
      kinds: [{ kind: 'fuel', cents: 5_000 }],
    });
    const [refund] = vehicleTotals([back]);
    expect(refund).toMatchObject({ totalCents: -3_000, kinds: [{ kind: 'fuel', cents: -3_000 }] });
    expect(costCsv([back], () => undefined)).toContain('"fuel","-30","EUR"');
  });

  it('writes the file in day order, leaves an unknown reading empty and disarms a formula', () => {
    const lines = costCsv(
      [
        cost({ id: 'b', costOn: '2026-05-02', reading: 5, note: '=1+1' }),
        cost({ id: 'a', amountCents: 1_250 }),
      ],
      () => ({ label: 'Van (demo)', plate: null, unit: 'km' }),
    ).split('\r\n');
    expect(lines[1]).toBe('"2026-03-01","Van (demo)","","fuel","12.5","EUR","","",""');
    expect(lines[2]).toBe('"2026-05-02","Van (demo)","","fuel","80","EUR","5","km","\'=1+1"');
  });
});
