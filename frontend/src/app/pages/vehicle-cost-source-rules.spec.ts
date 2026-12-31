import type { ExpenseReceipt } from '../api/models';
import type { VehicleCost } from './vehicle-cost-rules';
import {
  divisionOf,
  invoiceSources,
  looksRecorded,
  nextLine,
  receiptSources,
  type ReceivedInvoice,
} from './vehicle-cost-source-rules';

// BC45, ADR 0215 amendment: synthetic invoices and receipts.
const invoice = (over: Partial<ReceivedInvoice> = {}): ReceivedInvoice => ({
  id: 'i1',
  kind: 'invoice',
  number: 'G-1',
  supplierName: 'Garage Example',
  issuedOn: '2026-12-01',
  netCents: 32_000,
  ...over,
});
const receipt = (over: Partial<ExpenseReceipt> = {}): ExpenseReceipt =>
  ({
    id: 'r1',
    spentOn: '2026-12-02',
    amountCents: 6_050,
    category: 'fuel',
    note: 'Typed by Robin Worker (demo)',
    supplierName: null,
    invoiceNumber: null,
    state: 'approved',
    submitterName: 'Robin Worker (demo)',
    ...over,
  }) as ExpenseReceipt;
const cost = (over: Partial<VehicleCost>): VehicleCost => ({
  id: 'c1',
  version: 1,
  vehicleId: 'v1',
  kind: 'service',
  costOn: '2026-12-01',
  amountCents: 100,
  reading: null,
  note: null,
  ...over,
});

describe('vehicle cost sources (BC45)', () => {
  it('offers invoices without VAT, newest first, without credit notes and old ones', () => {
    const found = invoiceSources(
      [
        invoice(),
        invoice({ id: 'i2', issuedOn: '2026-12-05', supplierName: 'x'.repeat(120) }),
        invoice({ id: 'i3', kind: 'credit-note' }),
        invoice({ id: 'i4', issuedOn: '2025-01-01' }),
      ],
      '2025-12-30',
    );
    expect(found.map(({ id }) => id)).toEqual(['i2', 'i1']);
    expect(found[0]?.note).toHaveLength(100);
    expect(found[1]).toMatchObject({ amountCents: 32_000, note: 'Garage Example G-1', kind: null });
  });

  it('offers a credit note as money back, apart from the costs', () => {
    const notes = [invoice(), invoice({ id: 'i3', kind: 'credit-note', netCents: 4_500 })];
    const [note, ...others] = invoiceSources(notes, '2025-12-30', 'credit-note');
    if (note === undefined) throw new Error('source');
    expect(others).toEqual([]);
    expect(note).toMatchObject({ id: 'i3', entry: 'credit', amountCents: 4_500 });
    // A cost with the same day and note is another line.
    const line = cost({ note: 'Garage Example G-1', amountCents: 1_500 });
    expect(looksRecorded(note, [line])).toBe(false);
    expect(nextLine(note, [line])).toBe(note);
    const back = { ...line, entry: 'credit' as const };
    expect(looksRecorded(note, [back])).toBe(true);
    expect(nextLine(note, [line, back])).toMatchObject({ amountCents: 3_000, entry: 'credit' });
  });

  it('offers approved receipts, never with the name or words of a worker', () => {
    const found = receiptSources([
      receipt(),
      receipt({ id: 'r2', state: 'submitted' }),
      receipt({ id: 'r3', category: 'parking', supplierName: 'Quayside', spentOn: '2026-12-01' }),
    ]);
    expect(found.map(({ id, kind, note }) => [id, kind, note])).toEqual([
      ['r1', 'fuel', null],
      ['r3', null, 'Quayside'],
    ]);
    expect(JSON.stringify(found)).not.toContain('Robin');
  });

  it('works out what is left of an invoice for the next vehicle', () => {
    const [one] = invoiceSources([invoice()], '2025-12-30');
    const [fuel] = receiptSources([receipt({ supplierName: 'Fuel Example' })]);
    if (one === undefined || fuel === undefined) throw new Error('sources');
    const share = (amountCents: number, over: Partial<VehicleCost> = {}) =>
      cost({ note: 'Garage Example G-1', amountCents, ...over });
    expect(nextLine(one, [])).toBe(one);
    const lines = [share(12_000, { kind: 'lease' }), share(5_000, { costOn: '2026-12-02' })];
    expect(divisionOf(one, lines)).toEqual({
      recordedCents: 12_000,
      restCents: 20_000,
      kind: 'lease',
    });
    expect(nextLine(one, lines)).toEqual({ ...one, amountCents: 20_000, kind: 'lease' });
    // Wholly recorded, or more than that: nothing is left, and choosing it again starts anew.
    expect(divisionOf(one, [share(40_000)]).restCents).toBe(0);
    expect(nextLine(one, [share(32_000)])).toBe(one);
    // A receipt has VAT in it, so what is left of it is not known.
    const paid = [cost({ costOn: '2026-12-02', note: 'Fuel Example', amountCents: 1_000 })];
    expect(nextLine(fuel, paid)).toBe(fuel);
  });

  it('marks what looks recorded: by note, or by amount without a supplier', () => {
    const [one] = invoiceSources([invoice()], '2025-12-30');
    const [fuel] = receiptSources([receipt()]);
    if (one === undefined || fuel === undefined) throw new Error('sources');
    // The share of one vehicle differs from the invoice's amount.
    expect(looksRecorded(one, [cost({ note: 'Garage Example G-1' })])).toBe(true);
    expect(looksRecorded(one, [cost({ note: 'G-1', amountCents: 32_000 })])).toBe(false);
    expect(looksRecorded(fuel, [cost({ costOn: '2026-12-02', amountCents: 6_050 })])).toBe(true);
    expect(looksRecorded(fuel, [cost({ costOn: '2026-12-03', amountCents: 6_050 })])).toBe(false);
  });
});
