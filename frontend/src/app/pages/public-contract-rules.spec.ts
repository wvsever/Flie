import {
  acceptancePeriods,
  addMonths,
  claimPeriods,
  eInvoice,
  guaranteeOf,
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
  paidOn: null,
  version: 1,
  ...over,
});

describe('claimPeriods', () => {
  it('gives five days for the invoice and thirty for the payment', () => {
    expect(claimPeriods(claim(), 30, '2026-03-21')).toEqual({
      invoiceDue: '2026-03-25',
      invoiceLateDays: 0,
      payBy: '2026-04-01',
      suspended: false,
      lateDays: 0,
    });
    expect(claimPeriods(claim({ recordOn: null }), 60, '2026-03-21')).toMatchObject({
      invoiceDue: null,
      payBy: '2026-05-01',
    });
  });

  it('moves the payment by the days the invoice is late, and by the days entered', () => {
    const late = claim({ invoiceOn: '2026-03-27' });
    expect(claimPeriods(late, 30, '2026-04-03')).toMatchObject({
      invoiceLateDays: 2,
      payBy: '2026-04-03',
      lateDays: 0,
    });
    expect(claimPeriods(late, 30, '2026-04-04').lateDays).toBe(1);
    expect(claimPeriods({ ...late, suspendedDays: 3 }, 30, '2026-04-04')).toMatchObject({
      payBy: '2026-04-06',
      lateDays: 0,
    });
  });

  it('keeps moving while the invoice is missing, and stops at the payment', () => {
    expect(claimPeriods(claim(), 30, '2026-04-10')).toMatchObject({
      invoiceLateDays: 16,
      payBy: '2026-04-17',
      suspended: true,
      lateDays: 0,
    });
    const paid = claim({ invoiceOn: '2026-03-25', paidOn: '2026-04-11' });
    expect(claimPeriods(paid, 30, '2026-12-01')).toMatchObject({ suspended: false, lateDays: 10 });
  });
});

describe('guarantee and acceptance', () => {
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
