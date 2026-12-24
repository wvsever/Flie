import {
  billingPeriods,
  isDayOff,
  nextDay,
  reminderAdvice,
  renewed,
  type ContractFields,
  type MaintenanceContract,
} from './contract-rules';

const contract = (over: Partial<ContractFields> = {}): ContractFields => ({
  worksiteId: 's1',
  label: 'Boiler service (demo)',
  reference: null,
  customer: null,
  customerKind: 'consumer',
  startsOn: '2026-07-01',
  endsOn: '2027-06-30',
  renewalMonths: 12,
  objectBy: '2027-05-31',
  noticeMonths: null,
  remindedOn: null,
  endedOn: null,
  billingMonths: null,
  priceCents: null,
  ...over,
});

describe('reminder before a tacit renewal (BC76)', () => {
  it('is a duty once its last day falls on or after 1 May 2027', () => {
    expect(reminderAdvice(contract())).toEqual({
      kind: 'duty',
      by: '2027-05-16',
      // Sunday, and Whit Sunday at that.
      dayOff: true,
      remindedOn: null,
    });
    expect(reminderAdvice(contract({ objectBy: '2027-05-16' }))).toMatchObject({
      kind: 'duty',
      by: '2027-05-01',
      dayOff: true,
    });
    expect(reminderAdvice(contract({ objectBy: '2027-05-15' })).kind).toBe('unclear');
    expect(reminderAdvice(contract({ objectBy: '2027-04-30' })).kind).toBe('not-yet');
  });

  it('is unknown without the kind of customer or the last day to object', () => {
    expect(reminderAdvice(contract({ customerKind: null })).kind).toBe('unknown');
    expect(reminderAdvice(contract({ objectBy: null })).kind).toBe('unknown');
  });

  it('is not asked of a business, without renewal, or for a month or less', () => {
    expect(reminderAdvice(contract({ customerKind: 'business' })).kind).toBe('none');
    expect(reminderAdvice(contract({ renewalMonths: null, objectBy: null })).kind).toBe('none');
    expect(reminderAdvice(contract({ startsOn: '2027-06-01', endsOn: '2027-06-30' })).kind).toBe(
      'none',
    );
  });
});

describe('renewal and next day (BC76)', () => {
  it('moves the days by whole months and forgets the old reminder', () => {
    expect(
      renewed(contract({ endsOn: '2027-02-28', renewalMonths: 1, remindedOn: '2027-01-02' })),
    ).toMatchObject({ endsOn: '2027-03-31', objectBy: '2027-06-30', remindedOn: null });
    expect(renewed(contract({ renewalMonths: null }))).toBeNull();
  });

  it('names what comes first', () => {
    const at = (over: Partial<ContractFields>, today = '2026-12-24') =>
      nextDay(contract(over), today);
    expect(at({})).toEqual({ kind: 'remind', on: '2027-05-16' });
    expect(at({ remindedOn: '2026-12-01' })).toEqual({ kind: 'object', on: '2027-05-31' });
    expect(at({}, '2027-06-01')).toEqual({ kind: 'ends', on: '2027-06-30' });
    expect(at({}, '2027-07-01')).toEqual({ kind: 'renewed', on: '2027-06-30' });
    expect(at({ endsOn: null, renewalMonths: null, objectBy: null })).toBeNull();
    expect(at({ endedOn: '2026-12-01' })).toBeNull();
  });

  it('knows weekends and public holidays', () => {
    expect(isDayOff('2026-12-25')).toBe(true);
    expect(isDayOff('2026-12-26')).toBe(true);
    expect(isDayOff('2026-12-24')).toBe(false);
  });
});

describe('periods to invoice (ADR 0173)', () => {
  const billed = (over: Partial<MaintenanceContract> = {}): MaintenanceContract => ({
    ...contract({ billingMonths: 3, priceCents: 12_000 }),
    id: 'c1',
    version: 1,
    siteLabel: '',
    siteAddress: null,
    invoices: [],
    ...over,
  });
  const days = (one: MaintenanceContract, today = '2026-12-24') =>
    billingPeriods(one, today).map(({ from, to, short }) => [from, to, short]);

  it('gives the periods until the next one, and marks the ones that have an invoice', () => {
    const invoice = { invoiceId: 'i1', number: null, from: '2026-07-01', to: '2026-12-31' };
    const periods = billingPeriods(billed({ invoices: [invoice] }), '2026-12-24');
    expect(periods).toEqual([
      { from: '2026-07-01', to: '2026-09-30', short: false, invoice },
      { from: '2026-10-01', to: '2026-12-31', short: false, invoice },
      { from: '2027-01-01', to: '2027-03-31', short: false, invoice: null },
    ]);
    expect(billingPeriods(billed({ billingMonths: null }), '2026-12-24')).toEqual([]);
  });

  it('keeps the last day of a month, and stops where the contract does', () => {
    expect(days(billed({ startsOn: '2026-08-31', endedOn: '2026-12-15' }))).toEqual([
      ['2026-08-31', '2026-11-29', false],
      ['2026-11-30', '2026-12-15', true],
    ]);
    // Without a renewal the contract is over at its end; with one it runs on.
    const later = '2027-08-01';
    expect(days(billed({ renewalMonths: null }), later).at(-1)?.[1]).toBe('2027-06-30');
    expect(days(billed(), later).at(-1)?.[1]).toBe('2027-12-31');
    expect(days(billed({ startsOn: '1990-01-01', billingMonths: 1 }))).toHaveLength(13);
  });
});
