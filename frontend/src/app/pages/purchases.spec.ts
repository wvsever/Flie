import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { PurchaseList } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { must } from '../testing/must';
import {
  orderInvoice,
  purchaseDelivery,
  purchaseOrder,
  purchaseRequest,
} from '../testing/purchases';
import { settle } from '../testing/settle';
import Purchases from './purchases';

const SITE = { id: 's1', label: 'Harbour Lane 12 (demo)', state: 'active' };

describe('Purchases (BC13)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<Purchases>;
  let root: HTMLElement;

  const isList = (url: string) => url.startsWith('/api/v1/purchases?');

  async function answerList(list: Partial<PurchaseList>) {
    http
      .expectOne((request) => isList(request.urlWithParams))
      .flush({ from: '', to: '', complete: true, requests: [], orders: [], invoices: [], ...list });
    await settle(fixture);
  }

  async function render(role: 'admin' | 'supervisor', list: Partial<PurchaseList>) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'u1', displayName: 'Alex', role });
    http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
    fixture = TestBed.createComponent(Purchases);
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites').flush({ worksites: [SITE] });
    await answerList(list);
    http.match('/api/v1/worksites/s1/work-orders').forEach((request) => {
      request.flush({ workOrders: [] });
    });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const labels = (): string[] =>
    [...root.querySelectorAll('button')].map((each) => each.textContent.trim());

  function press(text: string) {
    must(
      [...root.querySelectorAll('button')].find((each) => each.textContent.trim() === text),
    ).click();
    fixture.detectChanges();
  }

  /** The parties the office keeps an open bankruptcy file for (BC77). */
  async function bankrupt(...parties: { companyNumber: string | null; partyName: string }[]) {
    http
      .expectOne('/api/v1/bankruptcy-files/parties')
      .flush({ parties: parties.map((each) => ({ ...each, judgmentOn: '2026-12-01' })) });
    await settle(fixture);
  }

  function type(selector: string, value: string) {
    const field = must(root.querySelector<HTMLInputElement>(selector));
    field.value = value;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  async function submit(form: Element | null | undefined) {
    must(form).dispatchEvent(new Event('submit'));
    await settle(fixture);
  }

  afterEach(() => {
    http.verify();
  });

  it('shows the shortfall per project, and the price only when the server sent one', async () => {
    const order = purchaseOrder({ deliveries: [purchaseDelivery()] });
    const line = must(order.lines[0]);
    await render('admin', {
      orders: [{ ...order, lines: [{ ...line, unitPriceCents: 1_250 }] }],
    });
    const card = must(root.querySelector('[aria-labelledby="purchase-differences-heading"]'));
    expect(card.textContent).toContain('Harbour Lane renovation (demo)');
    expect(card.textContent).toContain('2 pieces');
    expect(root.textContent).toContain('12.50');
    expect(root.textContent).toContain('125.00');
  });

  it('lists the invoices a person still has to approve, with a link to compare them', async () => {
    const invoice = orderInvoice();
    await render('admin', {
      orders: [purchaseOrder()],
      // The first covers another order too, so it comes once per order.
      invoices: [
        invoice,
        { ...invoice, orderId: 'o2' },
        { ...invoice, invoiceId: 'i2', number: 'F-2', state: 'approved' },
      ],
    });
    const card = must(root.querySelector('[aria-labelledby="purchase-invoices-heading"]'));
    expect(card.querySelectorAll('a')).toHaveLength(1);
    expect(card.querySelector('a')?.getAttribute('href')).toBe(
      '/withholding-checks/supplier-invoices/i1/order',
    );
    expect(card.textContent).toContain('F-1');
    expect(root.textContent).toContain('Approved');
  });

  it('finds an order by its supplier, item or invoice number', async () => {
    const first = purchaseOrder();
    const second = purchaseOrder({
      id: 'o2',
      supplierName: 'Timber Example (synthetic)',
      lines: [{ ...must(first.lines[0]), item: 'Oak beam' }],
    });
    await render('admin', { orders: [first, second], invoices: [orderInvoice()] });
    const suppliers = (): string[] =>
      [...root.querySelectorAll('[aria-labelledby="purchase-orders-heading"] .row-title')].map(
        (each) => each.textContent.trim(),
      );
    expect(suppliers()).toHaveLength(2);
    type('#purchases-search', 'oak');
    expect(suppliers()).toEqual(['Timber Example (synthetic)']);
    type('#purchases-search', 'timber');
    expect(suppliers()).toEqual(['Timber Example (synthetic)']);
    type('#purchases-search', 'F-1');
    expect(suppliers()).toEqual([first.supplierName]);
  });

  it('lets a supervisor ask, but not order, decline or close', async () => {
    await render('supervisor', {
      requests: [purchaseRequest({ mine: true })],
      orders: [purchaseOrder()],
    });
    expect(labels()).toContain('Withdraw');
    for (const label of ['Order', 'Decline', 'New order', 'Close order', 'Cancel order'])
      expect(labels()).not.toContain(label);
    expect(root.textContent).not.toContain('€');
    type('#request-item-1', 'Plasterboard');
    type('#request-quantity-1', '10');
    await submit(root.querySelector('[aria-labelledby="purchase-ask-heading"] form'));
    const sent = http.expectOne('/api/v1/purchase-requests');
    expect(sent.request.body).toMatchObject({
      worksiteId: 's1',
      lines: [{ item: 'Plasterboard', quantityThousandths: 10_000, unit: 'piece' }],
    });
    sent.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    await answerList({});
  });

  it('orders what a request still needs, against the version it showed', async () => {
    const part = purchaseOrder();
    await render('admin', {
      requests: [purchaseRequest({ version: 3 })],
      orders: [{ ...part, lines: [{ ...must(part.lines[0]), quantityThousandths: 4_000 }] }],
    });
    press('Order');
    await bankrupt({ companyNumber: null, partyName: 'Building Supplies (demo)' });
    const quantity = must(root.querySelector<HTMLInputElement>('[id^="order-quantity-"]'));
    expect(quantity.value).toBe('6');
    expect(root.querySelector('[data-bankruptcy-warning]')).toBeNull();
    type('#order-supplier', 'Building Supplies (demo)');
    // It warns and blocks nothing (BC77, ADR 0136).
    expect(root.querySelector('[data-bankruptcy-warning]')?.textContent).toContain(
      'agree with the trustee instead',
    );
    type('[id^="order-price-"]', '12,50');
    await submit(quantity.closest('form'));
    const sent = http.expectOne('/api/v1/purchase-orders');
    expect(sent.request.body).toMatchObject({
      requestId: 'q1',
      requestVersion: 3,
      completesRequest: true,
      supplierName: 'Building Supplies (demo)',
      lines: [{ requestLine: 1, quantityThousandths: 6_000, unitPriceCents: 1_250 }],
    });
    sent.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    await answerList({});
    expect(root.textContent).toContain('Place it with the supplier yourself.');
  });

  it('declines with a reason, and says when it changed in the meantime', async () => {
    await render('admin', { requests: [purchaseRequest()] });
    press('Decline');
    type('#purchase-reason', 'Still in the depot');
    await submit(root.querySelector('#purchase-reason')?.closest('form'));
    const sent = http.expectOne('/api/v1/purchase-requests/q1/decision');
    expect(sent.request.body).toEqual({
      action: 'decline',
      version: 1,
      reason: 'Still in the depot',
    });
    sent.flush(
      { status: 409, reason: 'version-mismatch' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    expect(root.textContent).toContain('This changed in the meantime.');
  });

  it('closes an order with something delivered, and offers to cancel only one without', async () => {
    await render('admin', { orders: [purchaseOrder({ deliveries: [purchaseDelivery()] })] });
    expect(labels()).not.toContain('Cancel order');
    press('Close order');
    await submit(root.querySelector('#purchase-reason')?.closest('form'));
    const sent = http.expectOne('/api/v1/purchase-orders/o1/state');
    expect(sent.request.body).toEqual({ action: 'close', version: 1, reason: null });
    sent.flush({});
    await settle(fixture);
    await answerList({ orders: [purchaseOrder({ state: 'closed' })] });
    expect(labels()).toContain('Open again');
  });

  it('starts an e-mail to the supplier from the order, without prices, for administrators', async () => {
    const order = purchaseOrder({ reference: 'PO-7', expectedOn: '2026-12-09' });
    const line = must(order.lines[0]);
    await render('admin', {
      orders: [{ ...order, lines: [{ ...line, unitPriceCents: 1_250 }] }],
    });
    press('E-mail to the supplier');
    await settle(fixture);
    http
      .expectOne('/api/v1/letter-mails?kind=purchase-order&subjectId=o1')
      .flush({ enabled: true, from: 'office@example.invalid', suggested: null, mails: [] });
    await settle(fixture);
    press('Send by e-mail');
    expect(root.querySelector<HTMLInputElement>('#purchase-order-subject')?.value).toBe(
      'Order PO-7',
    );
    const text = root.querySelector<HTMLTextAreaElement>('#purchase-order-text')?.value ?? '';
    expect(text).toContain('Deliver to: Harbour Lane 12 (demo)');
    expect(text).toContain('- 10 pieces · Plasterboard');
    expect(text).toContain('confirm the order and the day of delivery');
    expect(text).not.toContain('€');
    press('E-mail to the supplier');
    expect(root.querySelector('flie-letter-mail')).toBeNull();
  });

  it('offers a supervisor no e-mail to the supplier', async () => {
    await render('supervisor', { orders: [purchaseOrder()] });
    expect(labels()).not.toContain('E-mail to the supplier');
  });

  it('starts an order from an earlier one, without its request, reference, days or work order', async () => {
    const order = purchaseOrder({
      state: 'closed',
      supplierNumber: '0123456749',
      reference: 'PO-7',
      expectedOn: '2026-12-09',
      workOrderId: 'w1',
    });
    const line = must(order.lines[0]);
    await render('admin', {
      orders: [
        { ...order, lines: [{ ...line, quantityThousandths: 1_500, unitPriceCents: 1_250 }] },
      ],
    });
    press('Order again');
    await settle(fixture);
    await bankrupt();
    http.expectOne('/api/v1/worksites/s1/work-orders').flush({ workOrders: [] });
    await settle(fixture);
    expect(labels()).not.toContain('Order again');
    expect(root.textContent).toContain('This starts from an earlier order.');
    expect(root.querySelector<HTMLInputElement>('[id^="order-quantity-"]')?.value).toBe('1,5');
    expect(root.querySelector<HTMLInputElement>('[id^="order-price-"]')?.value).toBe('12,50');
    await submit(root.querySelector('#order-supplier')?.closest('form'));
    const sent = http.expectOne('/api/v1/purchase-orders');
    expect(sent.request.body).toMatchObject({
      worksiteId: 's1',
      workOrderId: null,
      supplierName: 'Building Supplies (demo)',
      supplierNumber: '0123456749',
      reference: null,
      expectedOn: null,
      lines: [
        {
          item: 'Plasterboard',
          quantityThousandths: 1_500,
          unit: 'piece',
          unitPriceCents: 1_250,
          requestLine: null,
        },
      ],
    });
    expect(sent.request.body).not.toHaveProperty('requestId');
    sent.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    await answerList({});
  });

  it('puts the lines of a finished request below what a supervisor typed already', async () => {
    await render('supervisor', { requests: [purchaseRequest({ state: 'done' })] });
    expect(labels()).not.toContain('Order again');
    type('#request-item-1', 'Screws');
    type('#request-quantity-1', '2');
    press('Ask again');
    await settle(fixture);
    const values = (field: string) =>
      [...root.querySelectorAll<HTMLInputElement>(`[id^="request-${field}-"]`)].map(
        (each) => each.value,
      );
    expect(values('item')).toEqual(['Screws', 'Plasterboard']);
    expect(values('quantity')).toEqual(['2', '10']);
    http.expectNone('/api/v1/purchase-requests');
  });

  it('adds nothing when the lines do not fit in one request', async () => {
    const line = must(purchaseRequest().lines[0]);
    await render('supervisor', {
      requests: [purchaseRequest({ state: 'done', lines: Array.from({ length: 30 }, () => line) })],
    });
    type('#request-item-1', 'Screws');
    press('Ask again');
    await settle(fixture);
    expect(root.querySelectorAll('[id^="request-item-"]')).toHaveLength(1);
    expect(root.textContent).toContain('more lines than one request can hold');
  });

  it('offers the work orders of the first site without choosing it again', async () => {
    await render('supervisor', {});
    expect(root.querySelector('#request-work-order')).toBeNull();
    fixture.destroy();
    fixture = TestBed.createComponent(Purchases);
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites').flush({ worksites: [SITE] });
    await answerList({});
    http
      .expectOne('/api/v1/worksites/s1/work-orders')
      .flush({ workOrders: [{ id: 'w1', title: 'Second floor', state: 'open' }] });
    await settle(fixture);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Second floor');
  });
});
