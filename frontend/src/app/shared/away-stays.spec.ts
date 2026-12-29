import { stayCsv, staysIn, workedIn, type AwayStay } from './away-stays';
import type { WorkedDays } from './meal-days';

// BC35, ADR 0214; synthetic data.
const stay = (over: Partial<AwayStay> = {}): AwayStay => ({
  workerId: 'w1',
  from: '2026-11-02',
  to: '2026-11-06',
  days: 5,
  lodging: 'provided',
  meals: 'paid',
  ...over,
});
const day = (date: string, waiting = false, workerId = 'w1') => ({
  workerId,
  date,
  minutes: 480,
  waiting,
});
const read = (
  days: WorkedDays['days'],
  endsOn: string | null = null,
  employer: 'own' | 'agency' = 'own',
): WorkedDays => ({
  month: '2026-11',
  days,
  people: [{ workerId: 'w1', workerName: 'Ann (demo)', employer, startsOn: '2020-01-01', endsOn }],
});

describe('work away from home (BC35)', () => {
  it('lists one month, first day first', () => {
    const later = stay({ from: '2026-11-09', to: '2026-11-10' });
    const other = stay({ from: '2026-10-30', to: '2026-10-31' });
    expect(staysIn([later, other, stay()], '2026-11')).toEqual([stay(), later]);
  });

  it('counts the days with time inside the line, for that worker only', () => {
    const days = [
      day('2026-11-01'),
      day('2026-11-02'),
      day('2026-11-03'),
      day('2026-11-06', true),
      day('2026-11-04', false, 'w2'),
      day('2026-11-07'),
    ];
    expect(workedIn(stay(), read(days))).toEqual({
      approved: 2,
      waiting: 1,
      otherEmployer: false,
    });
  });

  it('says when the worker was not the company’s own on one of the days', () => {
    expect(workedIn(stay(), read([], '2026-11-04')).otherEmployer).toBe(true);
    expect(workedIn(stay(), read([], null, 'agency')).otherEmployer).toBe(true);
  });

  it('gives the payroll office only the days to pay, and no formula', () => {
    expect(stayCsv([{ stay: stay(), name: '=Ann, demo' }]).split('\r\n')).toEqual([
      '"workerId","worker","from","to","working days","lodging","meals","lodging days to pay","meal days to pay"',
      `"w1","'=Ann, demo","2026-11-02","2026-11-06","5","provided","paid","0","5"`,
      '',
    ]);
  });
});
