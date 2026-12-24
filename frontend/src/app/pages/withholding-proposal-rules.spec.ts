import {
  debtsShown,
  proposalCsv,
  proposeWithholding,
  type ProposalInput,
} from './withholding-proposal-rules';

const input = (over: Partial<ProposalInput> = {}): ProposalInput => ({
  kind: 'invoice',
  paymentDay: '2026-12-23',
  paymentCents: 1_000_000,
  invoiceCents: 1_000_000,
  shown: { rsz: false, tax: false, rsvz: false },
  certificates: {},
  ...over,
});
const amounts = (value: ProposalInput): [string, number][] => {
  const proposal = proposeWithholding(value);
  if (proposal.refusal !== null) throw new Error(proposal.refusal);
  return proposal.lines.map((line) => [line.regime, line.cents]);
};
const notes = (value: ProposalInput): readonly string[] => {
  const proposal = proposeWithholding(value);
  if (proposal.refusal !== null) throw new Error(proposal.refusal);
  return proposal.lines.flatMap((line) => line.notes);
};

describe('a proposed withholding (BC34, ADR 0073)', () => {
  it('takes 35% for RSZ, 15% for tax and 15% for RSVZ, each on the amount without VAT', () => {
    expect(amounts(input({ shown: { rsz: true, tax: false, rsvz: false } }))).toEqual([
      ['rsz', 350_000],
    ]);
    expect(amounts(input({ shown: { rsz: false, tax: true, rsvz: false } }))).toEqual([
      ['tax', 150_000],
    ]);
    expect(amounts(input({ shown: { rsz: true, tax: false, rsvz: true } }))).toEqual([
      ['rsz', 350_000],
      ['rsvz', 150_000],
    ]);
  });

  it('drops the RSVZ part where RSZ and tax debts are both shown, so the total stays 50%', () => {
    const all = input({ shown: { rsz: true, tax: true, rsvz: true } });
    expect(proposeWithholding(all)).toMatchObject({ totalCents: 500_000 });
    expect(amounts(all).at(-1)).toEqual(['rsvz', 0]);
    expect(notes(all)).toEqual(['dropped-both-debts']);
  });

  it('works on the part that is paid, and rounds half a cent up', () => {
    const part = input({ paymentCents: 333_33, shown: { rsz: true, tax: true, rsvz: false } });
    // 11,666.55 and 4,999.95 cents.
    expect(amounts(part)).toEqual([
      ['rsz', 11_667],
      ['tax', 5_000],
    ]);
    expect(proposeWithholding(input({ paymentCents: 2_000_000 }))).toEqual({
      refusal: 'part-exceeds-invoice',
    });
  });

  it('limits RSZ and tax to the debt on a valid certificate, never RSVZ', () => {
    const shown = { rsz: true, tax: false, rsvz: true };
    const certificate = { debtCents: 20_000, issuedOn: '2026-12-03' };
    const valid = input({ shown, certificates: { rsz: certificate, rsvz: certificate } });
    expect(amounts(valid)).toEqual([
      ['rsz', 20_000],
      ['rsvz', 150_000],
    ]);
    expect(notes(valid)).toEqual(['limited-by-certificate']);
    for (const issuedOn of ['2026-12-02', '2026-12-24', '']) {
      const late = input({ shown, certificates: { rsz: { ...certificate, issuedOn } } });
      expect(amounts(late)[0], issuedOn).toEqual(['rsz', 350_000]);
      expect(notes(late), issuedOn).toEqual(['certificate-not-valid']);
    }
    // A debt above the withholding changes nothing.
    expect(
      notes(input({ shown, certificates: { rsz: { ...certificate, debtCents: 900_000 } } })),
    ).toEqual([]);
  });

  it('uses a certificate from an invoice of 7,143 euro, that amount included', () => {
    const shown = { rsz: false, tax: true, rsvz: false };
    const certificates = { tax: { debtCents: 100, issuedOn: '2026-12-20' } };
    const at = (cents: number): ProposalInput =>
      input({ shown, certificates, invoiceCents: cents, paymentCents: 100_000 });
    expect(amounts(at(714_300))).toEqual([['tax', 100]]);
    expect(amounts(at(714_299))).toEqual([['tax', 15_000]]);
    expect(notes(at(714_299))).toEqual(['invoice-below-certificate']);
  });

  it('proposes no RSVZ part before 30 October 2026', () => {
    const shown = { rsz: false, tax: false, rsvz: true };
    expect(amounts(input({ shown, paymentDay: '2026-10-29' }))).toEqual([['rsvz', 0]]);
    expect(amounts(input({ shown, paymentDay: '2026-10-30' }))).toEqual([['rsvz', 150_000]]);
  });

  it('gives a reason and no amount for an advance, a credit note, no amount or no obligation', () => {
    const shown = { rsz: true, tax: false, rsvz: false };
    expect(proposeWithholding(input({ shown, kind: 'advance' }))).toEqual({ refusal: 'advance' });
    expect(proposeWithholding(input({ shown, kind: 'credit-note' }))).toEqual({
      refusal: 'credit-note',
    });
    expect(proposeWithholding(input({ shown, paymentCents: 0 }))).toEqual({
      refusal: 'bad-amount',
    });
    expect(proposeWithholding(input())).toEqual({ refusal: 'none-shown' });
  });
});

describe('the file for the bank or accountant', () => {
  it('lists each payment with the confirmed and proposed amount, and what is left with VAT', () => {
    const proposal = proposeWithholding(input({ shown: { rsz: true, tax: true, rsvz: false } }));
    if (proposal.refusal !== null) throw new Error('fixture');
    const csv = proposalCsv({
      companyNumber: '0876543270',
      companyName: '=Roofing Example',
      paymentDay: '2026-12-23',
      invoiceReference: 'SYNTH-1',
      paymentCents: 1_000_000,
      vatCents: 210_000,
      checkedAt: '2026-12-23T08:00:00.000Z',
      lines: proposal.lines,
      confirmed: { rsz: 300_000 },
    });
    const [, rsz, tax, contractor] = csv.split('\r\n');
    expect(rsz).toContain('"RSZ/ONSS","3000.00","3500.00","35","10000.00","0876543270"');
    expect(tax).toContain('"1500.00","1500.00","15"');
    expect(contractor).toContain('"contractor","7600.00","7100.00",""');
    // A name that looks like a formula stays text in a spreadsheet.
    expect(csv).toContain(`"'=Roofing Example"`);
  });
});

describe('debtsShown (BC34, ADR 0081 amendment)', () => {
  const part = (percentage: number) =>
    ({
      situation: percentage === 0 ? 'no-obligation' : 'obligation',
      percentage,
      validUntil: null,
    }) as const;

  it.each([
    [35, 15, ['rsz', 'tax']],
    [50, 0, ['rsz', 'rsvz']],
    [35, 0, ['rsz']],
    [15, 15, ['tax', 'rsvz']],
    [15, 0, ['rsvz']],
    [0, 15, ['tax']],
    [0, 0, []],
  ])('reads social %i and tax %i', (social, tax, expected) => {
    const shown = debtsShown({ social: part(social), tax: part(tax) });
    expect(
      Object.entries(shown ?? {})
        .filter(([, owed]) => owed)
        .map(([regime]) => regime),
    ).toEqual(expected);
  });

  it('gives no debts for a combination RSZ does not describe', () => {
    expect(debtsShown({ social: part(50), tax: part(15) })).toBeNull();
  });
});
