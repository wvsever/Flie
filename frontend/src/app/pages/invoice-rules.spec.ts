import type { BillableSources, InvoiceDetail, InvoiceLine } from '../api/models';
import {
  divideRounded,
  hoursFromMinutes,
  invoiceCsv,
  lineNet,
  billsBothWays,
  overQuoted,
  parseBasisPoints,
  parseCents,
  parseDecimal,
  parseMinutes,
  parseThousandths,
  plainAmount,
  plainQuantity,
  type QuotedLine,
  shareOf,
  taxOn,
  totalsOf,
  unbilledMinutes,
  unbilledThousandths,
  unclaimedCents,
  unitKey,
} from './invoice-rules';

// B3, ADR 0068: the browser works out the same figures as the server, with the same rule.
describe('invoice rules', () => {
  it('rounds halves away from zero, exactly as the server does', () => {
    for (let numerator = -1500; numerator <= 1500; numerator += 1) {
      for (const denominator of [1, 2, 3, 60, 1000, 10_000]) {
        const exact = numerator / denominator;
        const expected = Math.sign(exact) * Math.floor(Math.abs(exact) + 0.5);
        expect(Number(divideRounded(BigInt(numerator), BigInt(denominator)))).toBe(
          expected === 0 ? 0 : expected,
        );
      }
    }
  });

  it('works out nets, tax, shares and hours like the server', () => {
    expect(lineNet(2500, 1999)).toBe(4998);
    expect(lineNet(12_500, 3999)).toBe(49_988);
    expect(lineNet(-28_000, 4500)).toBe(-126_000);
    expect(taxOn(3_694_988, 2100)).toBe(775_947);
    expect(shareOf(12_000_000, 3000)).toBe(3_600_000);
    expect(hoursFromMinutes(20)).toBe(333);
    expect(hoursFromMinutes(1680)).toBe(28_000);
  });

  it('totals by tax label and rate, rounding tax once per group', () => {
    const lines = [5, 5, 5].map((net) => ({
      netCents: net,
      taxLabel: '21%',
      taxRateBasisPoints: 2100,
    }));
    expect(totalsOf(lines)).toEqual({
      groups: [{ taxLabel: '21%', taxRateBasisPoints: 2100, netCents: 15, taxCents: 3 }],
      netCents: 15,
      taxCents: 3,
      grossCents: 18,
    });
    expect(
      totalsOf([
        { netCents: 100_000, taxLabel: '21%', taxRateBasisPoints: 2100 },
        { netCents: 20_000, taxLabel: 'Reverse charge', taxRateBasisPoints: 0 },
      ]).grossCents,
    ).toBe(141_000);
  });

  it('groups tax per rate like the server, rounding once per rate', () => {
    const totals = totalsOf([
      { netCents: 2, taxLabel: 'A', taxRateBasisPoints: 2100 },
      { netCents: 20_000, taxLabel: 'Reverse charge', taxRateBasisPoints: 0 },
      { netCents: 2, taxLabel: 'B', taxRateBasisPoints: 2100 },
    ]);
    // 4 cents × 21% = 0.84 → 1 once for the rate; per label it would be 0.42 → 0 twice.
    expect(totals.groups).toEqual([
      { taxLabel: 'A / B', taxRateBasisPoints: 2100, netCents: 4, taxCents: 1 },
      { taxLabel: 'Reverse charge', taxRateBasisPoints: 0, netCents: 20_000, taxCents: 0 },
    ]);
    expect(totalsOf([{ netCents: -6, taxLabel: 'A', taxRateBasisPoints: 2100 }]).taxCents).toBe(-1);
  });

  it('reads amounts as people type them', () => {
    expect(parseCents('45')).toBe(4500);
    expect(parseCents('45,5')).toBe(4550);
    expect(parseCents('45.50')).toBe(4550);
    expect(parseCents('€ 1.234,56')).toBe(123_456);
    expect(parseCents('1,234.56')).toBe(123_456);
    expect(parseCents('1 234,56')).toBe(123_456);
    expect(parseCents('1.234')).toBe(123_400);
    expect(parseCents('12.345.678')).toBe(1_234_567_800);
    expect(parseCents('-12,50')).toBeNull();
    expect(parseCents('-12,50', true)).toBe(-1250);
    expect(parseCents('45,555')).toBe(4_555_500);
    expect(parseCents('4,5,5')).toBeNull();
    expect(parseCents('abc')).toBeNull();
    expect(parseCents('')).toBeNull();
    expect(parseDecimal('1.2.3,4', 2)).toBe(12_340);
  });

  it('reads quantities, percentages and hours', () => {
    expect(parseThousandths('12,5')).toBe(12_500);
    expect(parseThousandths('0,125')).toBe(125);
    expect(parseThousandths('0')).toBeNull();
    expect(parseBasisPoints('30%')).toBe(3000);
    expect(parseBasisPoints('12,5 %')).toBe(1250);
    expect(parseBasisPoints('12,5%')).toBe(1250);
    expect(parseBasisPoints('100%')).toBe(10_000);
    expect(parseBasisPoints('101%')).toBeNull();
    expect(parseMinutes('7:30')).toBe(450);
    expect(parseMinutes('7,5')).toBe(450);
    expect(parseMinutes('0,25')).toBe(15);
    expect(parseMinutes('7:75')).toBeNull();
  });

  it('writes plain amounts and quantities for accounting tools', () => {
    expect(plainAmount(126_050)).toBe('1260.50');
    expect(plainAmount(-126_050)).toBe('-1260.50');
    expect(plainAmount(-5)).toBe('-0.05');
    expect(plainAmount(0)).toBe('0.00');
    expect(plainQuantity(12_500)).toBe('12.5');
    expect(plainQuantity(-28_000)).toBe('-28');
    expect(plainQuantity(333)).toBe('0.333');
  });

  const line = (over: Partial<InvoiceLine> = {}): InvoiceLine => ({
    id: 'l1',
    invoiceId: 'i1',
    position: 1,
    kind: 'labour',
    description: 'Labour, week of 8 June',
    quantityThousandths: 10_000,
    unit: 'hour',
    unitPriceCents: 4500,
    netCents: 45_000,
    taxCodeId: 't1',
    taxLabel: '21%',
    taxRateBasisPoints: 2100,
    taxNote: null,
    sourceKind: 'approved-week',
    sourceId: 'w1',
    sourceKey: 'w1/2026-06-08',
    sourceQuantity: 600,
    sourceRevision: 1,
    creditsLineId: null,
    releasedByLineId: null,
    creditedBy: null,
    vat: null,
    ...over,
  });

  const detail = (
    over: Partial<InvoiceDetail['invoice']> = {},
    lines = [line()],
  ): InvoiceDetail => ({
    invoice: {
      id: 'i1',
      kind: 'invoice',
      projectId: 'p1',
      creditsInvoiceId: null,
      billToName: '=Example Client (synthetic)',
      billToAddress: '2 Client Road',
      billToVatNumber: null,
      customerReference: 'PO-7',
      note: null,
      paymentTermDays: 30,
      state: 'issued',
      number: '2026-0001',
      issuedOn: '2026-12-07',
      dueOn: '2027-01-06',
      issuedAt: '2026-12-07T09:00:00Z',
      netCents: 45_000,
      taxCents: 9_450,
      grossCents: 54_450,
      sellerName: 'Flie Demo Builders',
      sellerAddress: '1 Example Street',
      sellerVatNumber: 'BE0000000000',
      sellerBankAccount: null,
      archiveUntil: null,
      version: 3,
      createdAt: '2026-12-07T08:00:00Z',
      updatedAt: '2026-12-07T09:00:00Z',
      ...over,
    },
    lines,
    project: {
      id: 'p1',
      label: 'Harbour Lane',
      contractValueCents: null,
      previousProgressCents: 0,
    },
    credited: null,
    creditNotes: [],
    earlierDocuments: [],
    vatBefore: null,
  });

  it('exports one row per line with the invoice figures and neutralised formulas', () => {
    const csv = invoiceCsv(detail());
    const rows = csv.trimEnd().split('\r\n');
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain('"number","kind","state","issued_on"');
    expect(rows[1]).toBe(
      [
        '2026-0001',
        'invoice',
        'issued',
        '2026-12-07',
        '2027-01-06',
        '',
        "'=Example Client (synthetic)",
        '',
        'PO-7',
        'Harbour Lane',
        '1',
        'Labour, week of 8 June',
        '10',
        'hour',
        '45.00',
        '450.00',
        '21%',
        '21.00',
        '450.00',
        '94.50',
        '544.50',
      ]
        .map((value) => `"${value}"`)
        .join(','),
    );
    // A draft has no stored totals: the CSV uses the browser's own.
    const draft = invoiceCsv(
      detail({ state: 'draft', number: null, netCents: null, taxCents: null, grossCents: null }),
    );
    expect(draft).toContain('"draft"');
    expect(draft).toContain('"544.50"');
  });

  it('works out what is left to bill', () => {
    const sources: BillableSources = {
      project: { id: 'p1', label: 'Harbour', contractValueCents: 12_000_000 },
      weeks: [
        {
          workerId: 'w1',
          workerName: 'Robin',
          weekStart: '2026-06-08',
          approvedMinutes: 2280,
          billedMinutes: 600,
        },
      ],
      materials: [],
      workOrders: [],
      quotationLines: [],
      progressClaimedCents: 3_600_000,
    };
    expect(sources.weeks.map(unbilledMinutes)).toEqual([1680]);
    expect(unclaimedCents(sources)).toBe(8_400_000);
    expect(
      unclaimedCents({ ...sources, project: { ...sources.project, contractValueCents: null } }),
    ).toBeNull();
  });

  const quotedLine: QuotedLine = {
    id: 'q1',
    quotationId: 'q',
    quotationTitle: 'Terrace',
    quotationRevision: 1,
    key: 'q1',
    description: 'Lay slabs',
    quantityThousandths: 40_000,
    unit: 'square-metre',
    unitPriceCents: 6500,
    taxCodeId: 't1',
    billedThousandths: 25_500,
    billedInOtherUnit: false,
  };

  it('sets a quotation line billed quantity beside the quoted one', () => {
    expect(unbilledThousandths(quotedLine)).toBe(14_500);
    expect(overQuoted(quotedLine)).toBe(0);
    expect(overQuoted(quotedLine, 14_500)).toBe(0);
    expect(overQuoted(quotedLine, 15_000)).toBe(500);
    const passed = { ...quotedLine, billedThousandths: 41_000 };
    expect(unbilledThousandths(passed)).toBe(0);
    expect(overQuoted(passed)).toBe(1000);
  });

  it('notices a contract billed both by progress and by quoted line, extras aside', () => {
    const billed: QuotedLine = { ...quotedLine, billedThousandths: 1000 };
    const untouched: QuotedLine = { ...quotedLine, billedThousandths: 0 };
    const extra: QuotedLine = { ...billed, extra: { approvedOn: null } };
    const both = (
      cents: number,
      quotationLines: QuotedLine[],
      progress = false,
      quoted = null as QuotedLine | null,
    ) => billsBothWays({ progressClaimedCents: cents, quotationLines }, { progress, quoted });
    expect(both(100, [billed])).toBe(true);
    expect(both(100, [untouched, extra])).toBe(false);
    expect(both(0, [billed])).toBe(false);
    expect(both(0, [billed], true)).toBe(true);
    expect(both(100, [untouched], false, untouched)).toBe(true);
    expect(both(100, [extra], false, extra)).toBe(false);
  });

  it('names the units Flie knows and leaves a typed one alone', () => {
    expect(unitKey('square-metre')).toBe('materials.unit.square-metre');
    expect(unitKey('day')).toBe('invoices.unit.day');
    expect(unitKey('pallet of 40')).toBeNull();
  });
});
