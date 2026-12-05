import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { LowEmissionZone, VehicleView, ZoneException } from '../api/models';
import type { PlannedVisit } from '../shared/low-emission';
import { settle } from '../testing/settle';
import { PlanZones } from './plan-zones';

// BC21, ADR 0035: the Plan page's low-emission warnings, from synthetic zones and vehicles.

const ZONE: LowEmissionZone = {
  id: 'z1',
  name: 'Exampletown (synthetic)',
  state: 'active',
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

  async function render(zones: LowEmissionZone[], exceptions: ZoneException[] = []): Promise<void> {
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
      http
        .expectOne('/api/v1/vehicles')
        .flush({ vehicles: [van('old', 'euro-4'), van('new', 'euro-6d')] });
      http
        .expectOne('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13')
        .flush({ exceptions });
      await settle(fixture);
    }
    root = fixture.nativeElement as HTMLElement;
  }

  afterEach(() => {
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
    await settle(fixture);
    expect(root.textContent).toContain('Plan kept with your reason.');
    expect(root.querySelector('.warning.kept')?.textContent).toContain(
      'Kept: Day permit DP-0001 (synthetic)',
    );
  });
});
