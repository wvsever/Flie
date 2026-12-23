import type { OutboxAction } from '../offline/outbox';
import { REFERENCE_WEEK } from '../testing/payroll-week';
import { buildPayrollFile, expectedTotals, reconcile, type PayrollWeek } from './payroll';
import {
  clockOf,
  instantOn,
  leftBeforeResume,
  lostDays,
  lostTime,
  withQueuedStops,
  type StopWorker,
  type WeatherStop,
} from './weather-stops';

const ZONE = 'Europe/Brussels';
const NOW = '2027-01-13T18:00:00.000Z';
/** A January instant from its clock time in Brussels. */
const at = (time: string): string => instantOn('2027-01-13', time, ZONE) ?? '';

const worker = (
  recorded: readonly [string, string | null, boolean?][],
  overrides: Partial<StopWorker> = {},
): StopWorker => ({
  workerId: 'w1',
  workerName: 'Ana Example',
  employerName: 'Flie Demo',
  otherStaff: false,
  planned: [{ startsAt: '07:30', endsAt: '16:00' }],
  recorded: recorded.map(([from, to, here = true]) => ({
    startedAt: at(from),
    endedAt: to === null ? null : at(to),
    here,
  })),
  ...overrides,
});
const stop = (overrides: Partial<WeatherStop> = {}): WeatherStop => ({
  id: 's1',
  worksiteId: 'site',
  siteLabel: 'Harbour Lane 12',
  date: '2027-01-13',
  weather: 'rain',
  stoppedAt: at('10:00'),
  resumedAt: null,
  keptAvailable: false,
  withdrawn: false,
  version: 1,
  recordedByName: 'Sam',
  recordedAt: at('10:00'),
  workers: [],
  ...overrides,
});
const lost = (w: StopWorker, s = stop()) => lostTime([{ stop: s, worker: w }], ZONE, NOW);

describe('the hours lost to a weather stop', () => {
  it('gives six hours to someone who arrived at 07:30, was stopped at 10:00 and planned to 16:00', () => {
    expect(lost(worker([['07:30', '10:00']]))).toEqual({
      state: 'lost',
      lostMinutes: 360,
      workedDuringMinutes: 0,
    });
  });

  it('ends at the resumption and takes off time recorded during the stop, at any site', () => {
    const resumed = stop({ resumedAt: at('13:00') });
    expect(
      lost(
        worker([
          ['07:30', '10:15'],
          ['11:00', '12:00', false],
          ['13:00', '16:00'],
        ]),
        resumed,
      ),
    ).toEqual({ state: 'lost', lostMinutes: 105, workedDuringMinutes: 75 });
  });

  it('counts nothing without a start at the site before the stop, or without planned hours', () => {
    expect(lost(worker([])).state).toBe('no-start');
    expect(lost(worker([['07:30', '09:00', false]])).state).toBe('no-start');
    expect(lost(worker([['07:30', '10:00']], { planned: [] }))).toMatchObject({
      state: 'no-plan',
      lostMinutes: 0,
    });
  });

  it('counts time still running as worked until now', () => {
    const w = worker([['07:30', null]]);
    expect(lostTime([{ stop: stop(), worker: w }], ZONE, at('11:00')).lostMinutes).toBe(300);
  });

  it('counts no minute twice when two stops overlap, and leaves other staff and withdrawn stops out', () => {
    const w = worker([['07:30', '10:00']]);
    const days = lostDays(
      [
        stop({ workers: [w, worker([['07:30', '10:00']], { workerId: 'w2', otherStaff: true })] }),
        stop({ id: 's2', weather: 'wind', stoppedAt: at('12:00'), workers: [w] }),
        stop({ id: 's3', stoppedAt: at('08:00'), withdrawn: true, workers: [w] }),
      ],
      ZONE,
      NOW,
    );
    expect(days).toHaveLength(1);
    expect(days[0]).toMatchObject({ weather: ['rain', 'wind'], lost: { lostMinutes: 360 } });
  });

  it('flags for the office who left before the resumption while told to stay available', () => {
    const kept = stop({ keptAvailable: true, resumedAt: at('13:00') });
    expect(leftBeforeResume(kept, worker([['07:30', '11:00']]))).toBe(true);
    expect(leftBeforeResume(kept, worker([['07:30', '13:00']]))).toBe(false);
    expect(leftBeforeResume(stop({ resumedAt: at('13:00') }), worker([['07:30', '11:00']]))).toBe(
      false,
    );
  });
});

it('turns a clock time into its instant, in winter and in summer', () => {
  expect(instantOn('2027-01-13', '10:00', ZONE)).toBe('2027-01-13T09:00:00.000Z');
  expect(instantOn('2027-07-13', '00:30', ZONE)).toBe('2027-07-12T22:30:00.000Z');
  expect(instantOn('2027-01-13', '', ZONE)).toBeNull();
  expect(clockOf('2027-07-13T06:05:00.000Z', ZONE)).toBe('08:05');
});

describe('the payroll week', () => {
  const [first] = REFERENCE_WEEK.workers;
  const week = (overrides: Partial<PayrollWeek> = {}): PayrollWeek => {
    const day = (time: string): string => instantOn('2026-06-05', time, ZONE) ?? '';
    return {
      ...REFERENCE_WEEK,
      weatherStops: [
        stop({
          date: '2026-06-05',
          stoppedAt: day('11:20'),
          workers: [
            {
              ...worker([]),
              workerId: first?.workerId ?? '',
              recorded: [{ startedAt: day('07:00'), endedAt: day('11:20'), here: true }],
            },
          ],
        }),
      ],
      ...overrides,
    };
  };
  const lines = (w: PayrollWeek) =>
    buildPayrollFile(w).lines.filter((line) => line.kind === 'weather-stop');

  it('gets a line for the hours lost, which reconciles and never waits for a code', () => {
    const w = week();
    expect(lines(w)).toMatchObject([{ date: '2026-06-05', minutes: 280, code: '' }]);
    expect(buildPayrollFile(w).missing).toMatchObject([{ kind: 'weather-stop', minutes: 280 }]);
    expect(reconcile(buildPayrollFile(w).lines, expectedTotals(w)).matches).toBe(true);
  });

  it('has none when the 1981 list does not cover the work, or the week is not approved', () => {
    expect(lines(week({ weatherListActivity: 'no' }))).toEqual([]);
    expect(lines(week({ weatherListActivity: 'yes' }))).toHaveLength(1);
    const waiting = REFERENCE_WEEK.workers.map((w) => ({
      ...w,
      timesheet: 'not-approved' as const,
    }));
    expect(lines(week({ workers: waiting }))).toEqual([]);
  });

  it('takes approved leave of that day off the hours lost', () => {
    const workers = REFERENCE_WEEK.workers.map((w, index) =>
      index === 0
        ? {
            ...w,
            absences: [
              {
                requestId: 'r1',
                date: '2026-06-05',
                category: 'unpaid-leave' as const,
                startsAt: '14:00',
                endsAt: '16:00',
                minutes: 120,
              },
            ],
          }
        : w,
    );
    expect(lines(week({ workers }))).toMatchObject([{ minutes: 160 }]);
  });
});

describe('changes waiting on the phone', () => {
  const action = (path: string, body: Record<string, unknown>, order: number): OutboxAction => ({
    id: String(order),
    userId: 'u1',
    path,
    body,
    capturedAt: at('10:00'),
    order,
    state: 'pending',
    reason: null,
    attempts: 0,
    meta: {},
  });
  const site = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const id = 'd0e1f2a3-0000-4000-8000-00000000d001';

  it('shows a stop and its resumption recorded offline, on top of the saved day', () => {
    const day = {
      worksiteId: site,
      siteLabel: 'Harbour Lane 12',
      date: '2027-01-13',
      crew: [worker([['07:30', null]])],
      stops: [],
    };
    const create = action(
      `/worksites/${site}/weather-stops`,
      { id, date: day.date, weather: 'frost', stoppedAt: at('10:00'), workerIds: ['w1'] },
      1,
    );
    const resume = action(
      `/weather-stops/${id}/actions`,
      { mutationId: 'm1', action: 'resume', version: 1, resumedAt: at('11:00') },
      2,
    );
    expect(withQueuedStops(day, [create, resume, resume], 'Sam')).toMatchObject([
      { weather: 'frost', resumedAt: at('11:00'), version: 2, waiting: true, workers: [{}] },
    ]);
    expect(withQueuedStops({ ...day, date: '2027-01-14' }, [create], 'Sam')).toEqual([]);
  });
});
