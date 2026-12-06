import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { VehicleView, Worker } from '../api/models';
import { settle } from '../testing/settle';
import { Vehicles } from './vehicles';

const ROBIN: Worker = {
  id: 'w1',
  displayName: 'Robin Worker (demo)',
  userId: 'u1',
  active: true,
  erased: false,
  version: 1,
  engagements: [],
};
const KIM: Worker = { ...ROBIN, id: 'w2', displayName: 'Kim Roofer (demo)', userId: null };
const VAN: VehicleView = {
  id: 'v1',
  label: 'Van 1 (demo)',
  plate: '1-ABC-123',
  unit: 'km',
  state: 'active',
  version: 1,
  fuel: 'diesel',
  category: 'n1',
  euroStandard: 'euro-4',
  n1Class: null,
  firstRegisteredOn: null,
  lastReading: 1042,
  assignments: [
    {
      id: 'a1',
      vehicleId: 'v1',
      workerId: 'w1',
      workerName: 'Robin Worker (demo)',
      startsOn: '2026-11-01',
      endsOn: null,
      version: 1,
    },
  ],
};

describe('Vehicles', () => {
  let fixture: ComponentFixture<Vehicles>;
  let http: HttpTestingController;
  let root: HTMLElement;

  function flushLoad(vehicles: VehicleView[]): void {
    http.expectOne('/api/v1/vehicles').flush({ vehicles });
    http.expectOne('/api/v1/workers').flush({ workers: [ROBIN, KIM] });
  }

  async function render(vehicles: VehicleView[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Vehicles);
    fixture.detectChanges();
    flushLoad(vehicles);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('lists each vehicle with its unit, last reading and who has it', async () => {
    await render([VAN]);
    expect(root.textContent).toContain('Van 1 (demo)');
    expect(root.textContent).toContain('Kilometres');
    expect(root.textContent).toContain('Last reading 1,042 km');
    expect(root.querySelector('.vehicle-assignments')?.textContent).toContain(
      'Robin Worker (demo)',
    );
  });

  it('shows and saves the emission facts the zone check reads', async () => {
    await render([VAN]);
    expect(root.textContent).toContain('Emissions: Diesel · Van (N1) · Euro 4');
    type('#euro-v1', 'euro-6d-temp');
    type('#class-v1', 'ii');
    type('#registered-v1', '2020-10-01');
    await settle(fixture);
    root
      .querySelector<HTMLButtonElement>('button[aria-label="Save the emissions of Van 1 (demo)"]')
      ?.click();
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/vehicles/v1' });
    expect(request.request.body).toEqual({
      fuel: 'diesel',
      category: 'n1',
      euroStandard: 'euro-6d-temp',
      n1Class: 'ii',
      firstRegisteredOn: '2020-10-01',
      version: 1,
    });
    request.flush({});
    await settle(fixture);
    expect(root.textContent).toContain('Emissions saved.');
  });

  it('adds a vehicle with a fixed unit', async () => {
    await render([]);
    type('#vehicle-label', 'Truck (demo)');
    type('#vehicle-unit', 'mi');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.col-side button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/vehicles' });
    expect(request.request.body).toEqual({ label: 'Truck (demo)', plate: null, unit: 'mi' });
    request.flush({});
    await settle(fixture);
    flushLoad([]);
    await settle(fixture);
    expect(root.textContent).toContain('Vehicle added.');
  });

  it('explains an overlapping assignment of a shared vehicle in words', async () => {
    await render([VAN]);
    type('#assign-worker-v1', 'w2');
    type('#assign-from-v1', '2026-11-30');
    await settle(fixture);
    [...root.querySelectorAll<HTMLButtonElement>('button[type="submit"]')]
      .find((button) => button.textContent.trim() === 'Assign')
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/vehicles/v1/assignments' });
    expect(request.request.body).toEqual({ workerId: 'w2', startsOn: '2026-11-30', endsOn: null });
    request.flush(
      { status: 409, reason: 'overlapping-vehicle-assignment' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    flushLoad([VAN]);
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain(
      'End their assignment first, then assign it from the next day.',
    );
  });
});
