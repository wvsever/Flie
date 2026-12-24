import { stopInvoiceLines, stopRule, stopSheet, type StopLine } from './project-stop-rules';

// BC93, ADR 0147. The ticket's synthetic roof: €20,000 at a planned cost of €15,000.
const roof: StopLine = {
  id: 'l1',
  quotationTitle: 'Roof (synthetic)',
  description: 'Roof',
  netCents: 2_000_000,
  costCents: 1_500_000,
  taxCodeId: 'six',
};
const tiles = { description: 'Tiles', amountCents: 180_000, returnable: 'no' } as const;

describe('stopSheet', () => {
  it("covers the ticket's example", () => {
    expect(
      stopSheet([roof], { done: { l1: 30 }, materials: [tiles], receivedCents: 400_000 }),
    ).toMatchObject({
      doneCents: 600_000,
      leftCents: 1_400_000,
      marginCents: 350_000,
      marginUnknown: false,
      keptCents: 180_000,
      receivedCents: 400_000,
      totalCents: 730_000,
    });
  });

  it('knows no margin for a line without a cost, and leaves returnable goods out', () => {
    const gutter = { ...roof, id: 'l2', netCents: 10_000, costCents: null };
    const sheet = stopSheet([roof, gutter], {
      done: { l1: 100 },
      materials: [
        { ...tiles, returnable: 'yes' },
        { ...tiles, returnable: null },
      ],
      receivedCents: null,
    });
    expect(sheet.lines[1]).toMatchObject({ percent: 0, marginCents: null, leftCents: 10_000 });
    expect(sheet).toMatchObject({ marginCents: 0, marginUnknown: true, keptCents: 0 });
    expect(sheet.undecided).toHaveLength(1);
    // Fully carried out: nothing is lost, so nothing is unknown.
    expect(
      stopSheet([gutter], { done: { l2: 100 }, materials: [], receivedCents: null }).marginUnknown,
    ).toBe(false);
  });
});

describe('stopRule', () => {
  const stop = { reason: 'customer', contractOn: '2027-08-31', fixedPrice: 'yes' } as const;
  it('names the article by the day of the contract', () => {
    expect(stopRule(stop, false)).toEqual({ law: 'old', noClaim: null });
    expect(stopRule({ ...stop, contractOn: '2027-09-02' }, false)).toEqual({
      law: 'new',
      noClaim: null,
    });
    expect(stopRule({ ...stop, contractOn: null }, false).noClaim).toBe('contract-day');
  });

  it('prints no claim for a withdrawal, a default, a public contract or an unknown price', () => {
    for (const reason of ['withdrawal', 'default', 'other'] as const)
      expect(stopRule({ ...stop, reason }, false).noClaim).toBe('reason');
    expect(stopRule(stop, true).noClaim).toBe('public');
    expect(stopRule({ ...stop, fixedPrice: 'no' }, false).noClaim).toBe('price');
    expect(stopRule({ ...stop, fixedPrice: null }, false).noClaim).toBe('price');
  });
});

describe('stopInvoiceLines (ADR 0173)', () => {
  const words = {
    done: (line: string, percent: number) => `${line} ${String(percent)}%`,
    margin: 'margin',
    invoiced: 'before',
  };

  it('bills the sheet less what was invoiced, never less what was paid', () => {
    const stop = { done: { l1: 30 }, materials: [tiles], receivedCents: 400_000 };
    const gutter = { ...roof, id: 'l2', description: 'Gutter' };
    const undecided = { ...tiles, returnable: null };
    const lines = stopInvoiceLines(
      stopSheet([roof], stop),
      [tiles, undecided],
      [
        { taxCodeId: 'six', netCents: 500_000 },
        { taxCodeId: null, netCents: 1 },
        { taxCodeId: 'old', netCents: 0 },
      ],
      'chosen',
      words,
    );
    expect(lines).toEqual([
      { description: 'Roof 30%', amountCents: 600_000, taxCodeId: 'six' },
      { description: 'Tiles', amountCents: 180_000, taxCodeId: 'chosen' },
      { description: 'margin', amountCents: 350_000, taxCodeId: 'chosen' },
      { description: 'before', amountCents: -500_000, taxCodeId: 'six' },
      { description: 'before', amountCents: -1, taxCodeId: 'chosen' },
    ]);
    // A line nobody started leaves no line on the invoice.
    const untouched = stopSheet([gutter], { ...stop, materials: [] });
    expect(
      stopInvoiceLines(untouched, [], [], 'chosen', words).map(({ description }) => description),
    ).toEqual(['margin']);
  });
});
