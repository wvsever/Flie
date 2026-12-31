import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { PurchaseOrder } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { PHOTO_UPLOADER, PhotoQueue } from '../offline/photo-queue';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { must } from '../testing/must';
import { purchaseDelivery, purchaseOrder } from '../testing/purchases';
import { settle } from '../testing/settle';
import Deliveries from './deliveries';
import { DeliveryCard } from './delivery-card';

describe('Deliveries (BC13)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<Deliveries>;
  let root: HTMLElement;

  /** What the phone sent as photos, and whether it has a signal. */
  const uploads: string[] = [];
  let signal = true;

  async function setUp() {
    uploads.length = 0;
    signal = true;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
        {
          provide: PHOTO_UPLOADER,
          useValue: (url: string) => {
            uploads.push(url);
            return Promise.resolve({ status: signal ? 201 : 0, body: null });
          },
        },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'u1', displayName: 'Robin', role: 'employee' });
    http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
  }

  async function render(orders: PurchaseOrder[], chosen?: string) {
    await setUp();
    fixture = TestBed.createComponent(Deliveries);
    fixture.componentRef.setInput('order', chosen);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/purchase-orders/expected').flush({ orders });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string) {
    const field = must(root.querySelector<HTMLInputElement>(selector));
    field.value = value;
    field.dispatchEvent(new Event('input'));
  }

  async function save() {
    fixture.detectChanges();
    must(root.querySelector<HTMLFormElement>('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
  }

  function button(text: string): HTMLButtonElement {
    return must(
      [...root.querySelectorAll('button')].find((each) => each.textContent.trim() === text),
    );
  }

  afterEach(() => {
    http.verify();
  });

  it('sends what arrived, and keeps it on the phone until the server has it', async () => {
    await render([purchaseOrder()]);
    expect(root.textContent).toContain('10 pieces ordered, 0 pieces arrived');
    button('Record delivery').click();
    fixture.detectChanges();
    type('#delivery-line-0', '8');
    type('#delivery-number', ' BN-1 ');
    await save();
    expect(root.textContent).toContain('Building Supplies (demo) ·');
    const sent = http.expectOne('/api/v1/purchase-orders/o1/deliveries');
    expect(sent.request.body).toMatchObject({
      noteNumber: 'BN-1',
      note: null,
      lines: [{ orderLine: 1, quantityThousandths: 8_000 }],
    });
    expect(TestBed.inject(Outbox).actions()).toHaveLength(1);
    sent.flush({ replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    expect(TestBed.inject(Outbox).actions()).toHaveLength(0);
    // Answered: the page reads what is expected again.
    http.expectOne('/api/v1/purchase-orders/expected').flush({ orders: [] });
    await settle(fixture);
    expect(root.textContent).toContain('No orders are expected.');
  });

  it('sends damage after the delivery, and takes it along when a refused one is sent again', async () => {
    await render([purchaseOrder()], 'o1');
    type('#delivery-line-0', '8');
    must(root.querySelector<HTMLInputElement>('#delivery-damaged')).click();
    fixture.detectChanges();
    type('#delivery-damage-what', 'Broken pane');
    await save();
    const outbox = TestBed.inject(Outbox);
    const [first, second] = outbox.actions();
    expect(second?.path).toBe(`/purchase-deliveries/${String(first?.body['id'])}/damage`);
    expect(second?.body).toMatchObject({ note: 'Broken pane' });
    const refuse = { status: 409, statusText: 'Conflict' };
    http
      .expectOne('/api/v1/purchase-orders/o1/deliveries')
      .flush({ status: 409, reason: 'too-many-deliveries' }, refuse);
    await settle(fixture);
    http
      .expectOne(`/api/v1${String(second?.path)}`)
      .flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    for (const each of http.match('/api/v1/purchase-orders/expected')) each.flush({ orders: [] });
    await settle(fixture);
    const again = [...root.querySelectorAll('button')].find(
      (each) => each.textContent.trim() === 'Try again',
    );
    must(again).click();
    await settle(fixture);
    const actions = outbox.actions();
    expect(actions).toHaveLength(2);
    expect(actions[1]?.path).toBe(`/purchase-deliveries/${String(actions[0]?.body['id'])}/damage`);
    expect(actions[0]?.body['id']).not.toBe(first?.body['id']);
    http
      .expectOne('/api/v1/purchase-orders/o1/deliveries')
      .flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http
      .expectOne(`/api/v1${String(actions[1]?.path)}`)
      .flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    for (const each of http.match('/api/v1/purchase-orders/expected')) each.flush({ orders: [] });
    expect(outbox.actions()).toHaveLength(0);
  });

  it('asks for every line and refuses a delivery of nothing', async () => {
    await render([purchaseOrder()], 'o1');
    await save();
    expect(root.textContent).toContain('type 0 if nothing came');
    type('#delivery-line-0', '0');
    await save();
    expect(root.textContent).toContain('There is nothing to record.');
    expect(TestBed.inject(Outbox).actions()).toHaveLength(0);
  });

  it('fills in only what is still missing', async () => {
    await render([purchaseOrder({ deliveries: [purchaseDelivery()] })], 'o1');
    button('Everything arrived').click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#delivery-line-0')?.value).toBe('2');
  });

  it('explains a refused delivery and lets the person discard it', async () => {
    await render([purchaseOrder()], 'o1');
    type('#delivery-line-0', '8');
    await save();
    http
      .expectOne('/api/v1/purchase-orders/o1/deliveries')
      .flush(
        { status: 409, reason: 'delivery-already-recorded' },
        { status: 409, statusText: 'Conflict' },
      );
    await settle(fixture);
    http.expectOne('/api/v1/purchase-orders/expected').flush({ orders: [purchaseOrder()] });
    await settle(fixture);
    const waiting = must(root.querySelector('[aria-labelledby="purchase-waiting-heading"]'));
    expect(waiting.querySelector('.badge')).not.toBeNull();
    must(waiting.querySelectorAll('button')[1]).click();
    await settle(fixture);
    expect(TestBed.inject(Outbox).actions()).toHaveLength(0);
  });

  it('withdraws one’s own delivery with a reason, not somebody else’s', async () => {
    await render([
      purchaseOrder({
        deliveries: [purchaseDelivery({ mine: true }), purchaseDelivery({ id: 'd2' })],
      }),
    ]);
    const withdraw = [...root.querySelectorAll('button')].filter(
      (each) => each.textContent.trim() === 'Withdraw',
    );
    expect(withdraw).toHaveLength(1);
    must(withdraw[0]).click();
    fixture.detectChanges();
    type('#withdraw-reason', 'Counted wrong');
    await save();
    const sent = http.expectOne('/api/v1/purchase-deliveries/d1/withdrawal');
    expect(sent.request.body).toEqual({ reason: 'Counted wrong' });
    sent.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/purchase-orders/expected').flush({ orders: [] });
    await settle(fixture);
  });

  it('sends a further photo of the damage when the signal is back', async () => {
    const damaged = purchaseDelivery({ mine: true, damaged: true, damagePhotos: ['f1'] });
    await render([purchaseOrder({ deliveries: [damaged] })]);
    const owner = '/purchase-deliveries/d1/damage';
    expect(root.querySelector('img')?.getAttribute('src')).toBe(`/api/v1${owner}/photos/f1`);
    signal = false;
    const queue = TestBed.inject(PhotoQueue);
    const blob = new Blob([new Uint8Array(10)], { type: 'image/webp' });
    await queue.add('', blob, undefined, undefined, undefined, owner);
    window.dispatchEvent(new Event('online'));
    // Right after the signal is back a send is tried again each second (SignalBack).
    signal = true;
    await vi.waitFor(() => {
      expect(queue.mine()).toEqual([]);
    }, 4000);
    expect(uploads.at(-1)).toContain(`/api/v1${owner}/photos/`);
    await settle(fixture);
    const again = purchaseDelivery({ ...damaged, damagePhotos: ['f1', 'f2'] });
    http
      .expectOne('/api/v1/purchase-orders/expected')
      .flush({ orders: [purchaseOrder({ deliveries: [again] })] });
    await settle(fixture);
    expect(root.querySelectorAll('img')).toHaveLength(2);
  });

  it('shows Today’s card when the company chose it, or while a delivery waits', async () => {
    await setUp();
    const card = TestBed.createComponent(DeliveryCard);
    const element = card.nativeElement as HTMLElement;
    card.componentRef.setInput('shown', false);
    card.detectChanges();
    expect(element.querySelector('section')).toBeNull();
    card.componentRef.setInput('shown', true);
    card.detectChanges();
    expect(element.querySelector('a[href="/deliveries"]')).not.toBeNull();
    card.componentRef.setInput('shown', false);
    await TestBed.inject(Outbox).add('/purchase-orders/o1/deliveries', { id: 'd1' }, {});
    card.detectChanges();
    expect(element.textContent).toContain('not sent yet: 1');
  });
});
