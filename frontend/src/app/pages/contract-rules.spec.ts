import { isDayOff, nextDay, reminderAdvice, renewed, type ContractFields } from './contract-rules';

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
