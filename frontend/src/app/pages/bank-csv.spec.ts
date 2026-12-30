import { csvFile } from '../testing/synthetic-bank-file';
import { must } from '../testing/must';
import {
  proposeColumns,
  readCsvPayments,
  readTable,
  withoutAccounts,
  type CsvColumns,
  type CsvPayments,
} from './bank-csv';

const read = (content: string, columns: Partial<CsvColumns> = {}): CsvPayments => {
  const table = must(readTable(content));
  return readCsvPayments(table, { ...proposeColumns(table), ...columns });
};
const amounts = (...values: string[]): unknown => {
  const file = read(csvFile(values.map((value) => ['01/12/2026', value, '', '', ''])));
  return 'problem' in file ? file.problem : file.payments.map(({ cents }) => cents);
};
const days = (value: string): unknown => {
  const file = read(csvFile([[value, '1,00', '', '', '']]));
  return 'problem' in file ? file.problem : file.payments[0]?.day;
};

// BC66, ADR 0178. No real bank's layout: names and values are invented.
describe('reading a CSV export of a bank', () => {
  it('finds the column names below a title, and keeps the money that came in', () => {
    const file = read(
      csvFile([
        ['01/12/2026', '1.000,05', 'Customer; "Example"', 'BE00', 'Invoice 2026-0001'],
        ['02/12/2026', '-20,00', 'Shop Example', 'BE00', ''],
        ['', '', '', '', ''],
      ]),
    );
    expect(file).toEqual({
      skipped: 0,
      unsigned: false,
      payments: [
        {
          key: 'csv|2026-12-01|100005|Customer; "Example"|Invoice 2026-0001',
          day: '2026-12-01',
          cents: 100_005,
          payer: 'Customer; "Example"',
          text: 'Invoice 2026-0001',
        },
      ],
    });
  });

  it('keeps the money that went out: negative amounts, or a column of its own', () => {
    const out = (content: string): unknown => {
      const table = must(readTable(content, 'out'));
      const file = readCsvPayments(table, proposeColumns(table, 'out'), 'out');
      return 'problem' in file
        ? file.problem
        : [file.unsigned, file.payments.map(({ key, cents }) => [key, cents])];
    };
    expect(
      out(
        csvFile([
          ['01/12/2026', '1.000,05', 'Customer Example', 'BE00', ''],
          ['02/12/2026', '-20,00', 'Shop Example', 'BE00', 'A-1'],
        ]),
      ),
    ).toEqual([false, [['csv-out|2026-12-02|2000|Shop Example|A-1', 2_000]]]);
    const own = 'Datum;Debet;Credit;Begunstigde\n01/12/2026;20,00;;Shop Example\n01/12/2026;;9,00;';
    expect(out(own)).toEqual([true, [['csv-out|2026-12-01|2000|Shop Example|', 2_000]]]);
    expect(proposeColumns(must(readTable(own)))).toMatchObject({ amount: 2, payer: null });
  });

  it.each([
    ['Date comptable,Montant,Nom contrepartie,Compte contrepartie,Communication', 'French'],
    ['Booking date\tAmount\tCounterparty name\tCounterparty account\tMessage', 'English'],
  ])('proposes the columns of “%s” (%s)', (header) => {
    const separator = header.includes('\t') ? '\t' : ',';
    const row = ['2026-12-01', '12.50', 'Customer Example', 'BE00', 'Thanks'].join(separator);
    const table = must(readTable(`${header}\n${row}`));
    expect(proposeColumns(table)).toEqual({
      day: 0,
      amount: 1,
      payer: 2,
      text: 4,
      moreText: null,
      currency: null,
      status: null,
    });
    expect(readCsvPayments(table, proposeColumns(table))).toMatchObject({
      unsigned: true,
      payments: [{ day: '2026-12-01', cents: 1_250 }],
    });
  });

  it('is no table without column names, or when no name is a day or an amount', () => {
    expect(readTable('')).toBeNull();
    expect(readTable('day;amount\n1;2')).toBeNull();
    expect(readTable('01/12/2026;1,00;Customer Example;x')).toBeNull();
    expect(readTable('One, two, three\nfour, five, six')).toBeNull();
  });

  it('reads both decimal marks and refuses what can be read in two ways', () => {
    expect(amounts('1.234,56', '1.250')).toEqual([123_456, 125_000]);
    expect(amounts('1,234.56', '1.5')).toEqual([123_456, 150]);
    expect(amounts('1 234,5 EUR', '+7', '€ 8,10')).toEqual([123_450, 700, 810]);
    expect(amounts('1.234.567')).toEqual([123_456_700]);
    expect(amounts('12,00-', '3,00')).toEqual([300]);
    expect(amounts('1.250')).toBe('csv-amount');
    expect(amounts('1,50', '1.50')).toBe('csv-amount');
    expect(amounts('1,505', '2,00')).toBe('csv-amount');
    expect(amounts('about 3')).toBe('csv-amount');
  });

  it('reads the day first or the year first, and nothing else', () => {
    expect(days('1-2-2026')).toBe('2026-02-01');
    expect(days('2026/02/01')).toBe('2026-02-01');
    expect(days('01.02.2026 14:30')).toBe('2026-02-01');
    expect(days('12/31/2026')).toBe('csv-day');
    expect(days('01/02/26')).toBe('csv-day');
  });

  it('leaves out what the bank refused, and stops at another currency or a moved column', () => {
    const header = ['Datum', 'Bedrag', 'Tegenpartij', 'Munt', 'Status'];
    const file = (currency: string, status: string, ...more: string[]): CsvPayments =>
      read(csvFile([['01/12/2026', '5,00', 'X', currency, status, ...more]], header));
    expect(file('EUR', 'Geweigerd')).toMatchObject({ skipped: 1, payments: [] });
    expect(file('EUR', 'Uitgevoerd')).toMatchObject({ skipped: 0, payments: [{ cents: 500 }] });
    expect(file('USD', '')).toEqual({ problem: 'not-euro' });
    expect(file('EUR', '', 'rest')).toEqual({ problem: 'damaged' });
    expect(read(csvFile([['01/12/2026', '5,00', '', '', '']]), { amount: null })).toEqual({
      problem: 'columns',
    });
  });

  it('shows no account number and tells twins apart', () => {
    expect(withoutAccounts('From BE00 0000 0000 0000, invoice 2026-0001')).toBe(
      'From …, invoice 2026-0001',
    );
    expect(withoutAccounts('+++010/8068/17183+++')).toBe('+++010/8068/17183+++');
    const twin = ['01/12/2026', '5,00', 'Customer Example', '', ''];
    const file = read(csvFile([twin, twin]));
    expect('payments' in file && file.payments.map(({ key }) => key.split('#')[1])).toEqual([
      undefined,
      '2',
    ]);
  });
});
