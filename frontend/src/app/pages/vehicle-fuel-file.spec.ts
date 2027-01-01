import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import VehicleFuelFile from './vehicle-fuel-file';
import { cardFingerprint } from './vehicle-fuel-file-rules';

// BC45, ADR 0215 amendment: everything in the file is invented.
const van = (id: string, plate: string | null) => ({
  id,
  label: `Van ${id}`,
  plate,
  unit: 'km',
  state: 'active',
  version: 1,
  assignments: [],
  lastReading: null,
});
const FILE = [
  'Date;Plate;Amount excl. VAT;Odometer;Driver',
  '01/11/2025;1-ABC-123;50,00;41200;Synthetic Driver',
  '20/11/2025;1-ABC-123;30,00;42000;Synthetic Driver',
  '05/11/2025;CARD-7;20,00;;Synthetic Driver',
].join('\n');

async function open(cards: unknown[] = []) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(VehicleFuelFile);
  const root = fixture.nativeElement as HTMLElement;
  const answer = async (records: unknown[], cards: unknown[] = []): Promise<void> => {
    await settle(fixture);
    http.expectOne({ method: 'GET', url: '/api/v1/vehicle-costs' }).flush({
      enabled: true,
      records,
    });
    await settle(fixture);
    http.expectOne({ method: 'GET', url: '/api/v1/vehicle-cards' }).flush({
      enabled: true,
      records: cards,
    });
    await settle(fixture);
  };
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne('/api/v1/vehicles').flush({ vehicles: [van('v1', '1-ABC-123'), van('v2', null)] });
  await answer([], cards);
  const choose = async (content: string): Promise<void> => {
    const input = must(root.querySelector<HTMLInputElement>('#fuel-file'));
    Object.defineProperty(input, 'files', {
      configurable: true,
      value: [new File([content], 'synthetic.csv')],
    });
    input.dispatchEvent(new Event('change'));
    await vi.waitFor(() => {
      if (root.querySelector('#fuel-columns, [role=alert]') === null) throw new Error('not read');
    });
    await settle(fixture);
  };
  const rows = (): string[] =>
    [...root.querySelectorAll('[data-fuel]')].map((one) => one.textContent.replace(/\s+/g, ' '));
  const save = (): HTMLButtonElement =>
    must([...root.querySelectorAll('button')].find((one) => one.textContent.includes('Save the')));
  const pick = async (id: string, value: string): Promise<void> => {
    const select = must(root.querySelector<HTMLSelectElement>(`#${id}`));
    select.value = value;
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
  };
  return { http, fixture, root, answer, choose, rows, save, pick };
}

describe('costs from a fuel card file (BC45)', () => {
  it('saves one line per vehicle and month, without the driver, and the same id after an error', async () => {
    const { http, fixture, root, answer, choose, rows, save, pick } = await open();
    await choose(FILE);
    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toContain('Van v1 (1-ABC-123), November 2025');
    expect(rows()[0]).toContain('€80.00 · rows: 2');
    expect(rows()[0]).toContain('42,000 km');
    expect(root.textContent).toContain('CARD-7 · rows: 1 · €20.00');
    expect(root.textContent).not.toContain('Synthetic Driver');
    await pick('field-fuel-unknown-0', 'v2');
    expect(rows()).toHaveLength(2);
    expect(root.textContent).toContain('Lines chosen: 2, €100.00');

    save().click();
    await settle(fixture);
    const first = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' });
    const body = first.request.body as { id: string };
    expect(body).toEqual({
      id: body.id,
      vehicleId: 'v2',
      kind: 'fuel',
      entry: 'cost',
      costOn: '2025-11-05',
      amountCents: 2_000,
      reading: null,
      note: null,
    });
    first.flush({}, { status: 500, statusText: 'Synthetic' });
    await answer([]);
    expect(root.querySelector('[role=alert]')).not.toBeNull();

    save().click();
    await settle(fixture);
    const again = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' });
    expect((again.request.body as { id: string }).id).toBe(body.id);
    again.flush({});
    await settle(fixture);
    const second = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' });
    expect(second.request.body).toMatchObject({ vehicleId: 'v1', reading: 42_000 });
    second.flush({});
    await answer(
      [again, second].map(({ request }) => ({ ...(request.body as object), version: 1 })),
    );
    expect(root.querySelector('[role=status]')?.textContent).toContain('Lines saved.');
    expect(rows().every((one) => one.includes('Recorded already'))).toBe(true);
    expect(save().disabled).toBe(true);
  });

  it('remembers the vehicle of a card only when asked, without its number', async () => {
    const { http, fixture, root, answer, choose, save, pick } = await open();
    await choose(FILE);
    await pick('field-fuel-unknown-0', 'v2');
    const remember = must(
      root.querySelector<HTMLInputElement>('[aria-describedby=fuel-remember-hint]'),
    );
    expect(remember.checked).toBe(false);
    remember.click();
    await settle(fixture);
    save().click();
    await settle(fixture);
    for (const id of ['v2', 'v1']) {
      const line = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' });
      expect(line.request.body).toMatchObject({ vehicleId: id });
      line.flush({});
      await settle(fixture);
    }
    const kept = http.expectOne({ method: 'POST', url: '/api/v1/vehicle-cards' });
    const body = kept.request.body as { id: string; vehicleId: string; fingerprint: string };
    expect(body).toEqual({
      id: body.id,
      vehicleId: 'v2',
      fingerprint: await cardFingerprint('card 7'),
    });
    expect(body.fingerprint).toMatch(/^[0-9a-f]{64}$/);
    kept.flush({});
    await answer([], [{ ...body, version: 1 }]);
    expect(root.querySelector('[data-card]')?.textContent).toContain('Van v2');
  });

  it('fills in a remembered vehicle, and gives the card to another one', async () => {
    const card = {
      id: 'c1',
      version: 3,
      vehicleId: 'v2',
      fingerprint: await cardFingerprint('CARD-7'),
    };
    const { http, fixture, root, answer, choose, rows, save, pick } = await open([card]);
    await choose(FILE);
    await vi.waitFor(async () => {
      await settle(fixture);
      expect(rows()).toHaveLength(2);
    });
    const select = must(root.querySelector<HTMLSelectElement>('#field-fuel-unknown-0'));
    expect(select.value).toBe('v2');
    await pick('field-fuel-unknown-0', 'v1');
    must(root.querySelector<HTMLInputElement>('[aria-describedby=fuel-remember-hint]')).click();
    await settle(fixture);
    save().click();
    await settle(fixture);
    http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' }).flush({});
    await settle(fixture);
    const moved = http.expectOne({ method: 'PUT', url: '/api/v1/vehicle-cards/c1' });
    expect(moved.request.body).toEqual({
      vehicleId: 'v1',
      fingerprint: card.fingerprint,
      version: 3,
    });
    moved.flush({});
    await answer([], [{ ...card, vehicleId: 'v1', version: 4 }]);
  });

  it('leaves a remembered vehicle that is no longer in use to the office', async () => {
    const card = {
      id: 'c1',
      version: 1,
      vehicleId: 'gone',
      fingerprint: await cardFingerprint('CARD-7'),
    };
    const { root, choose, rows } = await open([card]);
    await choose(FILE);
    expect(rows()).toHaveLength(1);
    expect(must(root.querySelector<HTMLSelectElement>('#field-fuel-unknown-0')).value).toBe('');
  });

  it('lays the file beside its invoice, and takes over the number as the note', async () => {
    const { http, fixture, root, choose, pick, save } = await open();
    await choose(FILE);
    expect(root.textContent).toContain('The whole file comes to €100.00, in 3 rows.');
    must(root.querySelector<HTMLButtonElement>('flie-vehicle-fuel-invoice button')).click();
    await settle(fixture);
    const invoice = (id: string, netCents: number, over: object = {}) => ({
      id,
      kind: 'invoice',
      number: `F-${id}`,
      supplierName: 'Card Example (synthetic)',
      issuedOn: localToday('Europe/Brussels'),
      netCents,
      vatCents: 0,
      ...over,
    });
    http.expectOne('/api/v1/supplier-invoices').flush({
      invoices: [
        invoice('1', 10_000),
        invoice('2', 11_250),
        invoice('3', 10_000, { kind: 'credit-note' }),
        invoice('4', 10_000, { issuedOn: '2020-01-01' }),
      ],
    });
    await settle(fixture);
    expect(root.querySelectorAll('#field-fuel-invoice option')).toHaveLength(3);
    const answer = () => root.querySelector('[data-invoice-answer]')?.textContent;
    await pick('field-fuel-invoice', '2');
    expect(answer()).toContain('The invoice is €12.50 higher than the file');
    await pick('field-fuel-invoice', '1');
    expect(answer()).toContain('are the same: €100.00');
    save().click();
    await settle(fixture);
    expect(
      http.expectOne({ method: 'POST', url: '/api/v1/vehicle-costs' }).request.body,
    ).toMatchObject({ note: 'Card Example (synthetic) F-1' });
  });

  it('says what is wrong with a file or a column', async () => {
    const { root, choose, pick } = await open();
    await choose('nothing here');
    expect(root.querySelector('[role=alert]')?.textContent).toContain('not a CSV file');
    await choose(FILE);
    await pick('field-fuel-day', '3');
    expect(root.querySelector('[data-problem]')?.textContent).toContain('41200');
    expect(root.querySelector('[data-fuel]')).toBeNull();
  });
});
