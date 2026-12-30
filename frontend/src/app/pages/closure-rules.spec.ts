import type { DayOff } from '../shared/calendar';
import { closures, eatsClosure } from './closure-rules';
import type { LeaveYear } from './leave-rules';

// BC109, ADR 0239; synthetic data. 12 July 2027 is a Monday.
const whole = (date: string) => ({ date, startsAt: '00:00', endsAt: '24:00' });
const off = (kind: DayOff['kind'], startsOn: string, endsOn = startsOn): DayOff => ({
  id: `${kind}-${startsOn}`,
  kind,
  name: 'Example',
  startsOn,
  endsOn,
});
const JULY = off('building-holiday', '2027-07-12', '2027-07-30');
const typed = (days: number, workerId = 'an') => ({
  id: workerId,
  version: 1,
  workerId,
  year: 2027,
  halfDays: days * 2,
  correctionHalfDays: 0,
});
const read = (over: Partial<LeaveYear> = {}): LeaveYear => ({
  enabled: true,
  year: 2027,
  allowances: [typed(20)],
  holidays: [],
  engagements: [{ workerId: 'an', startsOn: '2020-01-01', endsOn: null }],
  ...over,
});
/** Working days from Monday 1 March 2027. */
const march = (count: number) =>
  ['01', '02', '03', '04', '05', '08'].slice(0, count).map((day) => whole(`2027-03-${day}`));
const holiday = (days: ReturnType<typeof whole>[]) => [{ workerId: 'an', days }];

describe('closures', () => {
  it('takes the days typed, less leave on other days, less the closure', () => {
    const line = (count: number) =>
      closures(read({ holidays: holiday(march(count)) }), [JULY])[0]?.lines;
    expect(line(5)).toEqual([{ workerId: 'an', needed: 30, open: 0, ownChoice: 0 }]);
    expect(line(6)).toEqual([{ workerId: 'an', needed: 30, open: 2, ownChoice: 2 }]);
  });

  it('shows a starter’s missing days, and never 0 while nothing is typed', () => {
    expect(closures(read({ allowances: [typed(6)] }), [JULY])[0]?.lines).toEqual([
      { workerId: 'an', needed: 30, open: 18, ownChoice: 0 },
    ]);
    expect(closures(read({ allowances: [] }), [JULY])[0]?.lines[0]?.open).toBeNull();
    // More taken than typed is no debt of the closure.
    const none = read({ allowances: [typed(1)], holidays: holiday(march(3)) });
    expect(closures(none, [JULY])[0]?.lines[0]).toMatchObject({ open: 30, ownChoice: 6 });
  });

  it('leaves out public holidays, days before the start and leave asked for inside the closure', () => {
    const holidays = holiday([whole('2027-07-12')]);
    const daysOff = [JULY, off('public-holiday', '2027-07-21')];
    expect(closures(read({ holidays }), daysOff)[0]?.lines[0]).toMatchObject({
      needed: 28,
      open: 0,
    });
    const engagements = [{ workerId: 'an', startsOn: '2027-07-26', endsOn: null }];
    expect(closures(read({ engagements }), daysOff)[0]?.lines[0]?.needed).toBe(10);
    const later = [{ workerId: 'an', startsOn: '2027-08-02', endsOn: null }];
    expect(closures(read({ engagements: later }), daysOff)[0]?.lines).toEqual([]);
  });

  it('uses the days for the first closure of the year first, and a shared day once', () => {
    const winter = off('building-holiday', '2027-12-27', '2028-01-07');
    const again = off('building-holiday', '2027-07-30', '2027-08-02');
    const [july, august, december] = closures(read({ allowances: [typed(17)] }), [
      winter,
      again,
      JULY,
    ]);
    expect(july?.lines[0]).toMatchObject({ needed: 30, open: 0 });
    expect(august?.lines[0]).toMatchObject({ needed: 2, open: 0 });
    expect(december?.lines[0]).toMatchObject({ needed: 10, open: 8 });
    expect(december?.months).toEqual(['2027-12']);
  });

  it('gives the day six weeks before and every month to declare', () => {
    const [closure] = closures(read(), [off('building-holiday', '2027-07-12', '2027-08-01')]);
    expect(closure?.tellFundBy).toBe('2027-05-31');
    expect(closure?.months).toEqual(['2027-07']);
    expect(
      closures(read(), [off('building-holiday', '2027-07-26', '2027-08-06')])[0]?.months,
    ).toEqual(['2027-07', '2027-08']);
    expect(closures(read(), [off('rest-day', '2027-07-12')])).toEqual([]);
  });

  it('lists agency workers, students and flexi-jobs apart', () => {
    const always = { startsOn: '2027-01-01', endsOn: null };
    const apart = [
      { workerId: 'an', kind: 'student-contract' as const, ...always },
      { workerId: 'bo', kind: 'agency' as const, ...always },
      { workerId: 'cy', kind: 'agency' as const, startsOn: '2027-01-01', endsOn: '2027-05-01' },
    ];
    const [closure] = closures(read({ apart }), [JULY]);
    expect(closure?.lines).toEqual([]);
    expect(closure?.apart).toEqual([
      { workerId: 'an', kind: 'student-contract' },
      { workerId: 'bo', kind: 'agency' },
    ]);
  });
});

describe('eatsClosure', () => {
  const request = { workerId: 'an', days: march(6) };
  it('counts what a request takes from a closure still to come', () => {
    expect(eatsClosure(read(), [JULY], request, '2027-02-01')).toBe(2);
    expect(eatsClosure(read(), [JULY], { ...request, days: march(5) }, '2027-02-01')).toBe(0);
    expect(eatsClosure(read(), [JULY], request, '2027-07-31')).toBe(0);
    expect(eatsClosure(read({ allowances: [] }), [JULY], request, '2027-02-01')).toBe(0);
  });
});
