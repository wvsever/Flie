import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { MyDay, MyVehicles } from '../api/models';
import { settle } from '../testing/settle';
import { TripCard } from './trip-card';

const VAN: MyVehicles = {
  date: '2026-11-30',
  earliestDate: '2026-11-23',
  workerId: 'w1',
  vehicles: [
    { id: 'v1', label: 'Van 1 (demo)', plate: '1-ABC-123', unit: 'km', lastReading: 1042 },
  ],
};
const DAY: MyDay = {
  date: '2026-11-30',
  worker: { id: 'w1', displayName: 'Robin Worker (demo)' },
  assignments: [
    {
      assignmentId: 'a1',
      siteRole: 'crew',
      worksite: {
        id: 's1',
        label: 'Harbour Lane 12 (demo)',
        address: '',
        timezone: 'Europe/Brussels',
      },
    },
  ],
};

describe('TripCard', () => {
  let fixture: ComponentFixture<TripCard>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(mine: MyVehicles): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TripCard);
    fixture.componentRef.setInput('day', DAY);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/vehicles').flush(mine);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  /** The form is closed until the worker asks for it. */
  async function open(): Promise<void> {
    [...root.querySelectorAll<HTMLButtonElement>('button')]
      .find((b) => b.textContent.includes('Enter a trip'))
      ?.click();
    await settle(fixture);
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('shows nothing to a worker without a vehicle today', async () => {
    await render({ ...VAN, vehicles: [] });
    expect(root.querySelector('section')).toBeNull();
  });

  it('starts from the last reading, shows the distance and records the trip with its own id', async () => {
    await render(VAN);
    expect(root.textContent).toContain('Van 1 (demo)');
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('a[href="/trips"]')).not.toBeNull();
    await open();
    expect(root.querySelector<HTMLInputElement>('#trip-start')?.value).toBe('1042');
    type('#trip-end', '1080');
    type('#trip-purpose', 'site');
    type('#trip-site', 's1');
    await settle(fixture);
    expect(root.textContent).toContain('Distance: 38 km');
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/trips' });
    expect(request.request.body).toMatchObject({
      vehicleId: 'v1',
      tripDate: '2026-11-30',
      startReading: 1042,
      endReading: 1080,
      purpose: 'site',
      worksiteId: 's1',
    });
    expect((request.request.body as { id: string }).id).toMatch(/^[0-9a-f-]{36}$/);
    request.flush({ trip: {}, replayed: false });
    await settle(fixture);
    http.expectOne('/api/v1/me/vehicles').flush({
      ...VAN,
      vehicles: [{ ...VAN.vehicles[0], lastReading: 1080 }],
    });
    await settle(fixture);
    expect(root.textContent).toContain('Trip recorded: 38 km.');
    // The form closes after a trip and opens again from the new reading.
    expect(root.querySelector('form')).toBeNull();
    await open();
    expect(root.querySelector<HTMLInputElement>('#trip-start')?.value).toBe('1080');
  });

  it('warns before sending when the end is below the start, and explains a refusal', async () => {
    await render(VAN);
    await open();
    type('#trip-end', '1000');
    await settle(fixture);
    expect(root.textContent).toContain('The end reading is below the start reading.');
    expect(root.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(true);
    type('#trip-end', '1100');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    http
      .expectOne({ method: 'POST', url: '/api/v1/me/trips' })
      .flush({ status: 409, reason: 'overlapping-trip' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain(
      'These readings overlap another trip of this vehicle.',
    );
  });

  it('keeps nothing offline and says so', async () => {
    await render(VAN);
    await open();
    type('#trip-end', '1100');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    http
      .expectOne({ method: 'POST', url: '/api/v1/me/trips' })
      .error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain(
      'Trips are recorded only with a connection.',
    );
  });
});
