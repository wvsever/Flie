import {
  acceptancePeriods,
  addMonths,
  claimPeriods,
  decreeApplies,
  type Buyer,
  eInvoice,
  guaranteeOf,
  postBy,
  releaseBy,
  type PublicClaim,
} from './public-contract-rules';

// BC25, ADR 0082: the ticket's own example, with a synthetic town.
const claim = (over: Partial<PublicClaim> = {}): PublicClaim => ({
  id: 'c1',
  projectId: 'p1',
  label: '1',
  amountCents: 5_000_000,
  receivedOn: '2026-03-02',
  recordOn: '2026-03-20',
  invoiceOn: null,
  suspendedDays: 0,
  slowNoticeOn: null,
  paidOn: null,
  version: 1,
  ...over,
});

const days = (processingDays: number, verificationDays: number | null = null) => ({
  processingDays,
  verificationDays,
});

describe('claimPeriods', () => {
  it('gives five days for the invoice and thirty for the payment', () => {
    expect(claimPeriods(claim(), days(30), '2026-03-21')).toEqual({
      checkBy: null,
      invoiceDue: '2026-03-25',
      invoiceLateDays: 0,
      payBy: '2026-04-01',
      suspended: false,
      lateDays: 0,
    });
    expect(claimPeriods(claim({ recordOn: null }), days(60), '2026-03-21')).toMatchObject({
      invoiceDue: null,
      // The sixtieth day is 1 May, a public holiday, and a Friday.
      payBy: '2026-05-04',
    });
  });

  it('moves the payment by the days the invoice is late, and by the days entered', () => {
    const late = claim({ invoiceOn: '2026-03-27' });
    expect(claimPeriods(late, days(30), '2026-04-03')).toMatchObject({
      invoiceLateDays: 2,
      payBy: '2026-04-03',
      lateDays: 0,
    });
    expect(claimPeriods(late, days(30), '2026-04-04').lateDays).toBe(1);
    // 6 April 2026 is Easter Monday.
    expect(claimPeriods({ ...late, suspendedDays: 3 }, days(30), '2026-04-04')).toMatchObject({
      payBy: '2026-04-07',
      lateDays: 0,
    });
  });

  it('is late only after the next working day when a period ends in a weekend (art. 4)', () => {
    // Received on Thursday 1 October 2026: thirty days end on Saturday 31 October.
    const weekend = claim({ receivedOn: '2026-10-01', recordOn: null });
    expect(claimPeriods(weekend, days(30), '2026-11-02')).toMatchObject({
      payBy: '2026-11-02',
      lateDays: 0,
    });
    expect(claimPeriods(weekend, days(30), '2026-11-03').lateDays).toBe(1);
    // A record of Monday 5 October: the fifth day is a Saturday, and stays the day shown.
    const record = claim({ receivedOn: '2026-10-01', recordOn: '2026-10-05' });
    expect(claimPeriods(record, days(30), '2026-10-12')).toMatchObject({
      invoiceDue: '2026-10-10',
      invoiceLateDays: 0,
    });
    expect(claimPeriods(record, days(30), '2026-10-13').invoiceLateDays).toBe(1);
  });

  it('keeps moving while the invoice is missing, and stops at the payment', () => {
    expect(claimPeriods(claim(), days(30), '2026-04-10')).toMatchObject({
      invoiceLateDays: 16,
      payBy: '2026-04-17',
      suspended: true,
      lateDays: 0,
    });
    const paid = claim({ invoiceOn: '2026-03-25', paidOn: '2026-04-11' });
    expect(claimPeriods(paid, days(30), '2026-12-01')).toMatchObject({
      suspended: false,
      lateDays: 10,
    });
  });
});

describe('decreeApplies', () => {
  it('needs an estimate of €30,000 (art. 5)', () => {
    const of = (estimatedValueCents: number | null, buyer: Buyer = 'authority') =>
      decreeApplies({ estimatedValueCents, buyer });
    expect(of(2_999_999)).toBe('no');
    expect(of(3_000_000)).toBe('yes');
    expect(of(null)).toBe('unknown');
    // Art. 6: a public undertaking keeps the decree but its payment rules; an exempt buyer does not.
    expect(of(3_000_000, 'undertaking')).toBe('yes');
    expect(of(3_000_000, 'exempt')).toBe('no');
    expect(of(null, 'exempt')).toBe('no');
  });
});

describe('guarantee and acceptance', () => {
  it('has the guarantee released fifteen days after the latest acceptance (art. 33)', () => {
    expect(releaseBy({ provisionalOn: null, finalOn: null })).toBeNull();
    expect(releaseBy({ provisionalOn: '2026-09-01', finalOn: null })).toBe('2026-09-16');
    // The fifteenth day, 18 September 2027, is a Saturday.
    expect(releaseBy({ provisionalOn: '2026-09-01', finalOn: '2027-09-03' })).toBe('2027-09-20');
  });

  it('returns the guarantee by halves, rounded to the next ten euro', () => {
    const terms = { guaranteeBasisPoints: 500, warrantyMonths: 12 };
    expect(guaranteeOf(terms, 25_000_000)).toEqual({
      totalCents: 1_250_000,
      firstCents: 625_000,
      secondCents: 625_000,
      belowThreshold: false,
    });
    expect(guaranteeOf(terms, 25_010_100)).toMatchObject({
      totalCents: 1_251_000,
      firstCents: 626_000,
      secondCents: 625_000,
    });
    expect(guaranteeOf({ ...terms, warrantyMonths: 0 }, 25_000_000)).toMatchObject({
      firstCents: 1_250_000,
      secondCents: 0,
    });
    expect(guaranteeOf(terms, 4_999_999)?.belowThreshold).toBe(true);
    expect(guaranteeOf({ ...terms, guaranteeBasisPoints: 0 }, 100)?.belowThreshold).toBe(false);
    expect(guaranteeOf(terms, null)).toBeNull();
  });

  it('names the acceptance periods and the end of the warranty', () => {
    const done = { completedOn: '2026-08-20', provisionalOn: null, warrantyMonths: 12 };
    expect(acceptancePeriods(done)).toEqual({
      provisionalBy: '2026-09-04',
      warrantyEnds: null,
      finalFrom: null,
    });
    expect(acceptancePeriods({ ...done, provisionalOn: '2026-09-01' })).toEqual({
      provisionalBy: null,
      warrantyEnds: '2027-09-01',
      finalFrom: '2027-08-17',
    });
    expect(addMonths('2027-08-31', 6)).toBe('2028-02-29');
  });
});

it('expects an electronic invoice only above the threshold and from its date', () => {
  const facts = { estimatedValueCents: 300_001, orderedOn: '2024-03-01' };
  expect(eInvoice(facts)).toBe('expected');
  expect(eInvoice({ ...facts, estimatedValueCents: 300_000 })).toBe('check');
  expect(eInvoice({ ...facts, orderedOn: '2024-02-29' })).toBe('check');
  expect(eInvoice({ ...facts, orderedOn: null })).toBe('unknown');
});

describe('a separate checking period (art. 9, § 3/1)', () => {
  // Received on Monday 2 March 2026: thirty days of checking end on Wednesday 1 April.
  it('begins the sixty days when the check ends', () => {
    const open = claim({ recordOn: null });
    expect(claimPeriods(open, days(60, 30), '2026-03-21')).toMatchObject({
      checkBy: '2026-04-01',
      // The sixtieth day is Sunday 31 May.
      payBy: '2026-06-01',
    });
    // Checked early, on 20 March: sixty days end on Tuesday 19 May.
    expect(claimPeriods(claim(), days(60, 30), '2026-03-21')).toMatchObject({
      checkBy: null,
      payBy: '2026-05-19',
    });
  });

  it('takes a check that runs late off the payment period', () => {
    const late = claim({ recordOn: '2026-04-11', invoiceOn: '2026-04-14' });
    expect(claimPeriods(late, days(60, 30), '2026-06-02')).toMatchObject({
      payBy: '2026-06-01',
      lateDays: 1,
    });
  });
});

describe('postBy (art. 27)', () => {
  it('shows the thirtieth day, and passes only after the next working day', () => {
    expect(postBy(null, '2026-03-01')).toBeNull();
    // Concluded on Thursday 1 October 2026: the thirtieth day is a Saturday.
    expect(postBy('2026-10-01', '2026-11-02')).toEqual({ day: '2026-10-31', passed: false });
    expect(postBy('2026-10-01', '2026-11-03')).toEqual({ day: '2026-10-31', passed: true });
  });
});
