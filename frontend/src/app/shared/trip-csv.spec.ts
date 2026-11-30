import type { Trip } from '../api/models';
import { TRIP_CSV_COLUMNS, csvField, totalsByUnit, tripsCsv } from './trip-csv';

const trip = (overrides: Partial<Trip> = {}): Trip => ({
  id: 't1',
  vehicleId: 'v1',
  vehicleLabel: 'Van 1 (demo)',
  plate: '1-ABC-123',
  unit: 'km',
  workerId: 'w1',
  workerName: 'Robin Worker (demo)',
  tripDate: '2026-11-30',
  startReading: 1000,
  endReading: 1042,
  recordedStartReading: 1000,
  recordedEndReading: 1042,
  purpose: 'site',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12 (demo)',
  recordedBy: 'u1',
  recordedAt: '2026-11-30T16:00:00.000Z',
  version: 1,
  corrections: [],
  ...overrides,
});

describe('trip CSV', () => {
  it('has one stable header and one line per trip, in date and reading order', () => {
    const csv = tripsCsv([
      trip({ id: 'late', tripDate: '2026-11-30', startReading: 1042, endReading: 1050 }),
      trip({ id: 'early', tripDate: '2026-11-29', startReading: 900, endReading: 1000 }),
      trip({ id: 'first', tripDate: '2026-11-30' }),
    ]);
    const lines = csv.split('\r\n');
    expect(lines[0]).toBe(TRIP_CSV_COLUMNS.map((column) => `"${column}"`).join(','));
    expect(lines.slice(1, 4).map((line) => line.split(',').at(-1))).toEqual([
      '"early"',
      '"first"',
      '"late"',
    ]);
    expect(lines[2]).toContain('"1000","1042","42","1000","1042","0",""');
    expect(csv.endsWith('\r\n')).toBe(true);
  });

  it('keeps the recorded readings and the last correction’s reason beside the corrected ones', () => {
    const csv = tripsCsv([
      trip({
        endReading: 1024,
        version: 2,
        corrections: [
          {
            id: 'c1',
            tripId: 't1',
            previousStartReading: 1000,
            previousEndReading: 1042,
            startReading: 1000,
            endReading: 1024,
            reason: 'Typed "42" instead of "24"',
            correctedBy: 'u2',
            correctedByName: 'Alex Admin (demo)',
            correctedAt: '2026-12-01T08:00:00.000Z',
          },
        ],
      }),
    ]);
    expect(csv).toContain('"1000","1024","24","1000","1042","1","Typed ""42"" instead of ""24"""');
  });

  it('neutralises spreadsheet formulas in text, not in numbers', () => {
    expect(csvField('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`);
    expect(csvField('-1 van')).toBe(`"'-1 van"`);
    expect(csvField(-1)).toBe('"-1"');
    expect(tripsCsv([trip({ vehicleLabel: '@van' })])).toContain(`"'@van"`);
  });

  it('totals distance per unit, never adding kilometres to miles', () => {
    expect(
      totalsByUnit([
        trip(),
        trip({ id: 't2', startReading: 1042, endReading: 1050 }),
        trip({ id: 't3', unit: 'mi', startReading: 10, endReading: 15 }),
      ]),
    ).toEqual([
      { unit: 'km', distance: 50 },
      { unit: 'mi', distance: 5 },
    ]);
  });
});
