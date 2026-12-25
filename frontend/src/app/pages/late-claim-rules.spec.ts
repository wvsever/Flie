import type { CollectedInvoice, PaymentEntry } from './customer-payment-rules';
import {
  consumerCompensationMax,
  lateClaim,
  unpaidByDay,
  type ClaimTerms,
  type LateClaim,
} from './late-claim-rules';

const invoice = (over: Partial<CollectedInvoice> = {}): CollectedInvoice => ({
  id: 'i1',
  number: '2026-0001',
  projectLabel: 'House (synthetic)',
  billToName: 'Customer Example',
  billToAddress: '',
  billToVatNumber: null,
  customerReference: null,
  issuedOn: '2026-08-01',
  dueOn: '2026-08-31',
  grossCents: 100_000,
  creditedCents: 0,
  heldCents: 0,
  sellerName: 'Company Example',
  sellerAddress: '',
  sellerVatNumber: null,
  sellerBankAccount: null,
  customerKind: 'business',
  disputedSince: null,
  version: 0,
  entries: [],
  ...over,
});
const entry = (
  kind: PaymentEntry['kind'],
  happenedOn: string,
  amountCents: number | null = null,
  channel: PaymentEntry['channel'] = null,
): PaymentEntry => ({ id: `${kind}-${happenedOn}`, kind, happenedOn, amountCents, channel });
const terms = (over: Partial<ClaimTerms> = {}): ClaimTerms => ({
  lastDay: '2026-08-31',
  rateBp: null,
  compensationCents: null,
  fromReminder: false,
  ...over,
});
const claim = (
  over: Partial<CollectedInvoice>,
  own: Partial<ClaimTerms> = {},
  today = '2026-09-30',
): LateClaim => lateClaim(invoice(over), terms(own), today, []);

// Act of 2 August 2002, arts. 4 to 6.
describe('a late business or public authority', () => {
  it('owes the official rate from the day after the last day, and 40 euro', () => {
    expect(claim({})).toMatchObject({
      state: 'ready',
      interest: { totalCents: 863, lines: [{ from: '2026-09-01', days: 30, rateBp: 1050 }] },
      costsCents: 4_000,
      totalCents: 104_863,
    });
    expect(claim({}, {}, '2026-08-31')).toEqual({ state: 'not-late' });
  });

  it('follows another agreed rate for a business, not for a public authority', () => {
    const rate = (customerKind: 'business' | 'authority'): number | undefined => {
      const result = claim({ customerKind }, { rateBp: 1200 });
      return result.state === 'ready' ? result.interest.lines[0]?.rateBp : undefined;
    };
    expect([rate('business'), rate('authority')]).toEqual([1200, 1050]);
  });

  it('counts a part payment on its day and asks interest after a late payment in full', () => {
    expect(claim({ entries: [entry('payment', '2026-09-10', 60_000)] })).toMatchObject({
      interest: {
        lines: [
          { until: '2026-09-10', days: 10, cents: 100_000, interestCents: 288 },
          { until: '2026-09-30', days: 20, cents: 40_000, interestCents: 230 },
        ],
      },
      openCents: 40_000,
      totalCents: 44_518,
    });
    expect(claim({ entries: [entry('payment', '2026-09-10', 100_000)] })).toMatchObject({
      openCents: 0,
      totalCents: 4_288,
    });
    expect(claim({ entries: [entry('payment', '2026-08-31', 100_000)] })).toEqual({
      state: 'not-late',
    });
  });

  it('leaves out credit notes and money held back, and adds a refund', () => {
    expect(
      unpaidByDay(
        invoice({
          creditedCents: 10_000,
          heldCents: 5_000,
          entries: [entry('refund', '2026-09-20', 1_000), entry('payment', '2026-09-10', 50_000)],
        }),
      ),
    ).toEqual([
      { from: '0001-01-01', cents: 85_000 },
      { from: '2026-09-11', cents: 35_000 },
      { from: '2026-09-21', cents: 36_000 },
    ]);
  });

  it('asks nothing on a disputed invoice, an unknown customer or without a last day', () => {
    expect(claim({ disputedSince: '2026-09-02' }).state).toBe('disputed');
    expect(claim({ customerKind: 'unknown' }).state).toBe('unknown-customer');
    expect(claim({}, { lastDay: null }).state).toBe('no-day');
  });
});

// Economic Law Code, arts. XIX.2 and XIX.4.
describe('a late private person', () => {
  const reminded = {
    customerKind: 'consumer' as const,
    entries: [entry('reminder', '2026-09-01', null, 'electronic')],
  };

  it('has the most the law allows by what is still to pay', () => {
    expect(
      [0, 1, 15_000, 15_001, 50_000, 50_100, 2_720_000, 9_000_000].map(consumerCompensationMax),
    ).toEqual([0, 2_000, 2_000, 3_000, 6_500, 6_505, 140_000, 200_000]);
  });

  it('owes nothing before a reminder and its fourteen days', () => {
    const own = { rateBp: 800 };
    expect(claim({ customerKind: 'consumer' }, own).state).toBe('no-reminder');
    // A reminder on the last day itself came before the invoice was late.
    expect(
      claim({ ...reminded, entries: [entry('reminder', '2026-08-31', null, 'electronic')] }, own)
        .state,
    ).toBe('no-reminder');
    expect(claim(reminded, own, '2026-09-15')).toEqual({ state: 'term-runs', until: '2026-09-15' });
    expect(claim(reminded, own, '2026-09-16').state).toBe('ready');
  });

  it('owes only what the company’s terms say, never more than the law allows', () => {
    expect(claim(reminded).state).toBe('no-terms');
    expect(claim(reminded, { rateBp: 1500, compensationCents: 10_000 })).toMatchObject({
      interest: { lines: [{ from: '2026-09-16', days: 15, rateBp: 1050 }], totalCents: 432 },
      rateLowered: true,
      costsCents: 9_000,
      costsLowered: true,
      totalCents: 109_432,
    });
    expect(claim(reminded, { compensationCents: 2_500 })).toMatchObject({
      interest: { lines: [] },
      costsCents: 2_500,
      costsLowered: false,
    });
  });

  it('lets a small company count from the day after the reminder', () => {
    expect(claim(reminded, { rateBp: 800, fromReminder: true })).toMatchObject({
      interest: { lines: [{ from: '2026-09-02', days: 29, rateBp: 800 }] },
      rateLowered: false,
    });
  });

  it('owes nothing extra once the invoice was paid', () => {
    expect(
      claim(
        { ...reminded, entries: [...reminded.entries, entry('payment', '2026-09-20', 100_000)] },
        { rateBp: 800 },
      ).state,
    ).toBe('not-late');
  });
});
