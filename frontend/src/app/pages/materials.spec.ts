import type { Material } from '../api/models';
import { canReverse, knownItems, parseQuantity, totals } from './materials';

const row = (over: Partial<Material>): Material => ({
  id: 'r1',
  workOrderId: 'o1',
  item: 'Tile adhesive',
  quantityThousandths: 2000,
  unit: 'bag',
  reversesId: null,
  reversedById: null,
  bookedByName: 'Robin',
  bookedAt: '2026-12-02T09:00:00.000Z',
  mine: true,
  ...over,
});

describe('materials on a work order', () => {
  it('reads what a person typed as thousandths, with a comma or a point', () => {
    expect(parseQuantity('2')).toBe(2000);
    expect(parseQuantity(' 2,5 ')).toBe(2500);
    expect(parseQuantity('0.125')).toBe(125);
    expect(parseQuantity('1000000')).toBe(1_000_000_000);
    for (const bad of ['', '0', '0,000', '-1', '1.2345', '1e3', 'two', '1 000', '10000000'])
      expect(parseQuantity(bad), bad).toBeNull();
  });

  it('nets reversals per item and unit, ignoring case, and leaves out what nets to zero', () => {
    const rows = [
      row({ id: 'a' }),
      row({ id: 'b', item: 'tile ADHESIVE', quantityThousandths: 500 }),
      row({ id: 'c', item: 'Tile adhesive', unit: 'kilogram', quantityThousandths: 3000 }),
      row({ id: 'd', item: 'Grout', quantityThousandths: 1000, reversedById: 'e' }),
      row({ id: 'e', item: 'Grout', quantityThousandths: -1000, reversesId: 'd' }),
    ];
    expect(totals(rows)).toEqual([
      { item: 'Tile adhesive', unit: 'bag', quantityThousandths: 2500 },
      { item: 'Tile adhesive', unit: 'kilogram', quantityThousandths: 3000 },
    ]);
    expect(knownItems(rows)).toEqual(['Tile adhesive', 'Grout']);
  });

  it('offers Undo only on a row still standing, and to a worker only for their own', () => {
    expect(canReverse(row({}), false)).toBe(true);
    expect(canReverse(row({ mine: false }), false)).toBe(false);
    expect(canReverse(row({ mine: false }), true)).toBe(true);
    expect(canReverse(row({ reversedById: 'x' }), true)).toBe(false);
    expect(canReverse(row({ reversesId: 'x', quantityThousandths: -2000 }), true)).toBe(false);
  });
});
