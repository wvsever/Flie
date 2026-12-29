import type {
  DayPass,
  EuroStandard,
  LezRegion,
  LowEmissionZone,
  N2Mass,
  VehicleView,
  ZoneException,
  ZoneRule,
} from '../api/models';
import {
  estimateEuro,
  planChecks,
  ruleInForce,
  zoneAccess,
  type PlannedVisit,
} from './low-emission';

// BC21, ADR 0035: the browser's check of planned vehicles against the zone rules a company
// recorded. Synthetic zone, sites and vehicles.

const RULE: ZoneRule = {
  id: 'rule-2026',
  zoneId: 'zone',
  effectiveFrom: '2026-01-01',
  sourceTitle: 'Exampletown notice (synthetic)',
  sourceUrl: 'https://exampletown.example.invalid/lez',
  sourceCheckedOn: '2026-11-02',
  criteria: [
    { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
    { fuel: 'petrol', categories: ['n1'], access: 'banned', minimumEuro: null },
    {
      fuel: 'electric',
      categories: ['m1', 'n1', 'n2', 'n3'],
      access: 'allowed',
      minimumEuro: null,
    },
  ],
  dayPassesPerYear: null,
  recordedAt: '2026-11-02T09:00:00.000Z',
};

const ZONE: LowEmissionZone = {
  id: 'zone',
  name: 'Exampletown (synthetic)',
  state: 'active',
  region: null,
  version: 1,
  rules: [RULE],
  worksiteIds: ['harbour'],
};

const vehicle = (id: string, overrides: Partial<VehicleView> = {}): VehicleView => ({
  id,
  label: `Van ${id}`,
  plate: null,
  unit: 'km',
  state: 'active',
  version: 1,
  fuel: 'diesel',
  category: 'n1',
  euroStandard: 'euro-4',
  n1Class: null,
  firstRegisteredOn: null,
  lastReading: null,
  assignments: [
    {
      id: `a-${id}`,
      vehicleId: id,
      workerId: 'robin',
      startsOn: '2026-01-01',
      endsOn: null,
      version: 1,
      workerName: 'Robin',
    },
  ],
  ...overrides,
});

const shift = (overrides: Partial<PlannedVisit> = {}): PlannedVisit => ({
  workerId: 'robin',
  workerName: 'Robin',
  worksiteId: 'harbour',
  worksiteLabel: 'Harbour Lane 12',
  date: '2026-12-08',
  ...overrides,
});

describe('zone access', () => {
  it('lets a vehicle in from the minimum standard and keeps an older one out', () => {
    expect(zoneAccess({ fuel: 'diesel', category: 'n1', euroStandard: 'euro-6' }, RULE).kind).toBe(
      'allowed',
    );
    expect(zoneAccess({ fuel: 'diesel', category: 'n1', euroStandard: 'euro-6d' }, RULE).kind).toBe(
      'allowed',
    );
    expect(zoneAccess({ fuel: 'diesel', category: 'n1', euroStandard: 'euro-5' }, RULE).kind).toBe(
      'not-allowed',
    );
  });

  it('keeps a banned fuel out whatever its standard, and lets an allowed one in without one', () => {
    expect(zoneAccess({ fuel: 'petrol', category: 'n1', euroStandard: 'euro-7' }, RULE).kind).toBe(
      'not-allowed',
    );
    expect(zoneAccess({ fuel: 'electric', category: 'n3', euroStandard: null }, RULE).kind).toBe(
      'allowed',
    );
  });

  it('says unknown, never allowed, when a fact is missing or no criterion covers the vehicle', () => {
    expect(zoneAccess({ fuel: null, category: 'n1', euroStandard: 'euro-6' }, RULE)).toMatchObject({
      kind: 'unknown',
      why: 'vehicle-facts',
    });
    expect(zoneAccess({ fuel: 'diesel', category: 'n1', euroStandard: null }, RULE)).toMatchObject({
      kind: 'unknown',
      why: 'vehicle-facts',
    });
    expect(
      zoneAccess({ fuel: 'diesel', category: 'n3', euroStandard: 'euro-6' }, RULE),
    ).toMatchObject({ kind: 'unknown', why: 'not-covered' });
    expect(zoneAccess({ fuel: 'gas', category: 'n1', euroStandard: 'euro-6' }, RULE)).toMatchObject(
      {
        kind: 'unknown',
        why: 'not-covered',
      },
    );
  });
});

describe('the version in force', () => {
  it('is the latest from on or before the day, and the last recorded on equal days', () => {
    const later = { ...RULE, id: 'rule-2027', effectiveFrom: '2027-01-01' };
    const fix = { ...later, id: 'fix', recordedAt: '2026-12-01T00:00:00.000Z' };
    expect(ruleInForce([later, RULE], '2025-12-31')).toBeNull();
    expect(ruleInForce([later, RULE], '2026-12-31')?.id).toBe('rule-2026');
    expect(ruleInForce([fix, later, RULE], '2027-01-01')?.id).toBe('fix');
  });
});

describe('the plan checks', () => {
  it('warns for an older van planned for a site in the zone, and is quiet for a newer one', () => {
    const checks = planChecks(
      [shift()],
      [vehicle('old'), vehicle('new', { euroStandard: 'euro-6d' })],
      [ZONE],
      [],
    );
    expect(checks.map((c) => [c.vehicle.id, c.outcome.kind])).toEqual([
      ['new', 'allowed'],
      ['old', 'not-allowed'],
    ]);
  });

  it('leaves out a site in no zone, and says not checked for a day before any version', () => {
    expect(planChecks([shift({ worksiteId: 'yard' })], [vehicle('old')], [ZONE], [])).toEqual([]);
    const heldEarlier = vehicle('old', {
      assignments: [
        {
          id: 'a',
          vehicleId: 'old',
          workerId: 'robin',
          startsOn: '2025-01-01',
          endsOn: null,
          version: 1,
          workerName: 'Robin',
        },
      ],
    });
    const [early] = planChecks([shift({ date: '2025-12-31' })], [heldEarlier], [ZONE], []);
    expect(early?.outcome).toMatchObject({ kind: 'unknown', why: 'no-rule' });
  });

  it('ignores vehicles nobody planned there holds that day', () => {
    const ended = vehicle('old', {
      assignments: [
        {
          id: 'a',
          vehicleId: 'old',
          workerId: 'robin',
          startsOn: '2026-01-01',
          endsOn: '2026-12-07',
          version: 1,
          workerName: 'Robin',
        },
      ],
    });
    expect(planChecks([shift()], [ended], [ZONE], [])).toEqual([]);
    expect(planChecks([shift({ workerId: 'sam' })], [vehicle('old')], [ZONE], [])).toEqual([]);
  });

  it('lists one check per vehicle, site and day, naming everyone planned there with it', () => {
    const shared = vehicle('old', {
      assignments: [
        {
          id: 'a',
          vehicleId: 'old',
          workerId: 'robin',
          startsOn: '2026-12-08',
          endsOn: '2026-12-08',
          version: 1,
          workerName: 'Robin',
        },
      ],
    });
    const checks = planChecks([shift(), shift({ workerName: 'Robin' })], [shared], [ZONE], []);
    expect(checks).toHaveLength(1);
    expect(checks[0]?.workerNames).toEqual(['Robin']);
  });

  it('counts a kept plan only for the version it answered', () => {
    const kept: ZoneException = {
      id: 'kept',
      vehicleId: 'old',
      worksiteId: 'harbour',
      date: '2026-12-08',
      ruleId: 'rule-2026',
      reason: 'Day permit DP-0001 (synthetic)',
      recordedAt: '2026-12-03T10:00:00.000Z',
    };
    expect(planChecks([shift()], [vehicle('old')], [ZONE], [kept])[0]?.kept?.id).toBe('kept');
    const newer = {
      ...ZONE,
      rules: [RULE, { ...RULE, id: 'rule-dec', effectiveFrom: '2026-12-01' }],
    };
    expect(planChecks([shift()], [vehicle('old')], [newer], [kept])[0]?.kept).toBeNull();
  });
});

// ADR 0035 amendment of 5 December 2026: weight classes, estimated standards and day passes.
describe('N1 weight classes', () => {
  const SPLIT: ZoneRule = {
    ...RULE,
    criteria: [
      {
        fuel: 'diesel',
        categories: ['n1'],
        access: 'minimum',
        minimumEuro: 'euro-6',
        n1Classes: ['i'],
      },
      {
        fuel: 'diesel',
        categories: ['n1'],
        access: 'minimum',
        minimumEuro: 'euro-5',
        n1Classes: ['ii', 'iii'],
      },
    ],
  };
  const van = (n1Class: 'i' | 'ii' | 'iii' | null) => ({
    fuel: 'diesel' as const,
    category: 'n1' as const,
    euroStandard: 'euro-5' as const,
    n1Class,
    firstRegisteredOn: null,
  });

  it('checks a van against the criterion for its class', () => {
    expect(zoneAccess(van('i'), SPLIT).kind).toBe('not-allowed');
    expect(zoneAccess(van('iii'), SPLIT).kind).toBe('allowed');
  });

  it('is not checked when the version splits by class and the class is not recorded', () => {
    expect(zoneAccess(van(null), SPLIT)).toMatchObject({ kind: 'unknown', why: 'n1-class' });
    // A version that does not split by class needs no class.
    expect(zoneAccess(van(null), RULE).kind).toBe('not-allowed');
  });
});

describe('a Euro standard estimated from the first registration date', () => {
  const facts = (
    category: 'm1' | 'n1' | 'n2' | 'n3',
    firstRegisteredOn: string,
    n1Class: 'i' | 'ii' | 'iii' | null = null,
  ) => ({ fuel: 'diesel' as const, category, euroStandard: null, n1Class, firstRegisteredOn });

  it('reads cars and class I vans the same in every region, and without a region', () => {
    expect(estimateEuro(facts('m1', '2015-08-31'), null)).toEqual({
      standard: 'euro-5',
      region: null,
    });
    expect(estimateEuro(facts('m1', '2015-09-01'), 'wallonia')).toEqual({
      standard: 'euro-6',
      region: 'wallonia',
    });
    expect(estimateEuro(facts('n1', '2001-06-01', 'i'), null)?.standard).toBe('euro-3');
    expect(estimateEuro(facts('m1', '2021-01-01'), 'brussels')?.standard).toBe('euro-6d');
  });

  it('gives no estimate for vehicles older than Euro 1, except in Brussels', () => {
    expect(estimateEuro(facts('m1', '1990-01-01'), 'flanders')).toBeNull();
    expect(estimateEuro(facts('m1', '1990-01-01'), null)).toBeNull();
    expect(estimateEuro(facts('m1', '1990-01-01'), 'brussels')?.standard).toBe('euro-0');
  });

  it('reads class II and III vans only with a region, and not from the Walloon cell in doubt', () => {
    expect(estimateEuro(facts('n1', '2013-05-12', 'iii'), null)).toBeNull();
    expect(estimateEuro(facts('n1', '2013-05-12', 'iii'), 'flanders')?.standard).toBe('euro-5');
    expect(estimateEuro(facts('n1', '2021-06-01', 'ii'), 'flanders')?.standard).toBe(
      'euro-6d-temp',
    );
    expect(estimateEuro(facts('n1', '2021-06-01', 'ii'), 'wallonia')).toBeNull();
    expect(estimateEuro(facts('n1', '2020-10-01', 'ii'), 'wallonia')?.standard).toBe(
      'euro-6d-temp',
    );
    // In doubt through 31 December 2021; from 1 January 2022 only the Euro 6d row applies.
    expect(estimateEuro(facts('n1', '2021-12-31', 'iii'), 'wallonia')).toBeNull();
    expect(estimateEuro(facts('n1', '2022-01-01', 'iii'), 'wallonia')?.standard).toBe('euro-6d');
    // A van without a class cannot be read.
    expect(estimateEuro(facts('n1', '2013-05-12'), 'flanders')).toBeNull();
  });

  it('reads lorries over 12 t by region, leaving out the misprinted and later Brussels rows', () => {
    expect(estimateEuro(facts('n3', '2015-01-01'), 'flanders')?.standard).toBe('euro-6');
    expect(estimateEuro(facts('n3', '2020-01-01'), 'flanders')?.standard).toBe('euro-6');
    expect(estimateEuro(facts('n3', '2020-01-01'), 'brussels')).toBeNull();
    expect(estimateEuro(facts('n3', '1998-01-01'), 'brussels')).toBeNull();
    expect(estimateEuro(facts('n3', '1998-01-01'), 'wallonia')?.standard).toBe('euro-2');
    expect(estimateEuro(facts('n3', '2015-01-01'), null)).toBeNull();
    // N2 splits at a reference mass Flie does not record.
    expect(estimateEuro(facts('n2', '2015-01-01'), 'flanders')).toBeNull();
  });

  it('is never used when a standard is recorded', () => {
    expect(
      estimateEuro({ ...facts('m1', '2010-01-01'), euroStandard: 'euro-6' }, 'flanders'),
    ).toBeNull();
  });

  it('may warn, but an estimate that would let the vehicle in is only not checked', () => {
    expect(zoneAccess(facts('m1', '2010-01-01'), RULE, 'flanders')).toMatchObject({
      kind: 'not-allowed',
      estimate: { standard: 'euro-4', region: 'flanders' },
    });
    expect(zoneAccess(facts('m1', '2022-01-01'), RULE, 'flanders')).toMatchObject({
      kind: 'unknown',
      why: 'estimated',
      estimate: { standard: 'euro-6d' },
    });
    expect(zoneAccess(facts('n1', '2013-05-12', 'iii'), RULE, null)).toMatchObject({
      kind: 'unknown',
      why: 'no-estimate',
    });
    expect(
      zoneAccess({ ...facts('m1', '2010-01-01'), firstRegisteredOn: null }, RULE, 'flanders'),
    ).toMatchObject({ kind: 'unknown', why: 'vehicle-facts' });
  });
});

describe('day passes on the plan', () => {
  const pass = (id: string, date: string, zoneId = 'zone'): DayPass => ({
    id,
    vehicleId: 'old',
    zoneId,
    date,
    reference: null,
    recordedAt: '2026-12-01T09:00:00.000Z',
  });

  it('answers a warning on its day and counts the passes of that calendar year in that zone', () => {
    const zone = { ...ZONE, rules: [{ ...RULE, dayPassesPerYear: 12 }] };
    const [check] = planChecks(
      [shift()],
      [vehicle('old')],
      [zone],
      [],
      [
        pass('p1', '2026-12-08'),
        pass('p2', '2026-03-02'),
        pass('p3', '2025-12-30'),
        pass('p4', '2026-05-05', 'elsewhere'),
      ],
    );
    expect(check?.dayPass?.id).toBe('p1');
    expect(check?.passes).toEqual({ used: 2, limit: 12 });
  });

  it('leaves a withdrawn pass out of the count and does not let it answer the warning', () => {
    const zone = { ...ZONE, rules: [{ ...RULE, dayPassesPerYear: 12 }] };
    const withdrawn = { ...pass('p1', '2026-12-08'), withdrawnAt: '2026-12-05T10:00:00.000Z' };
    const [check] = planChecks(
      [shift()],
      [vehicle('old')],
      [zone],
      [],
      [withdrawn, pass('p2', '2026-03-02')],
    );
    expect(check?.dayPass).toBeNull();
    expect(check?.passes).toEqual({ used: 1, limit: 12 });
  });

  it('lets a derogation answer the warning from its first to its last day, for its vehicle and zone', () => {
    const granted = (firstDay: string, lastDay: string, zoneId = 'zone', vehicleId = 'old') => ({
      id: `${firstDay}/${lastDay}`,
      vehicleId,
      zoneId,
      firstDay,
      lastDay,
      reference: null,
      recordedAt: '2026-12-01T09:00:00.000Z',
    });
    const found = (...list: ReturnType<typeof granted>[]) =>
      planChecks([shift()], [vehicle('old')], [ZONE], [], [], list)[0];
    expect(found(granted('2026-12-08', '2026-12-08'))?.derogation).not.toBeNull();
    // Still not allowed: the derogation answers the warning, it does not change the rule.
    expect(found(granted('2026-12-08', '2026-12-08'))?.outcome.kind).toBe('not-allowed');
    expect(found(granted('2026-11-01', '2026-12-07'))?.derogation).toBeNull();
    expect(found(granted('2026-12-09', '2026-12-31'))?.derogation).toBeNull();
    expect(found(granted('2026-12-01', '2026-12-31', 'elsewhere'))?.derogation).toBeNull();
    expect(found(granted('2026-12-01', '2026-12-31', 'zone', 'new'))?.derogation).toBeNull();
    // Of two that cover the day, the one that lasts longest.
    expect(
      found(granted('2026-12-01', '2026-12-10'), granted('2026-12-01', '2027-02-01'))?.derogation
        ?.lastDay,
    ).toBe('2027-02-01');
  });

  it('shows no count for a vehicle that is let in', () => {
    const [check] = planChecks([shift()], [vehicle('new', { euroStandard: 'euro-6' })], [ZONE], []);
    expect(check?.passes).toBeNull();
    expect(check?.dayPass).toBeNull();
  });
});

// ADR 0035 amendment of 5 December 2026, built 24 December 2026; synthetic rules.
describe('masses, cranes, hybrids and the letters of Euro VI', () => {
  const none = { euroStandard: null, n1Class: null, firstRegisteredOn: null } as const;
  const rule = (...criteria: ZoneRule['criteria']): ZoneRule => ({ ...RULE, criteria });
  const banned = { access: 'banned', minimumEuro: null } as const;
  const allowed = { access: 'allowed', minimumEuro: null } as const;

  it('checks an N2 lorry against the criterion for its mass, and asks for a missing one', () => {
    const split = rule(
      { fuel: 'diesel', categories: ['n2'], ...allowed, n2Masses: ['light'] },
      { fuel: 'diesel', categories: ['n2'], ...banned, n2Masses: ['heavy'] },
    );
    const lorry = { ...none, fuel: 'diesel', category: 'n2' } as const;
    expect(zoneAccess({ ...lorry, n2Mass: 'light' }, split).kind).toBe('allowed');
    expect(zoneAccess({ ...lorry, n2Mass: 'heavy' }, split).kind).toBe('not-allowed');
    expect(zoneAccess(lorry, split)).toMatchObject({ kind: 'unknown', why: 'n2-mass' });
  });

  it('checks a crane like any lorry until the rule has a criterion for cranes', () => {
    const crane = {
      ...none,
      fuel: 'diesel',
      category: 'n3',
      euroStandard: 'euro-5',
      mobileCrane: true,
    } as const;
    const lorries = { fuel: 'diesel', categories: ['n3'], ...banned } as const;
    expect(zoneAccess(crane, rule(lorries)).kind).toBe('not-allowed');
    const kind = { fuel: 'diesel', categories: ['n3'], kind: 'mobile-crane' } as const;
    expect(zoneAccess(crane, rule(lorries, { ...kind, ...allowed })).kind).toBe('allowed');
    const derogation = rule(lorries, { ...kind, access: 'derogation', minimumEuro: null });
    expect(zoneAccess(crane, derogation)).toMatchObject({
      kind: 'not-allowed',
      criterion: { access: 'derogation' },
    });
    // A criterion for cranes alone says nothing about another lorry.
    const other = { ...crane, mobileCrane: false };
    expect(zoneAccess(other, rule({ ...kind, ...allowed }))).toMatchObject({ why: 'not-covered' });
  });

  it('lets a hybrid use its own criterion only up to the CO₂ it names', () => {
    const hybrids = rule(
      { fuel: 'diesel', categories: ['m1'], ...allowed, hybridMaxCo2: 50 },
      { fuel: 'diesel', categories: ['m1'], ...banned },
    );
    const car = { ...none, fuel: 'diesel', category: 'm1' } as const;
    expect(zoneAccess({ ...car, hybridCo2: 50 }, hybrids).kind).toBe('allowed');
    expect(zoneAccess({ ...car, hybridCo2: 51 }, hybrids).kind).toBe('not-allowed');
    expect(zoneAccess({ ...car, hybridCo2: null }, hybrids).kind).toBe('not-allowed');
  });

  it('ranks Euro VI-D with the light Euro 6d, and VI-E above both', () => {
    const lorry = { ...none, fuel: 'diesel', category: 'n3' } as const;
    const from = (minimumEuro: EuroStandard) =>
      rule({ fuel: 'diesel', categories: ['n3'], access: 'minimum', minimumEuro });
    const access = (euroStandard: EuroStandard, minimum: EuroStandard) =>
      zoneAccess({ ...lorry, euroStandard }, from(minimum)).kind;
    expect(access('euro-6', 'euro-vi-d')).toBe('not-allowed');
    expect(access('euro-6d', 'euro-vi-d')).toBe('allowed');
    expect(access('euro-6e', 'euro-6d')).toBe('allowed');
    expect(access('euro-6e-bis', 'euro-6e')).toBe('allowed');
    expect(access('euro-6d', 'euro-6e')).toBe('not-allowed');
    expect(access('euro-6e', 'euro-7')).toBe('not-allowed');
    expect(access('euro-vi-d', 'euro-6d')).toBe('allowed');
    expect(access('euro-vi-d', 'euro-vi-e')).toBe('not-allowed');
    expect(access('euro-7', 'euro-vi-e')).toBe('allowed');
  });

  it('estimates an N2 lorry with the table for its mass and region', () => {
    const estimate = (day: string, region: LezRegion | null, n2Mass: N2Mass | null) =>
      estimateEuro(
        { ...none, fuel: 'diesel', category: 'n2', firstRegisteredOn: day, n2Mass },
        region,
      )?.standard ?? null;
    // Euro V: from 1 October 2009 above 2,610 kg, from 1 January 2012 below.
    expect(estimate('2010-06-01', 'flanders', 'heavy')).toBe('euro-5');
    expect(estimate('2010-06-01', 'flanders', 'light')).toBe('euro-4');
    expect(estimate('2022-01-01', 'brussels', 'light')).toBe('euro-6d');
    expect(estimate('1990-01-01', 'brussels', 'light')).toBe('euro-0');
    // The misprinted Brussels rows, and Euro VId and VIe by date.
    expect(estimate('1999-01-01', 'brussels', 'light')).toBeNull();
    expect(estimate('2020-01-01', 'brussels', 'heavy')).toBeNull();
    // Wallonia has one column for every lorry.
    expect(estimate('2010-06-01', 'wallonia', null)).toBe('euro-5');
    expect(estimate('2010-06-01', 'flanders', null)).toBeNull();
    expect(estimate('2010-06-01', null, 'heavy')).toBeNull();
  });
});
