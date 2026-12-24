import {
  addMonths,
  leakAdvice,
  maintenanceTasks,
  missingOnCopy,
  regionNote,
  reportBy,
  serviceAdvice,
  type Appliance,
  type ApplianceVisit,
} from './maintenance-rules';

const visit = (kind: ApplianceVisit['kind'], doneOn: string, over = {}): ApplianceVisit => ({
  id: `${kind}-${doneOn}`,
  applianceId: 'a',
  doneOn,
  kind,
  workerId: null,
  workerName: null,
  workerNumber: null,
  companyNumber: null,
  reference: null,
  refrigerant: null,
  quantityGrams: null,
  reason: null,
  gasOrigin: null,
  gasSource: null,
  findings: null,
  reportedOn: null,
  recordedAt: '2026-01-01T00:00:00Z',
  ...over,
});
const boiler = (over: Partial<Appliance> = {}): Appliance => ({
  id: 'a',
  worksiteId: 's1',
  kind: 'boiler',
  label: 'Boiler',
  identifier: null,
  buildYear: null,
  fuel: 'gas',
  powerWatts: 24_000,
  refrigerant: null,
  gasGroup: null,
  chargeGrams: null,
  co2eKg: null,
  sealed: null,
  residential: null,
  leakDetection: null,
  endedOn: null,
  version: 1,
  visits: [],
  ...over,
});
const cooling = (over: Partial<Appliance> = {}): Appliance =>
  boiler({
    kind: 'air-conditioner',
    fuel: null,
    powerWatts: null,
    gasGroup: 'hfc',
    co2eKg: 6_000,
    chargeGrams: 4_000,
    sealed: false,
    ...over,
  });

describe('maintenance rules', () => {
  it('adds months without leaving the month', () => {
    expect(addMonths('2027-11-30', 3)).toBe('2028-02-29');
    expect(addMonths('2028-02-29', 12)).toBe('2029-02-28');
    expect(addMonths('2026-10-15', 3)).toBe('2027-01-15');
  });

  it('counts a Flemish gas boiler from 20 kW two years, with three months more', () => {
    const serviced = boiler({ visits: [visit('full-service', '2026-03-10')] });
    const due = { kind: 'due', months: 24, due: '2028-03-10', latest: '2028-06-10' };
    expect(serviceAdvice(serviced, 'flanders')).toEqual({ ...due, fromInspection: false });
    // A service in the margin does not move the rhythm; one after it, or early, starts a new one.
    for (const [day, next] of [
      ['2028-05-20', '2030-03-10'],
      ['2028-06-11', '2030-06-11'],
      ['2027-09-01', '2029-09-01'],
    ] as const) {
      const visits = [visit('full-service', day), ...serviced.visits];
      expect(serviceAdvice(boiler({ visits }), 'flanders')).toMatchObject({ due: next });
    }
  });

  it('names what the region adds, without a date', () => {
    expect(regionNote('boiler', 'brussels')).toBe('service.brussels');
    expect(regionNote('boiler', 'flanders')).toBeNull();
    expect(regionNote('boiler', null)).toBeNull();
    expect(regionNote('heat-pump', 'flanders')).toBe('leak.flanders');
    expect(regionNote('heat-pump', 'brussels')).toBe('leak.brussels');
    expect(regionNote('heat-pump', 'wallonia')).toBe('leak.wallonia');
    expect(regionNote('heat-pump', null)).toBeNull();
  });

  it('says what it does not know instead of guessing', () => {
    const visits = [visit('full-service', '2026-03-10')];
    for (const region of ['brussels', 'wallonia', null] as const)
      expect(serviceAdvice(boiler({ visits }), region)).toEqual({ kind: 'no-rule' });
    expect(serviceAdvice(boiler({ powerWatts: null }), 'flanders')).toEqual({ kind: 'unknown' });
    expect(serviceAdvice(boiler({ fuel: null }), 'flanders')).toEqual({ kind: 'unknown' });
    expect(serviceAdvice(boiler({ powerWatts: 19_900 }), 'flanders').kind).toBe('no-interval');
    expect(serviceAdvice(boiler({ fuel: 'solid', powerWatts: null }), 'flanders')).toEqual({
      kind: 'no-visit',
      months: 12,
    });
    expect(
      serviceAdvice(boiler({ visits: [visit('first-inspection', '2026-01-05')] }), 'flanders'),
    ).toMatchObject({ due: '2028-01-05', fromInspection: true });
  });

  it('asks for the Flemish report within thirty days, until it is noted', () => {
    const done = visit('full-service', '2028-03-01');
    expect(reportBy(boiler(), done, 'flanders')).toBe('2028-03-31');
    expect(reportBy(boiler(), { ...done, reportedOn: '2028-03-05' }, 'flanders')).toBeNull();
    expect(reportBy(boiler(), done, 'brussels')).toBeNull();
    expect(reportBy(boiler(), visit('partial-service', '2028-03-01'), 'flanders')).toBeNull();
    expect(reportBy(boiler(), visit('full-service', '2024-06-30'), 'flanders')).toBeNull();
  });

  it.each<[string, Partial<Appliance>, number | 'none' | 'unknown']>([
    ['under 5 tonnes', { co2eKg: 4_999 }, 'none'],
    ['from 5 tonnes', { co2eKg: 5_000 }, 12],
    ['with leak detection', { leakDetection: true }, 24],
    ['from 50 tonnes', { co2eKg: 50_000 }, 6],
    ['from 500 tonnes', { co2eKg: 500_000 }, 3],
    ['no CO2 equivalent', { co2eKg: null }, 'unknown'],
    ['no gas group', { gasGroup: null }, 'unknown'],
    ['a refrigerant on neither list', { gasGroup: 'none' }, 'none'],
    ['sealed under 10 tonnes', { sealed: true }, 'none'],
    ['perhaps sealed under 10 tonnes', { sealed: null }, 'unknown'],
    ['sealed from 10 tonnes', { sealed: true, co2eKg: 10_000, residential: false }, 12],
    ['sealed, 3 kg or more', { sealed: true, co2eKg: 10_000 }, 12],
    [
      'sealed, light, at home',
      { sealed: true, co2eKg: 10_000, chargeGrams: 2_900, residential: true },
      'none',
    ],
    [
      'sealed, light, perhaps at home',
      { sealed: true, co2eKg: 10_000, chargeGrams: 2_900 },
      'unknown',
    ],
    ['an HFO by weight', { gasGroup: 'hfo', co2eKg: null, chargeGrams: 10_000 }, 6],
    ['an HFO under 1 kg', { gasGroup: 'hfo', chargeGrams: 999 }, 'none'],
    ['a blend, both measures alike', { gasGroup: 'blend' }, 12],
    ['a blend, measures apart', { gasGroup: 'blend', co2eKg: 60_000 }, 'unknown'],
  ])('leak checks: %s', (_, over, expected) => {
    const advice = leakAdvice(cooling(over));
    expect(advice.kind === 'due' ? advice.months : advice.kind).toBe(expected);
  });

  it('counts leak checks from the last one, and a new one within a month of a repair', () => {
    const visits = [visit('leak-repair', '2026-05-31'), visit('leak-check', '2026-05-31')];
    expect(leakAdvice(cooling({ visits }))).toMatchObject({
      due: '2027-05-31',
      recheckBy: '2026-06-30',
    });
    const checked = [visit('leak-check', '2026-06-10'), ...visits];
    expect(leakAdvice(cooling({ visits: checked }))).toMatchObject({
      due: '2027-06-10',
      recheckBy: null,
    });
    expect(leakAdvice(cooling())).toMatchObject({ due: null });
  });

  it('names what the owner’s copy still misses', () => {
    const topUp = visit('refrigerant-added', '2026-06-01', {
      refrigerant: 'R-32',
      quantityGrams: 300,
      workerName: 'Robin',
      workerNumber: 'T-1',
      companyNumber: 'C-1',
      gasOrigin: 'reclaimed',
    });
    expect(missingOnCopy(topUp)).toEqual(['reason', 'gasSource']);
  });

  it('lists what is to do, earliest first and unknown last', () => {
    const list = [
      cooling({ id: 'unknown', co2eKg: null }),
      boiler({ id: 'later', visits: [visit('full-service', '2028-03-01')] }),
      boiler({ id: 'ended', endedOn: '2026-01-01', visits: [visit('full-service', '2024-01-01')] }),
      boiler({ id: 'small', powerWatts: 10_000 }),
      boiler({ id: 'elsewhere', worksiteId: 's2' }),
    ];
    const tasks = maintenanceTasks(list, (id) => (id === 's1' ? 'flanders' : 'brussels'));
    expect(tasks.map((task) => [task.appliance.id, task.kind, task.by])).toEqual([
      ['later', 'report', '2028-03-31'],
      ['later', 'service', '2030-03-01'],
      ['unknown', 'unknown', null],
      ['elsewhere', 'unknown', null],
    ]);
  });
});
