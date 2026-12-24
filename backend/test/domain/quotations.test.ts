import { describe, expect, it } from 'vitest';
import {
  budgetRevision,
  canMove,
  LINE_AMOUNT_MAX_CENTS,
  lineNetCents,
  LINES_PER_REVISION,
  mulDivHalfUp,
  QUANTITY_MAX_THOUSANDTHS,
  quotationTotals,
  NO_SAFETY_PLAN,
  PLAN_APPROACH_MAX,
  readLines,
  readSafetyPlan,
  REVISION_STATES,
  taxCents,
  UNIT_AMOUNT_MAX_CENTS,
} from '../../src/domain/quotations';

// B1, ADR 0067: one rounding rule, line then totals, in whole cents and thousandths.

/** An independent reference: exact decimal arithmetic on strings, rounded half up. */
function reference(a: number, b: number, d: number): number {
  const product = BigInt(a) * BigInt(b);
  const quotient = product / BigInt(d);
  const remainder = product % BigInt(d);
  return Number(remainder * 2n >= BigInt(d) ? quotient + 1n : quotient);
}

const CODE_A = '11111111-1111-4111-8111-111111111111';
const CODE_B = '22222222-2222-4222-8222-222222222222';
const line = (
  quantityThousandths: number,
  unitPriceCents: number,
  taxCodeId = CODE_A,
  taxRateBasisPoints = 2100,
  unitCostCents: number | null = null,
) => ({
  quantityThousandths,
  unitPriceCents,
  unitCostCents,
  taxCodeId,
  taxLabel: taxCodeId === CODE_A ? 'Company rate A' : 'Company rate B',
  taxRateBasisPoints,
});

describe('quotation rounding', () => {
  it('rounds a line half up to a whole cent', () => {
    // 1.5 × €0.01 = 1.5 cents → 2; 0.5 × €0.01 = 0.5 cents → 1; 0.499 × €0.01 → 0.
    expect(lineNetCents(1500, 1)).toBe(2);
    expect(lineNetCents(500, 1)).toBe(1);
    expect(lineNetCents(499, 1)).toBe(0);
    expect(lineNetCents(2500, 1)).toBe(3);
    // 2.333 h × €45.00 = 104.985 € → €104.99.
    expect(lineNetCents(2333, 4500)).toBe(10499);
    // 0.125 m³ × €99.99 = 12.49875 € → €12.50.
    expect(lineNetCents(125, 9999)).toBe(1250);
    // Whole units are exact.
    expect(lineNetCents(3000, 12345)).toBe(37035);
    expect(lineNetCents(1000, 0)).toBe(0);
  });

  it('agrees with an exact reference on every half-cent boundary and around it', () => {
    for (let quantity = 1; quantity <= 3000; quantity += 1)
      for (const price of [1, 3, 5, 7, 11, 49, 50, 51, 99, 101, 333, 999, 1001, 4999])
        expect(lineNetCents(quantity, price)).toBe(reference(quantity, price, 1000));
  });

  it('rounds tax half up once per rate', () => {
    // €0.50 at 21% = 10.5 cents → 11; €0.02 at 6% = 0.12 → 0; €0.25 at 6% = 1.5 → 2.
    expect(taxCents(50, 2100)).toBe(11);
    expect(taxCents(2, 600)).toBe(0);
    expect(taxCents(25, 600)).toBe(2);
    expect(taxCents(0, 2100)).toBe(0);
    expect(taxCents(12345, 0)).toBe(0);
    expect(taxCents(12345, 10000)).toBe(12345);
    for (let base = 0; base <= 5000; base += 1)
      for (const rate of [0, 1, 50, 600, 1200, 2100, 9999])
        expect(taxCents(base, rate)).toBe(reference(base, rate, 10000));
  });

  it('adds rounded lines, then taxes each code on its sum, not line by line', () => {
    // Three lines of 0.5 cent each: each rounds to 1 cent, net 3 cents.
    // Tax at 21% on 3 cents = 0.63 → 1 cent (line by line it would be 0 + 0 + 0).
    const totals = quotationTotals([line(500, 1), line(500, 1), line(500, 1)]);
    expect(totals).toMatchObject({ netCents: 3, taxCents: 1, grossCents: 4 });
    expect(totals.byRate).toEqual([
      {
        label: 'Company rate A',
        rateBasisPoints: 2100,
        baseCents: 3,
        taxCents: 1,
      },
    ]);
  });

  it('keeps each rate apart', () => {
    const totals = quotationTotals([
      line(1000, 10050, CODE_A, 2100),
      line(2000, 2525, CODE_B, 600),
      line(1000, 1, CODE_A, 2100),
    ]);
    // 21%: 10050 + 1 = 10051 × 21% = 2110.71 → 2111. 6%: 5050 × 6% = 303.
    expect(totals.byRate.map((each) => [each.baseCents, each.taxCents])).toEqual([
      [10051, 2111],
      [5050, 303],
    ]);
    expect(totals).toMatchObject({ netCents: 15101, taxCents: 2414, grossCents: 17515 });
  });

  it('taxes two codes at the same rate once, on their joint sum', () => {
    // Each code has 2 cents at 21%: per code 0.42 → 0 twice; per rate 0.84 → 1.
    const totals = quotationTotals([line(1000, 2, CODE_A, 2100), line(1000, 2, CODE_B, 2100)]);
    expect(totals.byRate).toEqual([
      {
        label: 'Company rate A / Company rate B',
        rateBasisPoints: 2100,
        baseCents: 4,
        taxCents: 1,
      },
    ]);
    expect(totals).toMatchObject({ netCents: 4, taxCents: 1, grossCents: 5 });
  });

  it('recomputes many lines exactly as a reference sum would', () => {
    let seed = 7;
    const next = (max: number): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed % max;
    };
    for (let run = 0; run < 50; run += 1) {
      const lines = Array.from({ length: LINES_PER_REVISION }, () =>
        line(
          1 + next(50_000),
          next(200_000),
          next(2) === 0 ? CODE_A : CODE_B,
          next(2) === 0 ? 2100 : 600,
          next(3) === 0 ? null : next(150_000),
        ),
      );
      // Each code keeps the rate of its first line, as a real code has one rate.
      const fixed = lines.map((each) => ({
        ...each,
        taxRateBasisPoints: each.taxCodeId === CODE_A ? 2100 : 600,
      }));
      const totals = quotationTotals(fixed);
      const nets = fixed.map((each) =>
        reference(each.quantityThousandths, each.unitPriceCents, 1000),
      );
      const net = nets.reduce((sum, each) => sum + each, 0);
      const baseA = fixed.reduce(
        (sum, each, index) => sum + (each.taxCodeId === CODE_A ? (nets[index] ?? 0) : 0),
        0,
      );
      const tax = reference(baseA, 2100, 10000) + reference(net - baseA, 600, 10000);
      expect(totals.netCents).toBe(net);
      expect(totals.taxCents).toBe(tax);
      expect(totals.grossCents).toBe(net + tax);
      const anyMissing = fixed.some((each) => each.unitCostCents === null);
      if (anyMissing) {
        expect(totals.costCents).toBeNull();
        expect(totals.marginCents).toBeNull();
      } else {
        const cost = fixed.reduce(
          (sum, each) => sum + reference(each.quantityThousandths, each.unitCostCents ?? 0, 1000),
          0,
        );
        expect(totals.costCents).toBe(cost);
        expect(totals.marginCents).toBe(net - cost);
      }
    }
  });

  it('works out cost and margin when every line has a cost', () => {
    const totals = quotationTotals([
      line(8000, 4500, CODE_A, 2100, 3000),
      line(2500, 1999, CODE_A, 2100, 1500),
    ]);
    // Net 36000 + 4997.5→4998 = 40998; cost 24000 + 3750 = 27750; margin 13248.
    expect(totals).toMatchObject({ netCents: 40998, costCents: 27750, marginCents: 13248 });
  });

  it('answers zero for no lines', () => {
    expect(quotationTotals([])).toEqual({
      netCents: 0,
      taxCents: 0,
      grossCents: 0,
      costCents: 0,
      marginCents: 0,
      byRate: [],
    });
  });

  it('stays exact at the largest amounts', () => {
    expect(mulDivHalfUp(QUANTITY_MAX_THOUSANDTHS, UNIT_AMOUNT_MAX_CENTS, 1000)).toBe(
      1_000_000_000_000_000,
    );
    expect(Number.isSafeInteger(LINES_PER_REVISION * LINE_AMOUNT_MAX_CENTS * 2)).toBe(true);
  });
});

describe('quotation lines and states', () => {
  const good = {
    id: '33333333-3333-4333-8333-333333333333',
    kind: 'machine',
    description: '  Mini   excavator  ',
    quantityThousandths: 6000,
    unit: 'hour',
    unitPriceCents: 6500,
    unitCostCents: 4000,
    taxCodeId: CODE_A,
  };

  it('reads a line, trims its text and keeps a missing cost as unknown', () => {
    expect(readLines([good])).toEqual([
      { ...good, description: 'Mini excavator', prevention: null },
    ]);
    expect(readLines([{ ...good, prevention: true }])).toMatchObject([{ prevention: true }]);
    expect(readLines([{ ...good, unitCostCents: undefined }])).toEqual([
      { ...good, description: 'Mini excavator', unitCostCents: null, prevention: null },
    ]);
  });

  it('refuses bad lines with the field that is wrong', () => {
    const at = (patch: Record<string, unknown>) => readLines([{ ...good, ...patch }]);
    expect(at({ kind: 'travel' })).toEqual({ field: 'lines[0].kind', reason: 'unknown-kind' });
    expect(at({ unit: 'furlong' })).toEqual({ field: 'lines[0].unit', reason: 'unknown-unit' });
    expect(at({ quantityThousandths: 0 })).toMatchObject({ field: 'lines[0].quantityThousandths' });
    expect(at({ quantityThousandths: 1.5 })).toMatchObject({
      field: 'lines[0].quantityThousandths',
    });
    expect(at({ unitPriceCents: -1 })).toMatchObject({ field: 'lines[0].unitPriceCents' });
    expect(at({ unitCostCents: 12.5 })).toMatchObject({ field: 'lines[0].unitCostCents' });
    expect(at({ description: '   ' })).toMatchObject({ field: 'lines[0].description' });
    expect(at({ prevention: 1 })).toEqual({ field: 'lines[0].prevention', reason: 'boolean' });
    expect(at({ taxCodeId: 'standard' })).toMatchObject({ field: 'lines[0].taxCodeId' });
    expect(
      at({ quantityThousandths: QUANTITY_MAX_THOUSANDTHS, unitPriceCents: UNIT_AMOUNT_MAX_CENTS }),
    ).toEqual({ field: 'lines[0].unitPriceCents', reason: 'line-too-large' });
    expect(readLines([good, good])).toEqual({ field: 'lines[1].id', reason: 'duplicate' });
    expect(readLines('lines')).toEqual({ field: 'lines', reason: 'required' });
    const many = Array.from({ length: LINES_PER_REVISION + 1 }, () => ({
      ...good,
      id: crypto.randomUUID(),
    }));
    expect(readLines(many)).toEqual({ field: 'lines', reason: 'too-many-lines' });
  });

  it('reads the safety plan, keeping what a request leaves out (BC59)', () => {
    const plan = {
      requested: true,
      reference: 'VGP-3',
      parts: null,
      approach: 'Edge protection first.\nThen the roof.',
    };
    expect(readSafetyPlan(undefined, plan)).toBe(plan);
    expect(
      readSafetyPlan(
        { ...plan, reference: ' VGP-3 ', approach: ` ${plan.approach}\r\n` },
        NO_SAFETY_PLAN,
      ),
    ).toEqual(plan);
    // Switched off: the texts stay for when it is switched on again.
    expect(readSafetyPlan({ requested: false }, plan)).toEqual({ ...plan, requested: false });
    expect(readSafetyPlan({ approach: '  ' }, plan)).toEqual({ ...plan, approach: null });
    const refused = (raw: unknown) => readSafetyPlan(raw, plan);
    expect(refused('yes')).toEqual({ field: 'safetyPlan', reason: 'object' });
    expect(refused({ requested: 1 })).toMatchObject({ field: 'safetyPlan.requested' });
    expect(refused({ reference: 'x'.repeat(61) })).toMatchObject({ field: 'safetyPlan.reference' });
    expect(refused({ parts: 'x'.repeat(301) })).toMatchObject({ field: 'safetyPlan.parts' });
    expect(readSafetyPlan({ approach: 'x'.repeat(PLAN_APPROACH_MAX) }, plan)).toMatchObject({
      requested: true,
    });
    expect(refused({ approach: 'x'.repeat(PLAN_APPROACH_MAX + 1) })).toMatchObject({
      field: 'safetyPlan.approach',
    });
  });

  it('moves a draft to review, and a version in review to accepted or rejected, and no further', () => {
    const allowed = REVISION_STATES.flatMap((from) =>
      REVISION_STATES.filter((to) => canMove(from, to)).map((to) => `${from}→${to}`),
    );
    expect(allowed).toEqual(['draft→in-review', 'in-review→accepted', 'in-review→rejected']);
  });

  it('takes the accepted version with the highest number as the budget', () => {
    expect(
      budgetRevision([
        { id: 'a', state: 'accepted', number: 1 },
        { id: 'b', state: 'rejected', number: 2 },
        { id: 'c', state: 'accepted', number: 3 },
        { id: 'd', state: 'draft', number: 4 },
      ])?.id,
    ).toBe('c');
    expect(budgetRevision([{ id: 'a', state: 'in-review', number: 1 }])).toBeNull();
  });
});
