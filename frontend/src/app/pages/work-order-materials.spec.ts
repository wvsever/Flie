import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { DeliveredMaterial, Material, WorkOrder } from '../api/models';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { WorkOrderMaterials } from './work-order-materials';

const ORDER: WorkOrder = {
  id: 'o1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  title: 'Tile the bathroom',
  description: '',
  plannedOn: '2026-12-02',
  assigneeWorkerId: 'w1',
  assigneeName: 'Robin',
  state: 'in-progress',
  completionNote: null,
  version: 3,
  createdAt: '2026-12-01T08:00:00.000Z',
  updatedAt: '2026-12-01T08:00:00.000Z',
};
const PATH = '/api/v1/work-orders/o1/materials';

const DELIVERIES = '/api/v1/work-orders/o1/deliveries';

const row = (over: Partial<Material>): Material => ({
  id: 'r1',
  workOrderId: 'o1',
  item: 'Tile adhesive',
  quantityThousandths: 2500,
  unit: 'bag',
  reversesId: null,
  reversedById: null,
  bookedByName: 'Robin',
  bookedAt: '2026-12-02T09:00:00.000Z',
  mine: true,
  ...over,
});

async function render(
  options: { reviewer?: boolean; rows?: Material[]; language?: 'en' | 'nl' | 'fr' } = {},
) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
    ],
  });
  TestBed.inject(Session).user.set({
    id: 'robin',
    displayName: 'Robin',
    role: options.reviewer === true ? 'supervisor' : 'employee',
  });
  const i18n = TestBed.inject(I18n);
  if (options.language !== undefined && options.language !== 'en') {
    i18n.choose(options.language);
    TestBed.tick();
    await i18n.loadPages();
    await i18n.ready();
  }
  const http = TestBed.inject(HttpTestingController);
  const outbox = TestBed.inject(Outbox);
  const fixture = TestBed.createComponent(WorkOrderMaterials);
  fixture.componentRef.setInput('order', ORDER);
  fixture.componentRef.setInput('canBook', true);
  fixture.componentRef.setInput('reviewer', options.reviewer ?? false);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne(PATH).flush({ materials: options.rows ?? [] });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const button = (name: string) =>
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
  const openForm = async (lines: DeliveredMaterial[] = []): Promise<void> => {
    button('Book material')?.click();
    await settle(fixture);
    http.expectOne(DELIVERIES).flush({ lines });
    await settle(fixture);
  };
  const fill = async (item: string, quantity: string, unit: string): Promise<void> => {
    await openForm();
    const set = (selector: string, value: string, event: string): void => {
      const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
      if (field === null) throw new Error(selector);
      field.value = value;
      field.dispatchEvent(new Event(event));
    };
    set('input[name=item]', item, 'input');
    set('input[name=quantity]', quantity, 'input');
    set('select[name=unit]', unit, 'change');
    await settle(fixture);
  };
  return { fixture, http, outbox, root, text, button, fill, openForm };
}

describe('WorkOrderMaterials', () => {
  it('shows net totals and every booking, struck through once undone', async () => {
    const { text, root } = await render({
      rows: [
        row({ id: 'a', reversedById: 'b' }),
        row({ id: 'b', reversesId: 'a', quantityThousandths: -2500 }),
        row({ id: 'c', item: 'Grout', unit: 'kilogram', quantityThousandths: 1250 }),
      ],
    });
    // The undone adhesive nets to zero and leaves the totals.
    const sums = [...root.querySelectorAll('.totals li')].map((li) => li.textContent.trim());
    expect(sums).toEqual(['1.25 kg · Grout']);
    expect(text()).toContain('All bookings (3)');
    expect(root.querySelectorAll('.reversed')).toHaveLength(1);
    expect(text()).toContain('− 2.5 bags · Tile adhesive');
    // Only the standing booking can be undone.
    expect(root.querySelectorAll('.rows button')).toHaveLength(1);
  });

  it("keeps the worker's booking on the phone and sends it with their other actions", async () => {
    const { fill, button, outbox, http, fixture, text } = await render();
    await fill('  Tile   adhesive ', '2,5', 'bag');
    button('Book')?.click();
    await settle(fixture);
    const sent = http.expectOne(PATH);
    expect(sent.request.method).toBe('POST');
    expect(sent.request.body).toMatchObject({
      item: 'Tile adhesive',
      quantityThousandths: 2500,
      unit: 'bag',
    });
    expect(text()).toContain('Waiting to send');
    // Offline: it stays waiting on the phone.
    sent.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    expect(outbox.pending()).toHaveLength(1);
    expect(text()).toContain('2.5 bags · Tile adhesive');
  });

  const CEMENT: DeliveredMaterial = {
    bookingId: 'd1',
    item: 'Cement',
    quantityThousandths: 8500,
    unit: 'bag',
    deliveredOn: '2026-12-02',
    supplierName: 'Example Supplies (demo)',
  };

  it('fills in the form from a delivered line and offers it once', async () => {
    const { openForm, button, http, fixture, root, text } = await render({
      rows: [
        row({ id: 'd2', item: 'Grout' }),
        row({ id: 'r9', item: 'cement', quantityThousandths: 2000 }),
      ],
    });
    // The grout of this delivery is in the ledger already.
    await openForm([CEMENT, { ...CEMENT, bookingId: 'd2', item: 'Grout' }]);
    expect(root.querySelectorAll('.delivered li')).toHaveLength(1);
    expect(text()).toContain('8.5 bags · Cement');
    expect(text()).toContain('2 bags already booked');
    button('Take over')?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('input[name=quantity]')?.value).toBe('8,5');
    button('Book')?.click();
    await settle(fixture);
    const sent = http.expectOne(PATH);
    expect(sent.request.body).toEqual({
      id: 'd1',
      item: 'Cement',
      quantityThousandths: 8500,
      unit: 'bag',
    });
    sent.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    // Waiting on this phone, it is not offered again.
    await openForm([CEMENT]);
    expect(root.querySelector('.delivered')).toBeNull();
  });

  it('books another item under its own id after a delivered line was picked', async () => {
    const { openForm, button, http, fixture, root } = await render({ reviewer: true });
    await openForm([CEMENT]);
    button('Take over')?.click();
    await settle(fixture);
    const item = root.querySelector<HTMLInputElement>('input[name=item]');
    if (item === null) throw new Error('item');
    item.value = 'Sand';
    item.dispatchEvent(new Event('input'));
    button('Book')?.click();
    await settle(fixture);
    const body = http.expectOne(PATH).request.body as { id: string; item: string };
    expect(body.item).toBe('Sand');
    expect(body.id).not.toBe('d1');
  });

  it('says that a colleague took the line over first, and offers no second try', async () => {
    const { openForm, button, http, fixture, text } = await render();
    await openForm([CEMENT]);
    button('Take over')?.click();
    await settle(fixture);
    button('Book')?.click();
    await settle(fixture);
    http
      .expectOne(PATH)
      .flush({ reason: 'mutation-reused' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('This delivery was already booked on this work order.');
    expect(button('Try again')).toBeUndefined();
    expect(button('Discard')).toBeDefined();
  });

  it('shows a refused booking with Try again and Discard', async () => {
    const { fill, button, http, fixture, text, outbox } = await render();
    await fill('Grout', '1', 'kilogram');
    button('Book')?.click();
    await settle(fixture);
    http.expectOne(PATH).flush({ reason: 'not-bookable' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('Material is booked only on work in progress or completed');
    button('Discard')?.click();
    await settle(fixture);
    expect(outbox.actions()).toHaveLength(0);
  });

  it('refuses an empty item or a bad quantity before sending', async () => {
    const { fill, button, http, fixture, text } = await render();
    await fill('Grout', '0', 'kilogram');
    button('Book')?.click();
    await settle(fixture);
    expect(text()).toContain('Enter a quantity above zero');
    http.expectNone(PATH);
  });

  it('lets a reviewer book online and undo anyone’s booking', async () => {
    const { fill, button, http, fixture, root } = await render({
      reviewer: true,
      rows: [row({ mine: false })],
    });
    await fill('Grout', '3', 'kilogram');
    button('Book')?.click();
    await settle(fixture);
    http.expectOne((r) => r.method === 'POST' && r.url === PATH).flush({ material: row({}) });
    await settle(fixture);
    http
      .expectOne((r) => r.method === 'GET' && r.url === PATH)
      .flush({ materials: [row({ mine: false })] });
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.rows button')?.click();
    await settle(fixture);
    const undo = http.expectOne((r) => r.method === 'POST' && r.url === PATH);
    expect(undo.request.body).toMatchObject({ reverses: 'r1' });
  });

  it('speaks Dutch and French', async () => {
    let { text } = await render({ language: 'nl', rows: [row({})] });
    expect(text()).toContain('2,5 zakken · Tile adhesive');
    expect(text()).toContain('Materiaal boeken');
    TestBed.resetTestingModule();
    ({ text } = await render({ language: 'fr', rows: [row({})] }));
    expect(text()).toContain('Comptabiliser du matériel');
  });
});
