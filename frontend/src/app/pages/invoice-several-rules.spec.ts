import { severalLines, type Filled } from './invoice-several-rules';

const week = {
  workerId: 'w1',
  workerName: 'Robin (synthetic)',
  weekStart: '2026-06-08',
  approvedMinutes: 2280,
  billedMinutes: 600,
};
const material = {
  id: 'm1',
  workOrderId: 'o1',
  workOrderTitle: 'Repair the wall',
  item: 'Bricks',
  quantityThousandths: 200_000,
  unit: 'piece',
  bookedAt: '2026-06-09T08:00:00Z',
  reversed: false,
  billedOn: null,
};
const order = {
  id: 'o2',
  title: 'Replace the gutter',
  plannedOn: '2026-06-10',
  state: 'accepted',
  signedVersion: null,
  billedOn: null,
};
const filled = (typed: Record<string, string>, over: Partial<Filled> = {}): Filled => ({
  weeks: [week],
  materials: [material],
  orders: [order],
  typed: new Map(Object.entries(typed)),
  rate: '45',
  taxCodeId: 't1',
  existing: 0,
  describeWeek: (day) => `Labour ${day}`,
  ...over,
});
const WEEK = 'week/w1/2026-06-08';

describe('several invoice lines at once', () => {
  it('makes a line for each field filled in and for nothing else', () => {
    expect(
      severalLines(filled({ [WEEK]: '7:30', 'order/o2': '350,50', 'material/m1': ' ' })),
    ).toEqual([
      {
        key: WEEK,
        body: {
          kind: 'labour',
          workerId: 'w1',
          week: '2026-06-08',
          minutes: 450,
          unitPriceCents: 4500,
          taxCodeId: 't1',
          description: 'Labour 2026-06-08',
        },
      },
      {
        key: 'order/o2',
        body: {
          kind: 'fixed',
          description: 'Replace the gutter',
          quantityThousandths: 1000,
          unit: 'lump-sum',
          unitPriceCents: 35_050,
          taxCodeId: 't1',
          workOrderId: 'o2',
        },
      },
    ]);
    expect(severalLines(filled({ 'material/m1': '1.20' }, { rate: '' }))).toEqual([
      {
        key: 'material/m1',
        body: { kind: 'material', bookingId: 'm1', unitPriceCents: 120, taxCodeId: 't1' },
      },
    ]);
  });

  it('names what to correct, and the field', () => {
    const refusal = (typed: Record<string, string>, over: Partial<Filled> = {}): unknown =>
      severalLines(filled(typed, over));
    expect(refusal({})).toEqual({ refused: 'invoiceSeveral.nothing', field: '' });
    expect(refusal({ [WEEK]: 'x' })).toEqual({ refused: 'invoices.hoursWrong', field: WEEK });
    // 28 hours are left; the whole week was 38.
    expect(refusal({ [WEEK]: '28:01' })).toEqual({
      refused: 'invoices.refused.over-cap',
      field: WEEK,
    });
    expect(refusal({ [WEEK]: '28' }, { rate: '' })).toEqual({
      refused: 'invoices.priceWrong',
      field: 'rate',
    });
    expect(refusal({ 'material/m1': 'x' })).toEqual({
      refused: 'invoices.priceWrong',
      field: 'material/m1',
    });
    expect(refusal({ 'order/o2': '-5' })).toEqual({
      refused: 'invoices.priceWrong',
      field: 'order/o2',
    });
    expect(refusal({ [WEEK]: '1' }, { taxCodeId: '' })).toEqual({
      refused: 'invoices.taxNeeded',
      field: 'tax',
    });
    expect(refusal({ [WEEK]: '1' }, { existing: 200 })).toEqual({
      refused: 'invoices.refused.too-many-lines',
      field: '',
    });
  });
});
