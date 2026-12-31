import type { VehicleView } from '../api/models';
import { servicesDue } from './vehicle-service-rules';

// BC45, ADR 0215 amendment: which vehicles are due for a service. Synthetic data.
const van = (id: string, over: Partial<VehicleView>): VehicleView => ({
  id,
  label: `Van ${id} (demo)`,
  plate: null,
  unit: 'km',
  state: 'active',
  version: 1,
  fuel: null,
  category: null,
  euroStandard: null,
  n1Class: null,
  firstRegisteredOn: null,
  lastReading: null,
  assignments: [],
  ...over,
});
const due = (...vehicles: VehicleView[]) =>
  servicesDue(vehicles, '2026-12-29', 14).map(({ vehicle, day, reading }) => [
    vehicle.id,
    day,
    reading,
  ]);

describe('servicesDue', () => {
  it('names a day within the period or passed, and none after it', () => {
    expect(
      due(
        van('a', { serviceDueOn: '2027-01-12' }),
        van('b', { serviceDueOn: '2027-01-13' }),
        van('c', { serviceDueOn: '2026-11-01' }),
      ),
    ).toEqual([
      ['c', '2026-11-01', null],
      ['a', '2027-01-12', null],
    ]);
  });

  it('names a reading from 1,000 before it, and nothing without a trip', () => {
    expect(
      due(
        van('a', { serviceDueReading: 50_000, lastReading: 49_000 }),
        van('b', { serviceDueReading: 50_000, lastReading: 48_999 }),
        van('c', { serviceDueReading: 50_000 }),
      ),
    ).toEqual([['a', null, 50_000]]);
  });

  it('takes a higher reading typed with the costs, and never a lower one', () => {
    expect(
      due(
        van('a', { serviceDueReading: 50_000, costReading: 49_000 }),
        van('b', { serviceDueReading: 50_000, lastReading: 40_000, costReading: 49_200 }),
        van('c', { serviceDueReading: 50_000, lastReading: 49_500, costReading: 30_000 }),
        van('d', { serviceDueReading: 50_000, lastReading: 40_000, costReading: 48_999 }),
        van('e', { serviceDueReading: 50_000, costReading: null }),
      ).map(([id]) => id),
    ).toEqual(['a', 'b', 'c']);
  });

  it('leaves out archived vehicles, those without a service, and an older server', () => {
    expect(
      due(
        van('a', { serviceDueOn: '2026-12-29', state: 'archived' }),
        van('b', { serviceDueOn: null, serviceDueReading: null, lastReading: 9 }),
        van('c', { lastReading: 9 }),
      ),
    ).toEqual([]);
  });
});
