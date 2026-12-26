import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type {
  DayPass,
  Derogation,
  LowEmissionZone,
  VehicleView,
  ZoneException,
} from '../api/models';
import type { PlannedVisit } from '../shared/low-emission';
import { settle } from '../testing/settle';
import { PlanZones } from './plan-zones';

// BC21, ADR 0035: the Plan page's low-emission warnings, from synthetic zones and vehicles.

const ZONE: LowEmissionZone = {
  id: 'z1',
  name: 'Exampletown (synthetic)',
  state: 'active',
  region: null,
  version: 1,
  worksiteIds: ['harbour'],
  rules: [
    {
      id: 'r1',
      zoneId: 'z1',
      effectiveFrom: '2026-01-01',
      sourceTitle: 'Exampletown notice (synthetic)',
      sourceUrl: 'https://exampletown.example.invalid/lez',
      sourceCheckedOn: '2026-11-02',
      criteria: [
        { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
      ],
      dayPassesPerYear: null,
      recordedAt: '2026-11-02T09:00:00.000Z',
    },
  ],
};

const van = (id: string, euro: VehicleView['euroStandard']): VehicleView => ({
  id,
  label: `Van ${id} (demo)`,
  plate: null,
  unit: 'km',
  state: 'active',
  version: 1,
  fuel: 'diesel',
  category: 'n1',
  euroStandard: euro,
  n1Class: null,
  firstRegisteredOn: null,
  lastReading: null,
  assignments: [
    {
      id: `a-${id}`,
      vehicleId: id,
      workerId: id === 'old' ? 'robin' : 'sam',
      workerName: id === 'old' ? 'Robin (demo)' : 'Sam (demo)',
      startsOn: '2026-11-01',
      endsOn: null,
      version: 1,
    },
  ],
});

const SHIFTS: PlannedVisit[] = [
  {
    workerId: 'robin',
    workerName: 'Robin (demo)',
    worksiteId: 'harbour',
    worksiteLabel: 'Harbour Lane 12 (demo)',
    date: '2026-12-08',
  },
  {
    workerId: 'sam',
    workerName: 'Sam (demo)',
    worksiteId: 'harbour',
    worksiteLabel: 'Harbour Lane 12 (demo)',
    date: '2026-12-08',
  },
  {
    workerId: 'robin',
    workerName: 'Robin (demo)',
    worksiteId: 'yard',
    worksiteLabel: 'Yard (demo)',
    date: '2026-12-09',
  },
];

describe('PlanZones', () => {
  let fixture: ComponentFixture<PlanZones>;
  let http: HttpTestingController;
  let root: HTMLElement;
  /** The derogations the server answers with. */
  let answered: Derogation[] = [];

  const PASSES = '/api/v1/low-emission-day-passes?from=2026-01-01&to=2026-12-31';
  const DEROGATIONS = '/api/v1/low-emission-derogations?from=2026-12-07&to=2026-12-13';

  async function render(
    zones: LowEmissionZone[],
    exceptions: ZoneException[] = [],
    dayPasses: DayPass[] = [],
    vehicles: VehicleView[] = [van('old', 'euro-4'), van('new', 'euro-6d')],
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PlanZones);
    fixture.componentRef.setInput('shifts', SHIFTS);
    fixture.componentRef.setInput('from', '2026-12-07');
    fixture.componentRef.setInput('to', '2026-12-13');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/low-emission-zones').flush({ zones });
    await settle(fixture);
    if (zones.length > 0) {
      http.expectOne('/api/v1/vehicles').flush({ vehicles });
      http
        .expectOne('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13')
        .flush({ exceptions });
      http.expectOne(PASSES).flush({ dayPasses });
      http.expectOne(DEROGATIONS).flush({ derogations: answered });
      await settle(fixture);
    }
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
    answered = [];
    http.verify();
    fixture.destroy();
  });

  it('shows nothing and reads nothing more when the company recorded no zone', async () => {
    await render([]);
    expect(root.textContent.trim()).toBe('');
  });

  it('warns for the older van at the site in the zone, and leaves out a site in no zone', async () => {
    await render([ZONE]);
    const warnings = [...root.querySelectorAll('.warning')].map((li) => li.textContent);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain('Van old (demo) may not enter Exampletown (synthetic)');
    expect(warnings[0]).toContain('asks for Euro 6 or cleaner; this vehicle is Euro 4.');
    expect(warnings[0]).toContain('Planned with: Robin (demo)');
    expect(root.querySelector('a[href="https://exampletown.example.invalid/lez"]')).not.toBeNull();
    // The yard is in no recorded zone: nothing to check, and not listed as not checked.
    expect(root.textContent).not.toContain('Not checked');
    expect(root.textContent).not.toContain('Yard (demo)');
  });

  it('keeps the plan with a reason, for the rule version the warning came from', async () => {
    await render([ZONE]);
    [...root.querySelectorAll<HTMLButtonElement>('.warning button')]
      .find((button) => button.textContent.trim() === 'Keep with a reason')
      ?.click();
    await settle(fixture);
    const input = root.querySelector<HTMLInputElement>('.warning input');
    if (input === null) throw new Error('no reason field');
    input.value = 'Day permit DP-0001 (synthetic)';
    input.dispatchEvent(new Event('input'));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.warning button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/low-emission-exceptions' });
    expect(request.request.body).toMatchObject({
      vehicleId: 'old',
      worksiteId: 'harbour',
      date: '2026-12-08',
      ruleId: 'r1',
      reason: 'Day permit DP-0001 (synthetic)',
    });
    request.flush({ exception: {}, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/low-emission-zones').flush({ zones: [ZONE] });
    await settle(fixture);
    http.expectOne('/api/v1/vehicles').flush({ vehicles: [van('old', 'euro-4')] });
    http.expectOne('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13').flush({
      exceptions: [
        {
          id: 'k1',
          vehicleId: 'old',
          worksiteId: 'harbour',
          date: '2026-12-08',
          ruleId: 'r1',
          reason: 'Day permit DP-0001 (synthetic)',
          recordedAt: '2026-12-03T10:00:00.000Z',
        },
      ],
    });
    http.expectOne(PASSES).flush({ dayPasses: [] });
    http.expectOne(DEROGATIONS).flush({ derogations: answered });
    await settle(fixture);
    expect(root.textContent).toContain('Plan kept with your reason.');
    expect(root.querySelector('.warning.kept')?.textContent).toContain(
      'Kept: Day permit DP-0001 (synthetic)',
    );
  });

  // ADR 0035 amendment of 5 December 2026: day passes and estimated standards.
  const pass = (id: string, date: string): DayPass => ({
    id,
    vehicleId: 'old',
    zoneId: 'z1',
    date,
    reference: null,
    recordedAt: '2026-12-03T10:00:00.000Z',
  });

  it('records a day pass for a warning, and never refuses one for the yearly number', async () => {
    const limited = {
      ...ZONE,
      rules: ZONE.rules.map((rule) => ({ ...rule, dayPassesPerYear: 2 })),
    };
    await render([limited], [], [pass('p1', '2026-03-02')]);
    expect(root.querySelector('.warning')?.textContent).toContain(
      'Day passes recorded in Exampletown (synthetic) this calendar year: 1 of the 2 in the source.',
    );
    [...root.querySelectorAll<HTMLButtonElement>('.warning button')]
      .find((button) => button.textContent.trim() === 'Record a day pass')
      ?.click();
    await settle(fixture);
    const input = root.querySelector<HTMLInputElement>('.warning input');
    if (input === null) throw new Error('no reference field');
    input.value = ' DP-0002 (synthetic) ';
    input.dispatchEvent(new Event('input'));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.warning button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/low-emission-day-passes' });
    expect(request.request.body).toMatchObject({
      vehicleId: 'old',
      zoneId: 'z1',
      date: '2026-12-08',
      reference: 'DP-0002 (synthetic)',
    });
    request.flush({ dayPass: {}, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/low-emission-zones').flush({ zones: [limited] });
    await settle(fixture);
    http.expectOne('/api/v1/vehicles').flush({ vehicles: [van('old', 'euro-4')] });
    http
      .expectOne('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13')
      .flush({ exceptions: [] });
    http.expectOne(PASSES).flush({
      dayPasses: [pass('p1', '2026-03-02'), { ...pass('p2', '2026-12-08'), reference: 'DP-0002' }],
    });
    http.expectOne(DEROGATIONS).flush({ derogations: answered });
    await settle(fixture);
    const warning = root.querySelector('.warning.kept')?.textContent ?? '';
    expect(warning).toContain('Day pass recorded: DP-0002');
    expect(warning).toContain('this calendar year: 2. The 2 in the source are reached.');
  });

  // ADR 0035 implementation note of 5 December 2026: a pass recorded by mistake is withdrawn.
  it('withdraws a day pass with an optional reason, and the warning shows again', async () => {
    await render([ZONE], [], [{ ...pass('p2', '2026-12-08'), reference: 'DP-0002' }]);
    expect(root.querySelector('.warning.kept')?.textContent).toContain(
      'Day pass recorded: DP-0002',
    );
    [...root.querySelectorAll<HTMLButtonElement>('.warning button')]
      .find((button) => button.textContent.trim() === 'Withdraw the day pass')
      ?.click();
    await settle(fixture);
    const input = root.querySelector<HTMLInputElement>('#withdraw-p2');
    if (input === null) throw new Error('no reason field');
    expect(input.required).toBe(false);
    input.value = ' Typed for the wrong van ';
    input.dispatchEvent(new Event('input'));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.warning button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/low-emission-day-passes/p2' });
    expect(request.request.body).toEqual({ withdrawn: true, reason: 'Typed for the wrong van' });
    request.flush({ ...pass('p2', '2026-12-08'), withdrawnAt: '2026-12-05T10:00:00.000Z' });
    await settle(fixture);
    http.expectOne('/api/v1/low-emission-zones').flush({ zones: [ZONE] });
    await settle(fixture);
    http.expectOne('/api/v1/vehicles').flush({ vehicles: [van('old', 'euro-4')] });
    http
      .expectOne('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13')
      .flush({ exceptions: [] });
    http.expectOne(PASSES).flush({ dayPasses: [] });
    http.expectOne(DEROGATIONS).flush({ derogations: answered });
    await settle(fixture);
    expect(root.textContent).toContain('Day pass withdrawn.');
    expect(root.querySelector('.warning.kept')).toBeNull();
    expect(root.querySelector('.warning')?.textContent).toContain('Record a day pass');
  });

  it('records a derogation with the days on the decision, and withdraws one', async () => {
    const button = (name: string) =>
      [...root.querySelectorAll<HTMLButtonElement>('.warning button')].find(
        (item) => item.textContent.trim() === name,
      );
    const type = (selector: string, value: string) => {
      const input = root.querySelector<HTMLInputElement>(selector);
      if (input === null) throw new Error(`no ${selector}`);
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const reread = async () => {
      await settle(fixture);
      http.expectOne('/api/v1/low-emission-zones').flush({ zones: [ZONE] });
      await settle(fixture);
      http.expectOne('/api/v1/vehicles').flush({ vehicles: [van('old', 'euro-4')] });
      http
        .expectOne('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13')
        .flush({ exceptions: [] });
      http.expectOne(PASSES).flush({ dayPasses: [] });
      http.expectOne(DEROGATIONS).flush({ derogations: answered });
      await settle(fixture);
    };
    await render([ZONE]);
    button('Record a derogation or permit')?.click();
    await settle(fixture);
    // The last day is on the decision: nothing is filled in, and without it nothing is saved.
    expect(button('Record it')?.disabled).toBe(true);
    type('.warning [id^="last-"]', '2027-03-31');
    type('.warning [id^="grant-"]', ' LEZ-1 ');
    await settle(fixture);
    button('Record it')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/low-emission-derogations' });
    expect(request.request.body).toMatchObject({
      vehicleId: 'old',
      zoneId: 'z1',
      firstDay: '2026-12-08',
      lastDay: '2027-03-31',
      reference: 'LEZ-1',
    });
    request.flush({ derogation: {}, replayed: false }, { status: 201, statusText: 'Created' });
    answered = [
      {
        id: 'd1',
        vehicleId: 'old',
        zoneId: 'z1',
        firstDay: '2026-12-08',
        lastDay: '2027-03-31',
        reference: 'LEZ-1',
        recordedAt: '2026-12-03T10:00:00.000Z',
      },
    ];
    await reread();
    const kept = root.querySelector('.warning.kept')?.textContent ?? '';
    expect(kept).toContain('Derogation or permit recorded from');
    expect(kept).toContain('LEZ-1');
    // It answers the warning; it does not say that the vehicle is allowed.
    expect(kept).toContain('may not enter');

    button('Withdraw the derogation or permit')?.click();
    await settle(fixture);
    button('Withdraw')?.click();
    const undo = http.expectOne({ method: 'PATCH', url: '/api/v1/low-emission-derogations/d1' });
    expect(undo.request.body).toEqual({ withdrawn: true, reason: null });
    undo.flush({});
    answered = [];
    await reread();
    expect(root.textContent).toContain('Derogation or permit withdrawn.');
    expect(root.querySelector('.warning.kept')).toBeNull();
  });

  it('shows the limit as unknown when the version records no number', async () => {
    await render([ZONE]);
    expect(root.querySelector('.warning')?.textContent).toContain(
      'this calendar year: 0. The number allowed is not recorded.',
    );
  });

  it('warns on an estimated standard and says so, and never counts an estimate as allowed', async () => {
    const flemish = { ...ZONE, region: 'flanders' as const };
    const estimated = (id: string, firstRegisteredOn: string): VehicleView => ({
      ...van(id, null),
      n1Class: 'iii',
      firstRegisteredOn,
    });
    await render(
      [flemish],
      [],
      [],
      [estimated('old', '2013-05-12'), estimated('new', '2023-02-01')],
    );
    const warnings = [...root.querySelectorAll('.warning')].map((li) => li.textContent);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain(
      'this vehicle is estimated Euro 5 from its first registration date (Flemish table).',
    );
    expect(warnings[0]).toContain('Read the Euro standard from the registration certificate');
    // Estimated Euro 6d would let the newer van in, but it stays under Not checked.
    expect(root.querySelector('details')?.textContent).toContain(
      'estimated Euro 6d from its first registration date (Flemish table) would let it in',
    );
  });
});
