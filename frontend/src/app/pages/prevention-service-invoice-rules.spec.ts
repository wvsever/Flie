import {
  billedTotal,
  contractSupplier,
  numbersOf,
  suppliersSince,
  type ServiceInvoice,
} from './prevention-service-invoice-rules';

const invoice = (
  number: string,
  issuedOn: string,
  netCents: number,
  more: Partial<ServiceInvoice> = {},
): ServiceInvoice => ({
  id: number,
  kind: 'invoice',
  number,
  supplierName: 'Prevention Example (demo)',
  issuedOn,
  netCents,
  ...more,
});

describe('supplier invoices of the prevention service (BC107)', () => {
  const list = [
    invoice('A-1', '2026-02-01', 60_000),
    invoice('A-2', '2026-08-01', 50_000, { supplierName: ' prevention  example (DEMO)' }),
    invoice('A-3', '2026-09-01', 10_000, { kind: 'credit-note' }),
    invoice('B-1', '2026-03-01', 5_000, { supplierName: 'Bricks (demo)' }),
    invoice('A-0', '2023-01-01', 1),
  ];

  it('puts the documents of one name together, newest first, without the old ones', () => {
    const suppliers = suppliersSince(list, '2024-12-31');
    expect(suppliers.map(({ key }) => key)).toEqual(['bricks (demo)', 'prevention example (demo)']);
    expect(suppliers[1]?.documents.map(({ number }) => number)).toEqual(['A-3', 'A-2', 'A-1']);
  });

  it('finds the supplier of the contract, and none when two could be it', () => {
    const named = (...names: string[]) =>
      suppliersSince(
        names.map((supplierName) => invoice(supplierName, '2026-01-01', 1, { supplierName })),
        '2025-01-01',
      );
    expect(contractSupplier(named('Prevent', 'Bricks'), 'PREVENT')).toBe('prevent');
    expect(contractSupplier(named('Prevent vzw', 'Bricks'), 'Prevent')).toBe('prevent vzw');
    expect(contractSupplier(named('Prevent'), 'Prevent vzw')).toBe('prevent');
    expect(contractSupplier(named('Prevent vzw', 'Prevent nv'), 'Prevent')).toBe('');
    expect(contractSupplier(named('Preventing'), 'Prevent')).toBe('');
    expect(contractSupplier(named('Prevent'), null)).toBe('');
  });

  it('adds invoices up and takes a credit note off', () => {
    expect(billedTotal(list.slice(0, 3))).toBe(100_000);
    expect(billedTotal([])).toBe(0);
  });

  it('writes the numbers oldest first, within what the server keeps', () => {
    expect(numbersOf(list.slice(0, 3))).toBe('A-1 + A-2 + A-3');
    const long = ['1', '2', '3'].map((n) => invoice(n.repeat(25), `2026-0${n}-01`, 1));
    expect(numbersOf(long)).toBe(`${'1'.repeat(25)} + ${'2'.repeat(25)} + …`);
    expect(numbersOf([invoice('9'.repeat(80), '2026-01-01', 1)])).toHaveLength(60);
  });
});
