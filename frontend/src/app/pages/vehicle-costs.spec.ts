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

  it('takes money back off the total and says so on its line', async () => {
    const { http, root, type, fixture } = await open(
      [van('v1')],
      [
        cost('c1', `${YEAR}-01-01`),
        { ...cost('c2', `${YEAR}-01-01`), entry: 'credit', amountCents: 2_000 },
      ],
    );
    expect(root.textContent).toContain('All vehicles: €60.50');
    const lines = [...root.querySelectorAll('[data-cost]')].map((line) => line.textContent);
    expect(lines[0]).not.toContain('Money back');
    expect(lines[1]).toContain('Money back · -€20.00');
    type('cost-entry', 'credit');
    type('cost-amountCents', '15');
    await settle(fixture);
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' });
    expect(sent.request.body).toMatchObject({ entry: 'credit', amountCents: 1_500 });
  });

  it('starts from a supplier invoice, and sends nothing by itself', async () => {
    const { http, root, fixture } = await open(
      [van('v1')],
      [{ ...cost('c1', `${YEAR}-01-01`), note: 'Garage Example G-1' }],
    );
    root.querySelector<HTMLButtonElement>('flie-vehicle-cost-source button')?.click();
    await settle(fixture);
    http.expectOne('/api/v1/supplier-invoices').flush({
      invoices: [
        {
          id: 'i1',
          kind: 'invoice',
          number: 'G-1',
          supplierName: 'Garage Example',
          issuedOn: `${YEAR}-01-01`,
          netCents: 32_000,
        },
      ],
    });
    http
      .expectOne(({ url }) => url.startsWith('/api/v1/expense-receipts?from='))
      .flush({ receipts: [], complete: false });
    await settle(fixture);
    expect(root.textContent).toContain('Not every receipt is shown');
    const list = root.querySelector<HTMLSelectElement>('#cost-source');
    if (list === null) throw new Error('list');
    expect(list.querySelectorAll('optgroup')).toHaveLength(1);
    expect(list.options[1]?.textContent).toContain('€80.50 of it recorded');
    list.value = 'i1';
    list.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#cost-amountCents')?.value).toBe('239.50');
    expect(root.querySelector<HTMLInputElement>('#cost-note')?.value).toBe('Garage Example G-1');
    expect(root.textContent).toContain('The amount is what is left: €239.50.');
    // Nothing is sent before the office saves.
    http.verify();
  });

  it('says so when the lists cannot be read, and can try again', async () => {
    const { http, root, fixture } = await open([van('v1')], []);
    const button = () => root.querySelector<HTMLButtonElement>('flie-vehicle-cost-source button');
    button()?.click();
    await settle(fixture);
    http
      .expectOne('/api/v1/supplier-invoices')
      .flush(null, { status: 500, statusText: 'Synthetic' });
    http.expectOne(({ url }) => url.startsWith('/api/v1/expense-receipts?from='));
    await settle(fixture);
    expect(root.querySelector('flie-vehicle-cost-source [aria-live]')?.textContent).not.toBe('');
    expect(button()?.disabled).toBe(false);
  });

  it('asks for a vehicle first', async () => {
    const { root } = await open([], []);
    expect(root.textContent).toContain('Add a vehicle first.');
    expect(root.querySelector('form')).toBeNull();
  });
});
