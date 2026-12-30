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
      vat: null,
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
  vatBefore: null,
});

const OVERVIEW: InvoiceOverview = {
  invoices: [],
  taxCodes: [
    { id: 't1', label: '21%', rateBasisPoints: 2100, invoiceNote: null, active: true, version: 1 },
    { id: 't2', label: '6%', rateBasisPoints: 600, invoiceNote: null, active: true, version: 1 },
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
  quotationLines: [
    {
      id: 'q1',
      quotationId: 'q',
      quotationTitle: 'Terrace (synthetic)',
      quotationRevision: 2,
      key: 'q0',
      description: 'Lay slabs',
      quantityThousandths: 40_000,
      unit: 'square-metre',
      unitPriceCents: 6500,
      taxCodeId: 't2',
      billedThousandths: 25_000,
      billedInOtherUnit: false,
    },
    {
      id: 'q2',
      quotationId: 'q',
      quotationTitle: 'Terrace (synthetic)',
      quotationRevision: 2,
      key: 'q2',
      description: 'Clear the site',
      quantityThousandths: 1000,
      unit: 'lump-sum',
      unitPriceCents: 50_000,
      taxCodeId: 't1',
      billedThousandths: 1000,
      billedInOtherUnit: true,
    },
  ],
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

  it('clears the form once a line is added, and keeps what is typed while the page reloads', async () => {
    const { fixture, http, element } = await render(detail());
    const field = (selector: string): HTMLInputElement => {
      const input = element.querySelector<HTMLInputElement>(selector);
      if (input === null) throw new Error(`${selector} missing`);
      return input;
    };
    field('#line-hours').value = '7:30';
    field('#line-price').value = '45';
    element.querySelector<HTMLFormElement>('#invoice-add-heading ~ form')?.requestSubmit();
    await settle(fixture);
    http
      .expectOne(`/api/v1/invoices/${ID}/lines`)
      .flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    expect(field('#line-price').value).toBe('');
    http.expectOne(`/api/v1/invoices/${ID}`).flush(detail({ version: 3 }));
    http.expectOne('/api/v1/invoices').flush(OVERVIEW);
    await settle(fixture);
    // The new line shows; the person types the next one before the last answer is in.
    field('#line-hours').value = '5';
    field('#line-price').value = '50';
    http.expectOne('/api/v1/projects/p1/billable').flush(SOURCES);
    await settle(fixture);
    expect(field('#line-hours').value).toBe('5');
    expect(field('#line-price').value).toBe('50');
  });

  it('adds several weeks and orders at once, and keeps what the server refused', async () => {
    const { fixture, http, element } = await render(detail());
    // One week alone needs no list of several.
    expect(element.querySelector('flie-invoice-several')).toBeNull();
    const [week] = SOURCES.weeks;
    if (week === undefined) throw new Error('week missing');
    const sources: BillableSources = {
      ...SOURCES,
      weeks: [week, { ...week, workerId: 'w2', workerName: 'Sam (synthetic)', billedMinutes: 0 }],
      workOrders: [
        {
          id: 'o1',
          title: 'Replace the gutter',
          plannedOn: '2026-06-10',
          state: 'accepted',
          signedVersion: 1,
          billedOn: null,
        },
      ],
    };
    const reload = async (version: number, billable: BillableSources): Promise<void> => {
      http.expectOne(`/api/v1/invoices/${ID}`).flush(detail({ version }));
      http.expectOne('/api/v1/invoices').flush(OVERVIEW);
      await settle(fixture);
      http.expectOne('/api/v1/projects/p1/billable').flush(billable);
      await settle(fixture);
    };
    const field = (id: string): HTMLInputElement => {
      const input = element.querySelector<HTMLInputElement>(`[id="several-${id}"]`);
      if (input === null) throw new Error(`${id} missing`);
      return input;
    };
    const type = (id: string, value: string): void => {
      field(id).value = value;
      field(id).dispatchEvent(new Event('input'));
    };
    const add = async (): Promise<void> => {
      element.querySelector<HTMLFormElement>('flie-invoice-several form')?.requestSubmit();
      await settle(fixture);
    };
    // Any change reads the billable work again.
    element.querySelector<HTMLInputElement>('#line-price')?.setAttribute('value', '45');
    element.querySelector<HTMLFormElement>('#invoice-add-heading ~ form')?.requestSubmit();
    await settle(fixture);
    http
      .expectOne(`/api/v1/invoices/${ID}/lines`)
      .flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    await reload(3, sources);

    await add();
    expect(element.querySelector('flie-invoice-several [role=alert]')?.textContent).toContain(
      'Fill in at least one field',
    );
    element.querySelector<HTMLButtonElement>('flie-invoice-several button[type=button]')?.click();
    await settle(fixture);
    expect(field('week/w1/2026-06-08').value).toBe('28:00');
    expect(field('week/w2/2026-06-08').value).toBe('38:00');
    await add();
    expect(field('rate').getAttribute('aria-invalid')).toBe('true');
    type('rate', '45');
    type('week/w2/2026-06-08', '20');
    type('order/o1', '350');
    await add();
    const first = http.expectOne(`/api/v1/invoices/${ID}/lines`);
    expect(first.request.body).toMatchObject({ version: 3, workerId: 'w1', minutes: 1680 });
    first.flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    const second = http.expectOne(`/api/v1/invoices/${ID}/lines`);
    expect(second.request.body).toMatchObject({ version: 4, workerId: 'w2', minutes: 1200 });
    second.flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    const third = http.expectOne(`/api/v1/invoices/${ID}/lines`);
    expect(third.request.body).toMatchObject({ version: 5, kind: 'fixed', workOrderId: 'o1' });
    third.flush(
      { error: { code: 'CONFLICT', reason: 'already-billed' } },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    await reload(5, {
      ...sources,
      weeks: [{ ...week, workerId: 'w2', workerName: 'Sam (synthetic)', billedMinutes: 1200 }],
    });
    // The second worker's 20 hours are on the draft, so they are not offered a second time.
    expect(field('week/w2/2026-06-08').value).toBe('');
    expect(field('order/o1').value).toBe('350');
    expect(element.querySelector('.notice-error')).not.toBeNull();
  });

  it('names a missing approval of extra work, and adds every unbilled line of the quotation', async () => {
    const { fixture, http, answer, element } = await render(detail());
    const [first] = SOURCES.quotationLines;
    if (first === undefined) throw new Error('line missing');
    const lines = [
      { ...first, id: 'x1', extra: { approvedOn: null } },
      { ...first, id: 'x2', billedThousandths: 0, extra: { approvedOn: '2026-12-03' } },
    ];
    // The page reads the billable work again after a change; answer that with the extras.
    for (const [id, value] of [
      ['#line-hours', '7:30'],
      ['#line-price', '45'],
    ] as const) {
      const input = element.querySelector<HTMLInputElement>(id);
      if (input !== null) input.value = value;
    }
    element.querySelector<HTMLFormElement>('#invoice-add-heading ~ form')?.requestSubmit();
    await settle(fixture);
    http
      .expectOne(`/api/v1/invoices/${ID}/lines`)
      .flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    http.expectOne(`/api/v1/invoices/${ID}`).flush(detail({ version: 3 }));
    http.expectOne('/api/v1/invoices').flush(OVERVIEW);
    await settle(fixture);
    http
      .expectOne('/api/v1/projects/p1/billable')
      .flush({ ...SOURCES, quotationLines: lines } satisfies BillableSources);
    await settle(fixture);
    const choose = async (selector: string, value: string) => {
      const select = element.querySelector<HTMLSelectElement>(selector);
      if (select === null) throw new Error(`${selector} missing`);
      select.value = value;
      select.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    // These lines are extra work, on top of the contract: no doubt about billing twice (BC10).
    expect(element.querySelector('[data-billed-twice]')).toBeNull();
    await choose('#line-kind', 'quotation');
    expect(element.querySelector('[data-extra]')?.textContent).toContain(
      'no approval by the customer is recorded for version 2',
    );
    await choose('#line-quoted', 'x2');
    expect(element.querySelector('[data-extra]')?.textContent).toContain(
      'approved version 2 on 3 Dec 2026',
    );
    [...element.querySelectorAll('button')]
      .find((each) => each.textContent.includes('Add all 2 unbilled lines'))
      ?.click();
    for (const [version, id, quantityThousandths] of [
      [3, 'x1', 15_000],
      [4, 'x2', 40_000],
    ] as const) {
      await settle(fixture);
      const request = http.expectOne(`/api/v1/invoices/${ID}/lines`);
      expect(request.request.body).toMatchObject({
        version,
        quotationLineId: id,
        quantityThousandths,
      });
      request.flush({ line: {}, invoice: {}, replayed: false });
    }
    await settle(fixture);
    await answer(detail({ version: 5 }));
  });

  it('bills an accepted quotation line and advises, without refusing, above the quote', async () => {
    const quotedLine = {
      ...detail().lines[0],
      id: 'l2',
      position: 2,
      kind: 'fixed',
      description: 'Lay slabs',
      sourceKind: 'quotation-line',
      sourceKey: 'q0',
    } as InvoiceDetail['lines'][number];
    const withLine = (version: number): InvoiceDetail => ({
      ...detail({ version }),
      lines: [...detail().lines, quotedLine],
    });
    const { fixture, http, answer, element } = await render(withLine(2));
    expect(element.querySelector('[data-quoted]')?.textContent).toContain(
      'billed 25 m² of 40 m² quoted',
    );
    const choose = async (selector: string, value: string) => {
      const select = element.querySelector<HTMLSelectElement>(selector);
      if (select === null) throw new Error(`${selector} missing`);
      select.value = value;
      select.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    const type = async (value: string) => {
      const input = element.querySelector<HTMLInputElement>('#line-quoted-quantity');
      if (input === null) throw new Error('quantity missing');
      input.value = value;
      input.dispatchEvent(new Event('input'));
      await settle(fixture);
    };
    const submit = async () => {
      element.querySelector<HTMLFormElement>('#invoice-add-heading ~ form')?.requestSubmit();
      await settle(fixture);
    };
    await choose('#line-kind', 'quotation');
    // The line's own tax code is chosen, and its price is not the office's to type.
    expect(element.querySelector<HTMLSelectElement>('#line-tax')?.value).toBe('t2');
    expect(element.querySelector('#line-price')).toBeNull();
    expect(element.querySelector('[data-quoted-status]')?.textContent).toContain('left 15 m²');

    // Empty bills what is left.
    await submit();
    const rest = http.expectOne(`/api/v1/invoices/${ID}/lines`);
    expect(rest.request.body).toMatchObject({
      version: 2,
      kind: 'fixed',
      quotationLineId: 'q1',
      quotationRevision: 2,
      quantityThousandths: 15_000,
      taxCodeId: 't2',
    });
    expect(rest.request.body).not.toHaveProperty('unitPriceCents');
    rest.flush({ line: {}, invoice: {}, replayed: false });
    await settle(fixture);
    await answer(withLine(3));

    // More than quoted: advice, and the line is still sent.
    await type('20');
    expect(element.querySelector('[data-over-quoted]')?.textContent).toContain(
      '5 m² more than was quoted',
    );
    await submit();
    const over = http.expectOne(`/api/v1/invoices/${ID}/lines`);
    expect(over.request.body).toMatchObject({ version: 3, quantityThousandths: 20_000 });
    over.flush(
      { type: 'about:blank', status: 409, reason: 'stale-quotation' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    await answer(withLine(3));
    expect(element.querySelector('[role="alert"]')?.textContent).toContain(
      'A newer version of this quotation was accepted',
    );

    // A line that is fully billed asks for a quantity; its other unit is said.
    await choose('#line-quoted', 'q2');
    expect(element.querySelector<HTMLSelectElement>('#line-tax')?.value).toBe('t1');
    expect(element.textContent).toContain('billed in another unit');
    await type('');
    await submit();
    http.expectNone(`/api/v1/invoices/${ID}/lines`);
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('Type a quantity');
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
    expect(element.querySelector('[data-vat-payback]')).toBeNull();
  });

  it('prints on a credit note that the customer pays back the VAT (BC10)', async () => {
    const original = detail({ state: 'issued', number: '2026-0001', issuedOn: '2026-12-07' });
    const { element } = await render({
      ...original,
      invoice: {
        ...original.invoice,
        kind: 'credit-note',
        number: 'C2026-0001',
        creditsInvoiceId: 'i0',
      },
      lines: original.lines.map((line) => ({
        ...line,
        kind: 'credit' as const,
        quantityThousandths: -line.quantityThousandths,
        netCents: -line.netCents,
      })),
      credited: original,
    });
    expect(element.querySelector('[data-vat-payback]')?.textContent).toContain(
      'Btw terug te storten aan de Staat',
    );
  });
});

describe('invoices page', () => {
  it('finds a document by customer, number or amount, and says when the list is cut', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invoices);
    fixture.detectChanges();
    const invoices = Array.from({ length: 1000 }, (_, index) => ({
      ...detail({
        id: `i${String(index)}`,
        state: 'issued',
        number: `2026-${String(index + 1).padStart(4, '0')}`,
        billToName: index === 6 ? 'Café Exemple (synthetic)' : 'Example Client (synthetic)',
        grossCents: index === 8 ? 123_456 : 100_000,
      }).invoice,
      projectLabel: 'Harbour Lane (synthetic)',
      creditsInvoiceNumber: null,
      lineCount: 1,
    }));
    http.expectOne('/api/v1/invoices').flush({ ...OVERVIEW, invoices });
    http.expectOne('/api/v1/projects').flush({ projects: [] });
    await settle(fixture);
    const element = fixture.nativeElement as HTMLElement;
    const found = async (query: string): Promise<string[]> => {
      const field = element.querySelector<HTMLInputElement>('#invoices-search');
      if (field === null) throw new Error('no search field');
      field.value = query;
      field.dispatchEvent(new Event('input'));
      await settle(fixture);
      return [...element.querySelectorAll('.invoice-row a')].map((a) => a.textContent.trim());
    };
    expect(element.textContent).toContain('At most 1,000 documents are shown here');
    expect(await found('cafe')).toEqual(['Invoice 2026-0007']);
    expect(await found('1234.56')).toEqual(['Invoice 2026-0009']);
    expect(await found('1,234.56')).toEqual(['Invoice 2026-0009']);
    expect(await found('2026-0100')).toEqual(['Invoice 2026-0100']);
    expect(element.textContent).toContain('1 of 1000 match.');
    expect(await found('nowhere')).toEqual([]);
    expect(element.textContent).not.toContain('No invoices yet');
    fixture.destroy();
  });

  it('lists invoices beside the shared tax codes', async () => {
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
    expect(element.querySelector('flie-tax-codes')?.textContent).toContain('21%');
    http.verify();
  });
});
