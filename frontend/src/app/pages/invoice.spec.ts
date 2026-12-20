import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import type { BillableSources, InvoiceDetail, InvoiceOverview } from '../api/models';
import { settle } from '../testing/settle';
import { InvoicePage } from './invoice';
import { Invoices } from './invoices';

const ID = '11111111-1111-4111-8111-111111111111';

const detail = (over: Partial<InvoiceDetail['invoice']> = {}): InvoiceDetail => ({
  invoice: {
    id: ID,
    kind: 'invoice',
    projectId: 'p1',
    creditsInvoiceId: null,
    billToName: 'Example Client (synthetic)',
    billToAddress: '2 Client Road',
    billToVatNumber: null,
    customerReference: null,
    note: null,
    paymentTermDays: 30,
    state: 'draft',
    number: null,
    issuedOn: null,
    dueOn: null,
    issuedAt: null,
    netCents: null,
    taxCents: null,
    grossCents: null,
    sellerName: null,
    sellerAddress: null,
    sellerVatNumber: null,
    sellerBankAccount: null,
    archiveUntil: null,
    version: 2,
    createdAt: '2026-12-07T08:00:00Z',
    updatedAt: '2026-12-07T08:00:00Z',
    ...over,
  },
  lines: [
    {
      id: 'l1',
      invoiceId: ID,
      position: 1,
      kind: 'progress',
      description: 'Progress claim 1: 30%',
      quantityThousandths: 1000,
      unit: 'lump-sum',
      unitPriceCents: 3_600_000,
      netCents: 3_600_000,
      taxCodeId: 't1',
      taxLabel: '21%',
      taxRateBasisPoints: 2100,
      taxNote: null,
      sourceKind: 'progress',
      sourceId: 'p1',
      sourceKey: 'p1',
      sourceQuantity: 3_600_000,
      sourceRevision: null,
      creditsLineId: null,
      releasedByLineId: null,
      creditedBy: null,
    },
  ],
  project: {
    id: 'p1',
    label: 'Harbour Lane (synthetic)',
    contractValueCents: 12_000_000,
    previousProgressCents: 0,
  },
  credited: null,
  creditNotes: [],
  earlierDocuments: [],
});

const OVERVIEW: InvoiceOverview = {
  invoices: [],
  taxCodes: [
    { id: 't1', label: '21%', rateBasisPoints: 2100, invoiceNote: null, active: true, version: 1 },
  ],
  settings: {
    sellerName: 'Flie Demo Builders',
    sellerAddress: '1 Example Street',
    sellerVatNumber: 'BE0000000000',
    sellerBankAccount: null,
    version: 1,
  },
};

const SOURCES: BillableSources = {
  project: { id: 'p1', label: 'Harbour Lane (synthetic)', contractValueCents: 12_000_000 },
  weeks: [
    {
      workerId: 'w1',
      workerName: 'Robin (synthetic)',
      weekStart: '2026-06-08',
      approvedMinutes: 2280,
      billedMinutes: 600,
    },
  ],
  materials: [],
  workOrders: [],
  progressClaimedCents: 3_600_000,
};

async function render(current: InvoiceDetail) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: ID }) } },
      },
    ],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(InvoicePage);
  fixture.detectChanges();
  const answer = async (value: InvoiceDetail) => {
    http.expectOne(`/api/v1/invoices/${ID}`).flush(value);
    http.expectOne('/api/v1/invoices').flush(OVERVIEW);
    await settle(fixture);
    if (value.invoice.state === 'draft' && value.invoice.kind === 'invoice')
      http.expectOne('/api/v1/projects/p1/billable').flush(SOURCES);
    await settle(fixture);
  };
  await answer(current);
  return { fixture, http, answer, element: fixture.nativeElement as HTMLElement };
}

describe('invoice page', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('shows a draft with the totals worked out here, and adds approved hours at the version shown', async () => {
    const { fixture, http, answer, element } = await render(detail());
    expect(element.querySelector('h1')?.textContent).toContain('draft, no number yet');
    // 3,600,000 net, 21% tax 756,000, gross 4,356,000, worked out in the browser.
    expect(element.textContent).toContain('43,560.00');
    expect(element.textContent).toContain('Left to claim€84,000.00');
    const hours = element.querySelector<HTMLInputElement>('#line-hours');
    const price = element.querySelector<HTMLInputElement>('#line-price');
    if (hours === null || price === null) throw new Error('form missing');
    hours.value = '7:30';
    price.value = '45';
    element.querySelector<HTMLFormElement>('#invoice-add-heading ~ form')?.requestSubmit();
    await settle(fixture);
    const request = http.expectOne(`/api/v1/invoices/${ID}/lines`);
    expect(request.request.body).toMatchObject({
      version: 2,
      kind: 'labour',
      workerId: 'w1',
      week: '2026-06-08',
      minutes: 450,
      unitPriceCents: 4500,
      taxCodeId: 't1',
    });
    request.flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    await answer(detail({ version: 3 }));
  });

  it('issues after confirming and offers a credit note once issued', async () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { fixture, http, answer, element } = await render(detail());
    const issue = [...element.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Issue with the next number'),
    );
    issue?.click();
    await settle(fixture);
    expect(confirm).toHaveBeenCalled();
    const request = http.expectOne(`/api/v1/invoices/${ID}/issue`);
    expect(request.request.body).toEqual({ version: 2 });
    request.flush({});
    await settle(fixture);
    await answer(
      detail({
        state: 'issued',
        number: '2026-0001',
        issuedOn: '2026-12-07',
        dueOn: '2027-01-06',
        netCents: 3_600_000,
        taxCents: 756_000,
        grossCents: 4_356_000,
        sellerName: 'Flie Demo Builders',
        version: 3,
      }),
    );
    expect(element.querySelector('h1')?.textContent).toContain('Invoice 2026-0001');
    expect(element.textContent).toContain('Flie has not sent it to anyone');
    expect(
      [...element.querySelectorAll('button')].some((b) =>
        b.textContent.includes('Correct with a credit note'),
      ),
    ).toBe(true);
    expect(element.querySelector('[data-archive]')?.textContent).toContain(
      'Flie is not your invoice archive',
    );
    confirm.mockRestore();
  });

  it('refers to earlier progress claims and shows the archive date of an issued claim', async () => {
    const issued = detail({
      state: 'issued',
      number: '2026-0003',
      issuedOn: '2026-12-07',
      netCents: 3_600_000,
      taxCents: 756_000,
      grossCents: 4_356_000,
      archiveUntil: '2033-12-31',
      version: 3,
    });
    const { element } = await render({
      ...issued,
      earlierDocuments: [
        { id: 'a', kind: 'invoice', number: '2026-0001', issuedOn: '2026-10-01' },
        { id: 'b', kind: 'credit-note', number: 'C2026-0001', issuedOn: '2026-11-02' },
      ],
    });
    expect(element.querySelector('[data-earlier-documents]')?.textContent).toContain(
      'Earlier invoices for this contract: 2026-0001, C2026-0001.',
    );
    expect(element.querySelector('[data-archive]')?.textContent).toContain(
      'Kept in Flie as your invoice archive until',
    );
    expect(element.querySelector('[data-archive]')?.textContent).toContain('2033');
  });
});

describe('invoices page', () => {
  it('lists invoices and refuses a rate it cannot read', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invoices);
    fixture.detectChanges();
    http.expectOne('/api/v1/invoices').flush({
      ...OVERVIEW,
      invoices: [
        {
          ...detail({ state: 'issued', number: '2026-0001', grossCents: 4_356_000 }).invoice,
          projectLabel: 'Harbour Lane (synthetic)',
          creditsInvoiceNumber: null,
          lineCount: 1,
        },
      ],
    });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Invoice 2026-0001');
    expect(element.textContent).toContain('43,560.00');
    const label = element.querySelector<HTMLInputElement>('#tax-label');
    const rate = element.querySelector<HTMLInputElement>('#tax-rate');
    if (label === null || rate === null) throw new Error('form missing');
    label.value = '6%';
    rate.value = 'six';
    element.querySelector<HTMLFormElement>('#invoices-tax-heading ~ form')?.requestSubmit();
    await settle(fixture);
    http.expectNone('/api/v1/invoice-tax-codes');
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('from 0 to 100');
    http.verify();
  });
});
