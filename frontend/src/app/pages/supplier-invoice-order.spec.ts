import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { InvoiceMatch } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { orderInvoice, purchaseDelivery, purchaseOrder } from '../testing/purchases';
import { settle } from '../testing/settle';
import { syntheticUbl } from '../testing/synthetic-ubl';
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
  orders: [],
  amount: null,
  needsReason: false,
};
const PART = {
  order: ORDER,
  lines: [{ orderLine: 1, quantityThousandths: 10_000 }],
  excess: [{ orderLine: 1, invoicedThousandths: 10_000, receivedThousandths: 8_000 }],
  others: [],
};
const MATCHED: InvoiceMatch = {
  ...VIEW,
  match: orderInvoice(),
  orders: [PART],
  amount: { expectedCents: 12_500, differs: false },
  needsReason: true,
};
const AS_ORDERED: InvoiceMatch = {
  ...MATCHED,
  orders: [{ ...PART, excess: [] }],
  needsReason: false,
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
      version: 0,
      orders: [{ orderId: 'o1', lines: [{ orderLine: 1, quantityThousandths: 10_000 }] }],
    });
    sent.flush(MATCHED);
    await settle(fixture);
    expect(root.textContent).toContain('10 pieces invoiced in all, 8 pieces arrived');
    expect(root.querySelector('.badge')?.textContent).toBe('Not approved');
  });

  it('reads the quantities from the invoice’s own file, proposes equal lines and leaves the rest to a person', async () => {
    await render(AS_ORDERED);
    const LINE = '<cac:InvoiceLine><cbc:ID>1</cbc:ID><cac:Item><cbc:Name>Synthetic roof work<';
    const line = (name: string, quantity: string, code: string): string =>
      `<cac:InvoiceLine><cbc:InvoicedQuantity unitCode="${code}">${quantity}</cbc:InvoicedQuantity><cac:Item><cbc:Name>${name}</cbc:Name></cac:Item></cac:InvoiceLine>`;
    const choose = async (number: string): Promise<void> => {
      const text = syntheticUbl({
        number,
        replace: [
          [
            LINE,
            `${line('PLASTERBOARD ', '7', 'C62')}${line('Boards, second pallet', '2.5', 'ZZ')}${line('Boards by weight', '9', 'KGM')}${LINE}`,
          ],
        ],
      });
      const field = must(root.querySelector<HTMLInputElement>('#invoice-file'));
      const file = new File([text], 'invoice.xml', { type: 'application/xml' });
      Object.defineProperty(field, 'files', { value: [file], configurable: true });
      field.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    await choose('F-2');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('This file is F-2 from');
    expect(root.querySelector('#invoice-file-0')).toBeNull();

    await choose('F-1');
    expect(root.textContent).toContain('1 of 4 lines have the same name and unit');
    const selects = [...root.querySelectorAll<HTMLSelectElement>('select[id^="invoice-file-"]')];
    // Kilograms cannot count for pieces, and the last line has no quantity.
    expect(selects.map((select) => [select.value, select.options.length])).toEqual([
      ['invoice-line-0', 2],
      ['', 2],
      ['', 1],
    ]);
    const fill = (): HTMLButtonElement =>
      must(
        [...root.querySelectorAll('button')].find(
          (button) => button.textContent.trim() === 'Fill in these quantities',
        ),
      );
    fill().click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#invoice-line-0')?.value).toBe('7');
    const second = must(selects[1]);
    second.value = 'invoice-line-0';
    second.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    fill().click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#invoice-line-0')?.value).toBe('9,5');
    // Nothing is saved until the office saves it.
    http.expectNone(`${PATH}/order`);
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
    await render(AS_ORDERED);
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

  it('takes the other orders of a monthly invoice, each once', async () => {
    await render(AS_ORDERED);
    must(root.querySelector<HTMLButtonElement>('#invoice-order-add')).click();
    await settle(fixture);
    const second = must(root.querySelector<HTMLSelectElement>('#invoice-order-2'));
    expect([...second.options].map((option) => option.value)).toEqual(['', 'o2']);
    expect(root.querySelector('#invoice-order-add')).toBeNull();
    second.value = 'o2';
    second.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    type('#invoice-order-2-line-0', '2,5');
    await submit(0);
    const sent = http.expectOne({ method: 'PUT', url: `${PATH}/order` });
    expect(sent.request.body).toEqual({
      version: 1,
      orders: [
        { orderId: 'o1', lines: [{ orderLine: 1, quantityThousandths: 10_000 }] },
        { orderId: 'o2', lines: [{ orderLine: 1, quantityThousandths: 2_500 }] },
      ],
    });
    const other = purchaseOrder({ id: 'o2', supplierName: 'Another (demo)' });
    sent.flush({
      ...AS_ORDERED,
      orders: [
        { ...PART, excess: [] },
        { ...PART, order: other },
      ],
      needsReason: true,
    });
    await settle(fixture);
    const compared = must(root.querySelector('[aria-labelledby="invoice-compare-heading"]'));
    expect([...compared.querySelectorAll('h3')].map((each) => each.textContent)).toEqual([
      expect.stringContaining('PO-7'),
      expect.stringContaining('Another (demo)'),
    ]);
    expect([...compared.querySelectorAll('li')].map((each) => each.textContent.trim())).toEqual([
      'No more was invoiced than arrived.',
      expect.stringContaining('10 pieces invoiced in all, 8 pieces arrived'),
    ]);
    expect(compared.textContent).toContain('The amount matches the prices ordered.');
    [...root.querySelectorAll('button')]
      .find((button) => button.textContent.includes('Leave out order 1'))
      ?.click();
    fixture.detectChanges();
    expect(must(root.querySelector<HTMLSelectElement>('#invoice-order')).value).toBe('o2');
    expect(root.querySelector('#invoice-order-2')).toBeNull();
  });

  it('says when a price is missing instead of calling the amount right', async () => {
    await render({
      ...AS_ORDERED,
      amount: { expectedCents: null, differs: false },
    });
    expect(root.textContent).toContain('the amount was not compared');
    expect(root.textContent).not.toContain('The quantities and the amount match.');
  });
});
