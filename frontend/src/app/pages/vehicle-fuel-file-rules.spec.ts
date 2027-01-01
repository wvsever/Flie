import { must } from '../testing/must';
import { readTable } from './bank-csv';
import type { VehicleCost } from './vehicle-cost-rules';
import {
  alreadyRecorded,
  compareWithInvoice,
  fuelLines,
  proposeFuelColumns,
  readFuelRows,
  type FuelColumns,
  type FuelLine,
  type FuelRow,
} from './vehicle-fuel-file-rules';

// BC45, ADR 0215 amendment. No real card company's layout: names, plates and amounts are invented.
const TODAY = '2026-12-31';
const table = (...rows: string[]) => must(readTable(rows.join('\r\n')));
const named = (...header: string[]) => {
  const one = table(header.join(';'), header.map(() => 'x').join(';'));
  const columns = proposeFuelColumns(one);
  return Object.fromEntries(
    Object.entries(columns).map(([field, at]) => [field, at === null ? null : one.header[at]]),
  );
};
const HEAD = 'Datum;Nummerplaat;Bedrag excl. btw;Kilometerstand;Bestuurder';
const read = (rows: string[], columns: Partial<FuelColumns> = {}) => {
  const one = table(HEAD, ...rows);
  return readFuelRows(one, { ...proposeFuelColumns(one), ...columns }, TODAY);
};
const vans = [
  { id: 'v1', label: 'Van one', plate: '1-ABC-123', state: 'active' as const },
  { id: 'v2', label: 'Van two', plate: null, state: 'active' as const },
  { id: 'v3', label: 'Old van', plate: '1-OLD-999', state: 'archived' as const },
];
const row = (over: Partial<FuelRow>): FuelRow => ({
  day: '2026-12-01',
  vehicle: '1-ABC-123',
  cents: 5_000,
  reading: null,
  ...over,
});

describe('a fuel card’s file', () => {
  it('finds the columns by their names, the amount without VAT first', () => {
    expect(
      named(
        'Factuurdatum',
        'Transactiedatum',
        'Kaartnummer',
        'Nummerplaat',
        'Prijs per liter excl. btw',
        'Bedrag incl. btw',
        'Btw bedrag',
        'Bedrag excl. btw',
        'Kilometerstand',
      ),
    ).toEqual({
      day: 'Transactiedatum',
      vehicle: 'Nummerplaat',
      amount: 'Bedrag excl. btw',
      reading: 'Kilometerstand',
      currency: null,
    });
    expect(named('Date', 'Plaque', 'Montant TTC', 'Montant HTVA', 'Kilométrage')).toMatchObject({
      vehicle: 'Plaque',
      amount: 'Montant HTVA',
      reading: 'Kilométrage',
    });
    expect(named('Invoice date', 'Card number', 'Total amount')).toMatchObject({
      day: 'Invoice date',
      vehicle: 'Card number',
      amount: 'Total amount',
    });
  });

  it('reads days, amounts and readings, and leaves a total out', () => {
    expect(
      read([
        '01/12/2026 08:12;1-ABC-123;1.050,50;41.200;Jan (demo)',
        '02/12/2026;1ABC123;-10,00;0;Jan (demo)',
        ';;1.040,50;;',
      ]),
    ).toEqual({
      skipped: 1,
      rows: [
        { day: '2026-12-01', vehicle: '1-ABC-123', cents: 105_050, reading: 41_200 },
        { day: '2026-12-02', vehicle: '1ABC123', cents: -1_000, reading: null },
      ],
    });
  });

  it('refuses what it cannot read for certain', () => {
    const good = '01/12/2026;1-ABC-123;50,00;;';
    expect(read([good], { vehicle: null })).toEqual({ problem: 'columns' });
    expect(read(['01/12/2026;1-ABC-123;1.250;;'])).toEqual({ problem: 'amount', value: '1.250' });
    expect(read([good, '01/12/2026;1-ABC-123;fifty;;'])).toMatchObject({ problem: 'amount' });
    expect(read(['31/02/2026;1-ABC-123;50,00;;'])).toMatchObject({ problem: 'day' });
    // A day to come is a wrong column.
    expect(read(['01/01/2027;1-ABC-123;50,00;;'])).toMatchObject({ problem: 'day' });
    expect(read([`${good};extra`])).toEqual({ problem: 'damaged' });
    const dollars = table('Date;Plate;Amount;Currency', '01/12/2026;X;5,00;USD');
    expect(readFuelRows(dollars, proposeFuelColumns(dollars), TODAY)).toEqual({
      problem: 'currency',
    });
  });

  it('adds up per vehicle and month, with the last reading', () => {
    const { lines, unknown } = fuelLines(
      [
        row({ day: '2026-11-30', reading: 40_000 }),
        // Typed wrongly at the pump early in the month: a later reading counts.
        row({ day: '2026-12-02', reading: 420_000 }),
        row({ day: '2026-12-20', vehicle: '1abc 123', cents: 2_500, reading: 42_000 }),
        row({ day: '2026-12-28', cents: -500 }),
        row({ vehicle: 'van TWO', cents: 700 }),
        row({ vehicle: '1-OLD-999', cents: 900 }),
        row({ vehicle: '', cents: 100 }),
      ],
      vans,
    );
    expect(lines).toEqual([
      expect.objectContaining({ key: 'v1|2026-11', costOn: '2026-11-30', reading: 40_000 }),
      expect.objectContaining({ key: 'v2|2026-12', cents: 700, reading: null }),
      {
        key: 'v1|2026-12',
        vehicleId: 'v1',
        costOn: '2026-12-28',
        cents: 7_000,
        count: 3,
        reading: 42_000,
      },
    ]);
    // A vehicle no longer in use takes no new costs; the office can choose another.
    expect(unknown).toEqual([
      { value: '1-OLD-999', count: 1, cents: 900 },
      { value: '', count: 1, cents: 100 },
    ]);
  });

  it('adds what the office assigned, and nothing where two vehicles share a name', () => {
    const rows = [row({ vehicle: 'CARD-7', cents: 300 }), row({ cents: 200 })];
    expect(fuelLines(rows, vans, { 'CARD-7': 'v1' }).lines).toMatchObject([
      { vehicleId: 'v1', cents: 500, count: 2 },
    ]);
    const twins = [...vans, { ...must(vans[0]), id: 'v9' }];
    expect(fuelLines([row({})], twins)).toMatchObject({ lines: [], unknown: [{ count: 1 }] });
    // Bought and corrected.
    expect(fuelLines([row({}), row({ cents: -5_000 })], vans).lines).toEqual([]);
  });

  it('knows a line that is recorded, and other lines of its kind that month', () => {
    const line: FuelLine = {
      key: 'v1|2026-12',
      vehicleId: 'v1',
      costOn: '2026-12-28',
      cents: 7_000,
      count: 3,
      reading: null,
    };
    const cost = (over: Partial<VehicleCost>): VehicleCost => ({
      id: 'c',
      version: 1,
      vehicleId: 'v1',
      kind: 'fuel',
      costOn: '2026-12-28',
      amountCents: 7_000,
      reading: null,
      note: null,
      ...over,
    });
    expect(alreadyRecorded(line, 'fuel', [cost({})])).toEqual({ same: true, otherCents: 7_000 });
    expect(alreadyRecorded(line, 'fuel', [cost({ costOn: '2026-12-03' })]).same).toBe(false);
    expect(alreadyRecorded(line, 'fuel', [cost({ entry: 'credit' })])).toEqual({
      same: false,
      otherCents: -7_000,
    });
    const elsewhere = [cost({ vehicleId: 'v2' }), cost({ kind: 'tax' })];
    expect(alreadyRecorded(line, 'fuel', elsewhere)).toEqual({ same: false, otherCents: 0 });
  });
});

describe('a fuel file beside its invoice (BC45)', () => {
  it('tells rounding, a column with VAT and a real difference apart', () => {
    const of = (fileCents: number, rows: number) =>
      compareWithInvoice(fileCents, rows, { netCents: 10_000, vatCents: 2_100 });
    expect(of(10_000, 4)).toEqual({ outcome: 'same', differenceCents: 0 });
    // Four rows can be off by half a cent each.
    expect(of(9_998, 4)).toEqual({ outcome: 'rounding', differenceCents: 2 });
    expect(of(9_997, 4).outcome).toBe('more');
    expect(of(10_003, 4).outcome).toBe('less');
    expect(of(12_100, 1).outcome).toBe('with-vat');
    expect(of(12_102, 4).outcome).toBe('with-vat');
    expect(of(12_103, 4).outcome).toBe('less');
    expect(compareWithInvoice(500, 1, { netCents: 400, vatCents: 0 }).outcome).toBe('less');
  });
});
