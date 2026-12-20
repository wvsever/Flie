import {
  amountText,
  budgetOf,
  lineNetCents,
  parseAmountCents,
  parseRateBasisPoints,
  quantityText,
  quotationTotals,
  taxCents,
} from './quotations';

// B1, ADR 0067: the browser's totals use the rule the server applies again on save. These are
// the same examples as backend/test/domain/quotations.test.ts.
const A = '11111111-1111-4111-8111-111111111111';
const B = '22222222-2222-4222-8222-222222222222';
const line = (q: number, p: number, code = A, rate = 2100, cost: number | null = null) => ({
  quantityThousandths: q,
  unitPriceCents: p,
  unitCostCents: cost,
  taxCodeId: code,
  taxLabel: code,
  taxRateBasisPoints: rate,
});

describe('quotation totals in the browser (B1)', () => {
  it('rounds each line half up to a cent', () => {
    expect(lineNetCents(1500, 1)).toBe(2);
    expect(lineNetCents(500, 1)).toBe(1);
    expect(lineNetCents(499, 1)).toBe(0);
    expect(lineNetCents(2333, 4500)).toBe(10499);
    expect(lineNetCents(125, 9999)).toBe(1250);
    expect(taxCents(50, 2100)).toBe(11);
    expect(taxCents(25, 600)).toBe(2);
  });

  it('taxes each rate once on the sum of its rounded lines', () => {
    expect(quotationTotals([line(500, 1), line(500, 1), line(500, 1)])).toMatchObject({
      netCents: 3,
      taxCents: 1,
      grossCents: 4,
    });
    const totals = quotationTotals([
      line(1000, 10050, A, 2100),
      line(2000, 2525, B, 600),
      line(1000, 1, A, 2100),
    ]);
    expect(totals).toMatchObject({ netCents: 15101, taxCents: 2414, grossCents: 17515 });
  });

  it('taxes two codes at the same rate once, like the server', () => {
    const totals = quotationTotals([line(1000, 2, A, 2100), line(1000, 2, B, 2100)]);
    expect(totals.byRate).toEqual([
      { label: `${A} / ${B}`, rateBasisPoints: 2100, baseCents: 4, taxCents: 1 },
    ]);
    expect(totals.taxCents).toBe(1);
  });

  it('knows the margin only when every line has a cost', () => {
    expect(
      quotationTotals([line(8000, 4500, A, 2100, 3000), line(2500, 1999, A, 2100, 1500)]),
    ).toMatchObject({ netCents: 40998, costCents: 27750, marginCents: 13248 });
    expect(quotationTotals([line(1000, 100), line(1000, 100, A, 2100, 50)])).toMatchObject({
      costCents: null,
      marginCents: null,
    });
  });

  it('reads amounts, rates and quantities as typed and writes them back', () => {
    expect(parseAmountCents('12,5')).toBe(1250);
    expect(parseAmountCents('€ 0')).toBe(0);
    expect(parseAmountCents('1.234')).toBeNull();
    expect(parseAmountCents('-3')).toBeNull();
    expect(parseRateBasisPoints('21')).toBe(2100);
    expect(parseRateBasisPoints('5,5 %')).toBe(550);
    expect(parseRateBasisPoints('100.01')).toBeNull();
    expect(amountText(1250)).toBe('12.50');
    expect(amountText(7)).toBe('0.07');
    expect(quantityText(2500)).toBe('2.5');
    expect(quantityText(3000)).toBe('3');
    expect(quantityText(1)).toBe('0.001');
  });

  it('takes the accepted version with the highest number as the budget', () => {
    expect(
      budgetOf([
        { state: 'accepted', number: 1 },
        { state: 'accepted', number: 3 },
        { state: 'draft', number: 4 },
      ])?.number,
    ).toBe(3);
  });
});
