import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import VehicleCosts from './vehicle-costs';

// BC45, ADR 0215: the page of vehicle costs, with synthetic vans.
const YEAR = localToday('Europe/Brussels').slice(0, 4);
const LAST = String(Number(YEAR) - 1);
const van = (id: string, state = 'active') => ({
  id,
  label: `Van ${id} (demo)`,
  plate: null,
  unit: 'km',
  state,
  version: 1,
  assignments: [],
  lastReading: null,
});
const cost = (id: string, costOn: string, vehicleId = 'v1') => ({
  id,
  version: 1,
  vehicleId,
  kind: 'fuel',
  costOn,
  amountCents: 8_050,
  reading: null,
  note: 'INV-1 (demo)',
});

async function open(vehicles: unknown[], records: unknown[]) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(VehicleCosts);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne('/api/v1/vehicles').flush({ vehicles });
  await settle(fixture);
  http.expectOne('/api/v1/vehicle-costs').flush({ enabled: true, records });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const type = (id: string, value: string): void => {
    const field = root.querySelector<HTMLInputElement>(`#${id}`);
    if (field === null) throw new Error(id);
    field.value = value;
    field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  };
  return { http, fixture, root, type };
}

describe('VehicleCosts (BC45)', () => {
  it('shows this year, and another year when chosen', async () => {
    const { root, type, fixture } = await open(
      [van('v1'), van('v2', 'archived')],
      [cost('c1', `${YEAR}-01-01`), cost('c2', `${LAST}-06-01`, 'v2')],
    );
    expect(root.querySelector('[data-total]')?.textContent).toContain('Van v1 (demo)');
    expect(root.textContent).toContain('All vehicles: €80.50');
    expect(root.querySelectorAll('[data-cost]')).toHaveLength(1);
    // An archived vehicle keeps its costs but takes no new ones.
    expect(root.querySelectorAll('#cost-vehicleId option')).toHaveLength(1);
    type('cost-year', LAST);
    await settle(fixture);
    expect(root.querySelector('[data-cost]')?.textContent).toContain('Van v2 (demo)');
  });

  it('sends what was typed, in cents', async () => {
    const { http, root, type, fixture } = await open([van('v1')], []);
    expect(root.textContent).toContain('No costs recorded for this year.');
    type('cost-kind', 'service');
    type('cost-amountCents', '320,5');
    type('cost-reading', '41200');
    await settle(fixture);
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' });
    expect(sent.request.body).toMatchObject({
      vehicleId: 'v1',
      kind: 'service',
      amountCents: 32_050,
      reading: 41_200,
      note: null,
    });
  });

  it('asks for a vehicle first', async () => {
    const { root } = await open([], []);
    expect(root.textContent).toContain('Add a vehicle first.');
    expect(root.querySelector('form')).toBeNull();
  });
});
