import type { ExpenseReceipt } from '../api/models';
import {
  costByProject,
  formatEuro,
  parseEuroCents,
  plainEuro,
  RECEIPT_CSV_COLUMNS,
  receiptsCsv,
  resubmissionPath,
  sitesOn,
  toRepay,
} from './expense-receipts';

const BASE: ExpenseReceipt = {
  id: 'r1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12 (demo)',
  projectId: 'p1',
  projectLabel: 'Harbour Lane renovation (demo)',
  workOrderId: null,
  workOrderTitle: null,
  spentOn: '2026-11-30',
  amountCents: 1250,
  category: 'parking',
  note: null,
  supplierName: null,
  invoiceNumber: null,
  hasImage: true,
  state: 'approved',
  decisionReason: null,
  decidedByName: 'Sam Supervisor (demo)',
  decidedAt: '2026-12-01T09:00:00.000Z',
  repaidOn: null,
  repaymentNotNeeded: false,
  version: 2,
  submittedAt: '2026-11-30T16:00:00.000Z',
  submitterName: 'Robin Worker (demo)',
  workerId: 'w1',
  mine: false,
  rejections: [],
};

describe('the sites of the day a receipt is for (ADR 0037 amendment)', () => {
  const periods = [
    {
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane 12 (demo)',
      from: '2026-11-15',
      to: '2026-12-03',
    },
    { worksiteId: 's2', worksiteLabel: 'Depot (demo)', from: '2026-11-15', to: '2026-11-20' },
    {
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane 12 (demo)',
      from: '2026-01-05',
      to: '2026-11-10',
    },
  ];

  it('offers each site the person worked on that day once, and none on a day without', () => {
    expect(sitesOn(periods, '2026-11-18')).toEqual([
      { id: 's1', label: 'Harbour Lane 12 (demo)' },
      { id: 's2', label: 'Depot (demo)' },
    ]);
    expect(sitesOn(periods, '2026-11-20')).toHaveLength(2);
    expect(sitesOn(periods, '2026-11-21')).toEqual([{ id: 's1', label: 'Harbour Lane 12 (demo)' }]);
    expect(sitesOn(periods, '2026-11-12')).toEqual([]);
    expect(sitesOn(periods, '2026-01-05')).toEqual([{ id: 's1', label: 'Harbour Lane 12 (demo)' }]);
    expect(sitesOn([], '2026-12-03')).toEqual([]);
  });

  it('sends a correction to the receipt it corrects', () => {
    expect(resubmissionPath('r1')).toBe('/expense-receipts/r1/resubmission');
  });
});

describe('expense receipts on the device', () => {
  it('reads euro typed with a comma or a point', () => {
    expect(parseEuroCents('12,5')).toBe(1250);
    expect(parseEuroCents(' 12.05 ')).toBe(1205);
    expect(parseEuroCents('7')).toBe(700);
    for (const bad of ['', '0', '0,00', '12,345', '-3', 'ten', '1.000,00', '100000,01'])
      expect(parseEuroCents(bad), bad).toBeNull();
    expect(parseEuroCents('100000')).toBe(10_000_000);
  });

  it('formats amounts for people and for files', () => {
    expect(formatEuro(1250, 'en')).toBe('€12.50');
    expect(plainEuro(1205)).toBe('12.05');
    expect(plainEuro(5)).toBe('0.05');
  });

  it('counts only approved receipts as project costs', () => {
    const costs = costByProject([
      BASE,
      { ...BASE, id: 'r2', amountCents: 250 },
      { ...BASE, id: 'r3', state: 'rejected', amountCents: 9999 },
      { ...BASE, id: 'r4', state: 'submitted', amountCents: 500 },
      { ...BASE, id: 'r5', projectId: null, projectLabel: null, amountCents: 300 },
    ]);
    expect(costs).toEqual([
      { projectId: 'p1', projectLabel: 'Harbour Lane renovation (demo)', cents: 1500, count: 2 },
      { projectId: null, projectLabel: null, cents: 300, count: 1 },
    ]);
  });

  it('lists per person what is approved and not paid back, oldest first', () => {
    const people = toRepay([
      { ...BASE, id: 'r2', spentOn: '2026-12-02' },
      { ...BASE, id: 'r1', spentOn: '2026-12-01' },
      { ...BASE, id: 'r3', repaidOn: '2026-12-11' },
      { ...BASE, id: 'r4', state: 'submitted' },
      { ...BASE, id: 'r5', workerId: null, submitterName: 'Alex Admin (demo)' },
    ]);
    expect(people.map((one) => [one.name, one.receipts.map((receipt) => receipt.id)])).toEqual([
      ['Alex Admin (demo)', ['r5']],
      ['Robin Worker (demo)', ['r1', 'r2']],
    ]);
  });

  it('lists approved receipts only in the accountant’s file, with the worker reference', () => {
    const csv = receiptsCsv(
      [
        {
          ...BASE,
          id: 'r2',
          spentOn: '2026-12-01',
          note: '=SUM(A1)',
          category: 'fuel',
          hasImage: false,
        },
        {
          ...BASE,
          hasImage: true,
          supplierName: 'Quayside Parking (demo)',
          invoiceNumber: 'QP-7',
          repaidOn: '2026-12-11',
        },
        { ...BASE, id: 'r3', state: 'rejected', decisionReason: 'Private (demo)' },
      ],
      'https://flie.example.invalid',
    );
    const lines = csv.split('\r\n');
    expect(lines[0]).toBe(RECEIPT_CSV_COLUMNS.map((column) => `"${column}"`).join(','));
    expect(lines).toHaveLength(4);
    expect(lines[1]).toContain('"2026-11-30","12.50","EUR","parking"');
    expect(lines[1]).toContain('"w1","Robin Worker (demo)"');
    // A note that looks like a formula is neutralised.
    expect(lines[2]).toContain(`"'=SUM(A1)"`);
    // A link to the photo in Flie, which opens only when signed in; none once it is deleted.
    expect(lines[1]).toContain(
      `"https://flie.example.invalid/api/v1/expense-receipts/${BASE.id}/image"`,
    );
    expect(lines[2]?.endsWith(',"","","",""')).toBe(true);
    // Supplier, invoice number and repayment come last, so the earlier columns keep their place.
    expect(RECEIPT_CSV_COLUMNS.slice(-3)).toEqual(['supplierName', 'invoiceNumber', 'repaidOn']);
    expect(lines[1]?.endsWith('/image","Quayside Parking (demo)","QP-7","2026-12-11"')).toBe(true);
    expect(csv).not.toContain('r3');
  });
});
