import type { LowEmissionZone, VehicleView, ZoneException, ZoneRule } from '../api/models';
import { planChecks, ruleInForce, zoneAccess, type PlannedVisit } from './low-emission';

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
  recordedAt: '2026-11-02T09:00:00.000Z',
};

const ZONE: LowEmissionZone = {
  id: 'zone',
  name: 'Exampletown (synthetic)',
  state: 'active',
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

  it('says not checked for a site with no zone or a day before any version', () => {
    const [noZone] = planChecks([shift({ worksiteId: 'yard' })], [vehicle('old')], [ZONE], []);
    expect(noZone?.outcome).toMatchObject({ kind: 'unknown', why: 'no-zone' });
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
