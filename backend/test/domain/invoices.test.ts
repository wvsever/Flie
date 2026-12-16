import { describe, expect, it } from 'vitest';
import {
  divideRounded,
  dueOn,
  formatNumber,
  hoursFromMinutes,
  invoiceTotals,
  lineNet,
  readBlock,
  readQuantity,
  readText,
  readUnitPrice,
  shareOf,
  taxOn,
  weekKey,
  withinCap,
  withinLimit,
} from '../../src/domain/invoices';

// B3, ADR 0068: one rounding rule, to the nearest cent with halves away from zero, applied once
// per line net, once per tax group and once per progress share.
describe('invoice rounding', () => {
  it('rounds halves away from zero and everything else to the nearest whole number', () => {
    for (let numerator = -2000; numerator <= 2000; numerator += 1) {
      for (const denominator of [1, 2, 3, 7, 10, 60, 1000, 10_000]) {
        const exact = numerator / denominator;
        const expected = Math.sign(exact) * Math.floor(Math.abs(exact) + 0.5);
        expect(
          Number(divideRounded(BigInt(numerator), BigInt(denominator))),
          `${numerator}/${denominator}`,
        ).toBe(expected === 0 ? 0 : expected);
      }
    }
  });

  it('refuses a zero or negative divisor', () => {
    expect(() => divideRounded(1n, 0n)).toThrow(RangeError);
    expect(() => divideRounded(1n, -5n)).toThrow(RangeError);
  });

  it('works out a line net from thousandths and cents, rounded once', () => {
    expect(lineNet(1000, 4550)).toBe(4550); // 1 × €45.50
    expect(lineNet(2500, 1999)).toBe(4998); // 2.5 × €19.99 = 49.975 → 49.98
    expect(lineNet(333, 4500)).toBe(1499); // 0.333 h × €45 = 14.985 → 14.99
    expect(lineNet(1, 1)).toBe(0); // 0.001 × 1 cent
    expect(lineNet(500, 1)).toBe(1); // half a cent rounds up
    expect(lineNet(1000, -1250)).toBe(-1250); // a discount
    expect(lineNet(-2500, 1999)).toBe(-4998); // a credit rounds away from zero too
    expect(lineNet(-500, 1)).toBe(-1);
  });

  it('stays exact where floating point would not', () => {
    // 1,000,000 units at €1,000,000.00: 10^9 thousandths × 10^8 cents overflows a double's integers.
    expect(lineNet(1_000_000_000, 100_000_000)).toBe(100_000_000_000_000);
    expect(withinLimit(lineNet(1_000_000_000, 100_000_000))).toBe(false);
    expect(lineNet(1_000_000_000, 100)).toBe(100_000_000);
  });

  it('rounds tax once per group, not per line', () => {
    // Three lines of €0.05 at 21%: per line 1.05 → 1 cent each (3), on the sum 15 × 0.21 = 3.15 → 3.
    const lines = [5, 5, 5].map((net) => ({
      netCents: net,
      taxLabel: '21%',
      taxRateBasisPoints: 2100,
    }));
    expect(invoiceTotals(lines)).toEqual({
      groups: [{ taxLabel: '21%', taxRateBasisPoints: 2100, netCents: 15, taxCents: 3 }],
      netCents: 15,
      taxCents: 3,
      grossCents: 18,
    });
    // Seven lines of €0.07 at 6%: on the sum 49 × 0.06 = 2.94 → 3 (per line it would be 0).
    const small = Array.from({ length: 7 }, () => ({
      netCents: 7,
      taxLabel: '6%',
      taxRateBasisPoints: 600,
    }));
    expect(invoiceTotals(small).taxCents).toBe(3);
  });

  it('groups tax per rate, in the order first met, whatever the label', () => {
    const totals = invoiceTotals([
      { netCents: 100_000, taxLabel: '21%', taxRateBasisPoints: 2100 },
      { netCents: 50_000, taxLabel: '6% renovation', taxRateBasisPoints: 600 },
      { netCents: 20_000, taxLabel: 'Reverse charge', taxRateBasisPoints: 0 },
      { netCents: 33_333, taxLabel: '21%', taxRateBasisPoints: 2100 },
      { netCents: 10_000, taxLabel: 'Other 21%', taxRateBasisPoints: 2100 },
      { netCents: 5_000, taxLabel: 'Exempt', taxRateBasisPoints: 0 },
    ]);
    expect(
      totals.groups.map((g) => [g.taxLabel, g.taxRateBasisPoints, g.netCents, g.taxCents]),
    ).toEqual([
      // 143,333 × 0.21 = 30,099.93 → 30,100, rounded once for the rate (per label it was 28,000 + 2,100).
      ['21% / Other 21%', 2100, 143_333, 30_100],
      ['6% renovation', 600, 50_000, 3_000],
      ['Reverse charge / Exempt', 0, 25_000, 0],
    ]);
    expect(totals.netCents).toBe(218_333);
    expect(totals.taxCents).toBe(33_100);
    expect(totals.grossCents).toBe(251_433);
  });

  it('rounds once per rate, not once per label, when two labels share a rate', () => {
    // Two codes at 21%, each with a net of 2 cents: per label 0.42 → 0 twice, per rate 0.84 → 1.
    const totals = invoiceTotals([
      { netCents: 2, taxLabel: 'A', taxRateBasisPoints: 2100 },
      { netCents: 2, taxLabel: 'B', taxRateBasisPoints: 2100 },
    ]);
    expect(totals.groups).toEqual([
      { taxLabel: 'A / B', taxRateBasisPoints: 2100, netCents: 4, taxCents: 1 },
    ]);
    // A credit note at one rate rounds the negative sum once, halves away from zero.
    expect(
      invoiceTotals([
        { netCents: -2, taxLabel: 'A', taxRateBasisPoints: 2100 },
        { netCents: -2, taxLabel: 'B', taxRateBasisPoints: 2100 },
      ]).taxCents,
    ).toBe(-1);
  });

  it('nets a full credit note to the negative of the invoice', () => {
    const invoice = [
      { netCents: 4998, taxLabel: '21%', taxRateBasisPoints: 2100 },
      { netCents: 1499, taxLabel: '21%', taxRateBasisPoints: 2100 },
      { netCents: 333, taxLabel: '6%', taxRateBasisPoints: 600 },
    ];
    const credit = invoice.map((line) => ({ ...line, netCents: -line.netCents }));
    const a = invoiceTotals(invoice);
    const b = invoiceTotals(credit);
    expect(b.grossCents).toBe(-a.grossCents);
    expect(b.taxCents).toBe(-a.taxCents);
    expect(invoiceTotals([...invoice, ...credit]).grossCents).toBe(0);
  });

  it('works out tax on a net amount', () => {
    expect(taxOn(10_000, 2100)).toBe(2100);
    expect(taxOn(1, 5000)).toBe(1); // half a cent rounds up
    expect(taxOn(-1, 5000)).toBe(-1);
    expect(taxOn(12_345, 0)).toBe(0);
    expect(taxOn(12_345, 10_000)).toBe(12_345);
  });

  it('works out a progress share of the contract value', () => {
    expect(shareOf(12_000_000, 3000)).toBe(3_600_000); // 30% of €120,000
    expect(shareOf(10_001, 3333)).toBe(3333); // 3,333.3333 → 3,333
    expect(shareOf(3, 5000)).toBe(2); // 1.5 → 2
    expect(shareOf(12_000_000, 10_000)).toBe(12_000_000);
  });

  it('turns minutes into thousandths of an hour', () => {
    expect(hoursFromMinutes(60)).toBe(1000);
    expect(hoursFromMinutes(45)).toBe(750);
    expect(hoursFromMinutes(20)).toBe(333);
    expect(hoursFromMinutes(40)).toBe(667);
    expect(hoursFromMinutes(1)).toBe(17);
    expect(hoursFromMinutes(2280)).toBe(38_000);
  });
});

describe('invoice numbers and dates', () => {
  it('prints invoice and credit note numbers in their own series', () => {
    expect(formatNumber('invoice', 2026, 1)).toBe('2026-0001');
    expect(formatNumber('invoice', 2026, 12_345)).toBe('2026-12345');
    expect(formatNumber('credit-note', 2027, 42)).toBe('C2027-0042');
  });

  it('works out the due day from the payment term', () => {
    expect(dueOn('2026-12-07', 30)).toBe('2027-01-06');
    expect(dueOn('2026-12-07', 0)).toBe('2026-12-07');
    expect(dueOn('2026-12-07', null)).toBeNull();
  });

  it('keys an approved week and checks a cap', () => {
    expect(weekKey('w-1', '2026-06-08')).toBe('w-1/2026-06-08');
    expect(withinCap(600, 1680, 2280)).toBe(true);
    expect(withinCap(600, 1681, 2280)).toBe(false);
  });
});

describe('invoice input', () => {
  it('reads one line of text and a block of lines', () => {
    expect(readText('  Harbour   Lane ', 'f', 20, true)).toEqual({
      ok: true,
      value: 'Harbour Lane',
    });
    expect(readText('', 'f', 20, true)).toEqual({ ok: false, field: 'f', reason: 'required' });
    expect(readText(null, 'f', 20, false)).toEqual({ ok: true, value: null });
    expect(readText('x'.repeat(21), 'f', 20, false)).toMatchObject({ ok: false, reason: 'length' });
    expect(readText(5, 'f', 20, false)).toMatchObject({ ok: false, reason: 'text' });
    expect(readBlock(' 1 Example Street \r\n\n 9999  Exampletown ', 'a', 300)).toEqual({
      ok: true,
      value: '1 Example Street\n9999 Exampletown',
    });
  });

  it('reads prices and quantities as whole numbers in range', () => {
    expect(readUnitPrice(4550, false)).toEqual({ ok: true, value: 4550 });
    expect(readUnitPrice(-100, false)).toMatchObject({ ok: false });
    expect(readUnitPrice(-100, true)).toEqual({ ok: true, value: -100 });
    expect(readUnitPrice(45.5, false)).toMatchObject({ ok: false });
    expect(readQuantity(0)).toMatchObject({ ok: false });
    expect(readQuantity(1)).toEqual({ ok: true, value: 1 });
    expect(readQuantity(1_000_000_001)).toMatchObject({ ok: false });
  });
});
