import {
  askableCents,
  consumerTerm,
  groupOf,
  letterTerm,
  openCents,
  type CollectedInvoice,
  type PaymentEntry,
} from './customer-payment-rules';

// BC66, ADR 0133: what is open, how late it is, and the term of a first reminder to a consumer.
const invoice = (over: Partial<CollectedInvoice> = {}): CollectedInvoice => ({
  id: 'i1',
  number: '2026-0001',
  projectLabel: 'House (demo)',
  billToName: 'Customer Example',
  billToAddress: '',
  billToVatNumber: null,
  customerReference: null,
  issuedOn: '2026-10-01',
  dueOn: '2026-10-31',
  grossCents: 100_000,
  creditedCents: 0,
  heldCents: 0,
  sellerName: 'Company Example',
  sellerAddress: '',
  sellerVatNumber: null,
  sellerBankAccount: null,
  customerKind: 'unknown',
  disputedSince: null,
  version: 0,
  entries: [],
  ...over,
});
const entry = (kind: PaymentEntry['kind'], amountCents: number | null): PaymentEntry => ({
  id: kind,
  kind,
  happenedOn: '2026-11-01',
  amountCents,
  channel: null,
});

describe('customer payments', () => {
  it('takes off credit notes, payments and withheld parts, and adds a refund back', () => {
    const entries = [
      entry('payment', 50_000),
      entry('withheld', 35_000),
      entry('reminder', null),
      entry('refund', 5_000),
    ];
    expect(openCents(invoice({ creditedCents: 10_000, entries }))).toBe(10_000);
  });

  it.each([
    ['2026-10-31', 'not-due'],
    ['2026-11-01', 'late-30'],
    ['2026-11-30', 'late-30'],
    ['2026-12-01', 'late-60'],
    ['2026-12-30', 'late-60'],
    ['2026-12-31', 'late-more'],
  ])('sorts an invoice due on 31 October, on %s, as %s', (today, group) => {
    expect(groupOf(invoice(), today)).toBe(group);
  });

  it('keeps settled, overpaid, disputed and undated invoices apart', () => {
    const today = '2026-12-31';
    const paid = (cents: number) => invoice({ entries: [entry('payment', cents)] });
    expect(groupOf(paid(100_000), today)).toBe('settled');
    // A credit note after the payment leaves money to pay back.
    expect(groupOf({ ...paid(100_000), creditedCents: 1 }, today)).toBe('overpaid');
    expect(groupOf(invoice({ disputedSince: '2026-11-02' }), today)).toBe('disputed');
    expect(groupOf({ ...paid(100_000), disputedSince: '2026-11-02' }, today)).toBe('settled');
    expect(groupOf(invoice({ dueOn: null }), today)).toBe('no-day');
  });

  it('asks for what is open without what the customer holds back (BC68, ADR 0172)', () => {
    const today = '2026-12-31';
    const paid = (cents: number) => invoice({ entries: [entry('payment', cents)] });
    const part = invoice({ heldCents: 5_000 });
    expect([openCents(part), askableCents(part), groupOf(part, today)]).toEqual([
      100_000,
      95_000,
      'late-more',
    ]);
    // Only the held money is left, or less than it because the customer paid a part of it.
    expect(groupOf({ ...paid(95_000), heldCents: 5_000 }, today)).toBe('held');
    expect(askableCents({ ...paid(97_000), heldCents: 5_000 })).toBe(0);
    expect(groupOf({ ...paid(100_000), heldCents: 5_000 }, today)).toBe('settled');
  });

  it.each([
    // Wednesday 23 December: 24 (1), Christmas out, Saturday 26 (2), Sunday out, Monday 28 (3).
    ['2026-12-23', '2026-12-28', '2027-01-10'],
    // Wednesday: Thursday, Friday, and a third working day on Saturday moves to Monday.
    ['2026-10-07', '2026-10-12', '2026-10-25'],
    // Monday: Tuesday, Wednesday, Thursday.
    ['2026-10-05', '2026-10-08', '2026-10-21'],
  ])('gives a letter posted on %s fourteen days from %s to %s', (sent, from, until) => {
    expect(consumerTerm(sent, 'post')).toEqual({ from, until });
  });

  it('starts an electronic reminder the day after it was sent, whatever day that is', () => {
    expect(consumerTerm('2026-12-24', 'electronic')).toEqual({
      from: '2026-12-25',
      until: '2027-01-07',
    });
  });
});

// BC66, art. XIX.2: a later reminder does not ask for payment before the first term ended.
describe('letterTerm', () => {
  const reminded = (over: Partial<CollectedInvoice> = {}): CollectedInvoice =>
    invoice({
      customerKind: 'consumer',
      entries: [
        { ...entry('reminder', null), happenedOn: '2026-12-23', channel: 'electronic' as const },
      ],
      ...over,
    });

  it('gives a first reminder the postal term from today', () => {
    expect(letterTerm(invoice(), '2026-12-23')).toBe(consumerTerm('2026-12-23', 'post').until);
  });

  it('gives a first reminder that is e-mailed the shorter term it is then recorded with', () => {
    expect(letterTerm(invoice(), '2026-12-23', 'electronic')).toBe('2027-01-06');
  });

  it('keeps the first term in a second reminder until it has ended', () => {
    // Sent electronically on 23 December: 24 December to 6 January.
    expect(letterTerm(reminded(), '2026-12-30')).toBe('2027-01-06');
    expect(letterTerm(reminded(), '2027-01-06')).toBe('2027-01-06');
    expect(letterTerm(reminded(), '2027-01-07')).toBeNull();
  });

  it('gives a business no such term', () => {
    expect(letterTerm(invoice({ customerKind: 'business' }), '2026-12-23')).toBeNull();
  });
});
