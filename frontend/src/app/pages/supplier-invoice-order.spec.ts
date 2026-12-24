import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { InvoiceMatch } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { orderInvoice, purchaseDelivery, purchaseOrder } from '../testing/purchases';
import { settle } from '../testing/settle';
import SupplierInvoiceOrder from './supplier-invoice-order';

const PATH = '/api/v1/supplier-invoices/i1';
const ORDER = purchaseOrder({
  supplierNumber: '0876543270',
  reference: 'PO-7',
  deliveries: [purchaseDelivery()],
});
const VIEW: InvoiceMatch = {
  invoice: {
    id: 'i1',
    kind: 'invoice',
    companyNumber: '0876543270',
    supplierName: 'Building Supplies (demo)',
    number: 'F-1',
    issuedOn: '2026-12-03',
    netCents: 12_500,
  },
  match: null,
  order: null,
  others: [],
  comparison: null,
};
const MATCHED: InvoiceMatch = {
  ...VIEW,
  match: orderInvoice(),
  order: ORDER,
  comparison: {
    lines: [{ orderLine: 1, invoicedThousandths: 10_000, receivedThousandths: 8_000 }],
    expectedCents: 12_500,
    amountDiffers: false,
  },
};

describe('SupplierInvoiceOrder (BC13)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<SupplierInvoiceOrder>;
  let root: HTMLElement;

  async function answer(view: InvoiceMatch) {
    http.expectOne(`${PATH}/order`).flush(view);
    http
      .expectOne((request) => request.urlWithParams.startsWith('/api/v1/purchases?'))
      .flush({
        from: '',
        to: '',
        complete: true,
        requests: [],
        orders: [ORDER, purchaseOrder({ id: 'o2', supplierName: 'Another (demo)' })],
        invoices: [],
      });
    await settle(fixture);
  }

  async function render(view: InvoiceMatch) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
    fixture = TestBed.createComponent(SupplierInvoiceOrder);
    fixture.componentRef.setInput('id', 'i1');
    fixture.detectChanges();
    await answer(view);
    root = fixture.nativeElement as HTMLElement;
  }

  async function submit(index: number) {
    must(root.querySelectorAll('form')[index]).dispatchEvent(new Event('submit'));
    await settle(fixture);
  }

  function type(selector: string, value: string) {
    const field = must(root.querySelector<HTMLInputElement>(selector));
    field.value = value;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  afterEach(() => {
    http.verify();
  });

  it('offers the supplier’s own orders first and sends the quantities on the document', async () => {
    await render(VIEW);
    expect(
      [...root.querySelectorAll('optgroup')].map((group) => [group.label, group.children.length]),
    ).toEqual([
      ['Orders from this supplier', 1],
      ['Other orders', 1],
    ]);
    const select = must(root.querySelector<HTMLSelectElement>('#invoice-order'));
    select.value = 'o1';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(root.textContent).toContain('10 pieces ordered, 8 pieces arrived');
    await submit(0);
    expect(root.textContent).toContain('Type the quantity of at least one line.');
    type('#invoice-line-0', '10');
    await submit(0);
    const sent = http.expectOne({ method: 'PUT', url: `${PATH}/order` });
    expect(sent.request.body).toEqual({
      orderId: 'o1',
      version: 0,
      lines: [{ orderLine: 1, quantityThousandths: 10_000 }],
    });
    sent.flush(MATCHED);
    await settle(fixture);
    expect(root.textContent).toContain('10 pieces invoiced in all, 8 pieces arrived');
    expect(root.querySelector('.badge')?.textContent).toBe('Not approved');
  });

  it('approves a difference only with a reason, and can take it back', async () => {
    await render(MATCHED);
    expect(root.querySelector<HTMLInputElement>('#invoice-reason')?.required).toBe(true);
    type('#invoice-reason', 'The rest comes Friday');
    await submit(1);
    const sent = http.expectOne(`${PATH}/approval`);
    expect(sent.request.body).toEqual({
      action: 'approve',
      version: 1,
      reason: 'The rest comes Friday',
    });
    sent.flush({
      ...MATCHED,
      match: orderInvoice({
        state: 'approved',
        version: 2,
        reason: 'The rest comes Friday',
        approvedByName: 'Alex Admin (demo)',
        approvedAt: '2026-12-04T09:00:00.000Z',
      }),
    });
    await settle(fixture);
    expect(root.textContent).toContain('Approved by Alex Admin (demo)');
    expect(root.textContent).toContain('Reason: The rest comes Friday');
    expect(root.textContent).toContain('Take the approval back');
  });

  it('reads the comparison again when it changed since the page was opened', async () => {
    await render({
      ...MATCHED,
      comparison: { lines: [], expectedCents: 12_500, amountDiffers: false },
    });
    expect(root.textContent).toContain('The quantities and the amount match.');
    expect(root.querySelector('#invoice-reason')).toBeNull();
    await submit(1);
    http
      .expectOne(`${PATH}/approval`)
      .flush(
        { status: 422, field: 'reason', reason: 'differs' },
        { status: 422, statusText: 'Unprocessable' },
      );
    await settle(fixture);
    await answer(MATCHED);
    expect(root.querySelector('#invoice-reason')).not.toBeNull();
    expect(root.textContent).toContain('Something differs.');
  });

  it('says when a price is missing instead of calling the amount right', async () => {
    await render({
      ...MATCHED,
      comparison: { lines: [], expectedCents: null, amountDiffers: false },
    });
    expect(root.textContent).toContain('the amount was not compared');
    expect(root.textContent).not.toContain('The quantities and the amount match.');
  });
});
