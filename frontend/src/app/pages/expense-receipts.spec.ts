import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  NO_WORKER_SCREENS,
  type ExpenseReceipt,
  type ExpenseReceiptReview,
  type MyDay,
  type ReceiptSites,
} from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import ExpenseReceipts from './expense-receipts';

const DAY: MyDay = {
  date: '2026-12-03',
  worker: { id: 'w1', displayName: 'Robin Worker (demo)' },
  assignments: [
    {
      assignmentId: 'a1',
      siteRole: 'crew',
      worksite: {
        id: 's1',
        label: 'Harbour Lane 12 (demo)',
        address: '',
        timezone: 'Europe/Brussels',
      },
    },
  ],
  // The company lets workers hand in receipts (a company choice, off by default).
  workerScreens: { ...NO_WORKER_SCREENS, expenseReceipts: true },
};
/** The same day with the receipts choice off, as on a new installation. */
const DAY_OFF: MyDay = { ...DAY, workerScreens: NO_WORKER_SCREENS };

const receipt = (over: Partial<ExpenseReceipt>): ExpenseReceipt => ({
  id: 'r1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12 (demo)',
  projectId: 'p1',
  projectLabel: 'Harbour Lane renovation (demo)',
  workOrderId: null,
  workOrderTitle: null,
  spentOn: '2026-12-01',
  amountCents: 1250,
  category: 'parking',
  note: null,
  supplierName: null,
  invoiceNumber: null,
  hasImage: true,
  state: 'submitted',
  decisionReason: null,
  decidedByName: null,
  decidedAt: null,
  repaidOn: null,
  repaymentNotNeeded: false,
  version: 1,
  submittedAt: '2026-12-01T16:00:00.000Z',
  submitterName: 'Robin Worker (demo)',
  workerId: 'w1',
  mine: true,
  rejections: [],
  ...over,
});

/** Robin on the harbour until today, and on the depot for a few days last week. */
const today = localToday('Europe/Brussels');
const SITES: ReceiptSites = {
  from: shiftDays(today, -366),
  to: today,
  periods: [
    { worksiteId: 's1', worksiteLabel: 'Harbour Lane 12 (demo)', from: '2026-01-05', to: today },
    {
      worksiteId: 's2',
      worksiteLabel: 'Depot Ring Road (demo)',
      from: shiftDays(today, -9),
      to: shiftDays(today, -5),
    },
  ],
};

async function render(
  role: 'employee' | 'supervisor',
  mine: ExpenseReceipt[] = [],
  sites: ReceiptSites = SITES,
  day: MyDay = DAY,
) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
    ],
  });
  TestBed.inject(Session).user.set({ id: 'u1', displayName: 'Robin', role });
  const http = TestBed.inject(HttpTestingController);
  const outbox = TestBed.inject(Outbox);
  const fixture = TestBed.createComponent(ExpenseReceipts);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne('/api/v1/me/day').flush(day);
  http.expectOne('/api/v1/expense-receipts/sites').flush(sites);
  http.expectOne('/api/v1/expense-receipts/mine').flush({ receipts: mine });
  await settle(fixture);
  http.expectOne('/api/v1/me/work-orders').flush({ workOrders: [] });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  return { fixture, http, outbox, root, text };
}

describe('ExpenseReceipts', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify({ ignoreCancelled: true });
  });

  it('shows the worker’s receipts with a rejection’s reason', async () => {
    const { text } = await render('employee', [
      receipt({ state: 'rejected', decisionReason: 'Private trip (demo)', version: 2 }),
    ]);
    expect(text()).toContain('My receipts');
    expect(text()).toContain('Rejected');
    expect(text()).toContain('Reason: Private trip (demo)');
    expect(text()).not.toContain('Receipts of your sites');
  });

  it('withdraws a waiting receipt after a question, and only one nobody decided about', async () => {
    const rejection = {
      round: 1,
      worksiteLabel: 'Harbour Lane 12 (demo)',
      spentOn: '2026-12-01',
      amountCents: 1250,
      category: 'parking' as const,
      reason: 'Private trip (demo)',
      decidedByName: 'Sam Supervisor (demo)',
      decidedAt: '2026-12-01T17:00:00.000Z',
      resubmittedAt: '2026-12-01T18:00:00.000Z',
    };
    const all = [
      receipt({}),
      receipt({ id: 'r2', state: 'approved' }),
      receipt({ id: 'r3', version: 3, rejections: [rejection] }),
    ];
    const { http, root, text, fixture } = await render('employee', all);
    const buttons = () =>
      [...root.querySelectorAll('button')].filter((one) => one.textContent.trim() === 'Withdraw');
    expect(buttons()).toHaveLength(1);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    buttons()[0]?.click();
    expect(confirm.mock.calls[0]?.[0]).toContain('€12.50');
    http.expectNone('/api/v1/expense-receipts/r1/withdrawal');

    confirm.mockReturnValue(true);
    buttons()[0]?.click();
    const sent = http.expectOne('/api/v1/expense-receipts/r1/withdrawal');
    expect(sent.request.body).toEqual({ version: 1 });
    sent.flush({ reason: 'already-decided' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne('/api/v1/expense-receipts/mine').flush({ receipts: all });
    await settle(fixture);
    expect(text()).toContain('This receipt was not withdrawn.');

    buttons()[0]?.click();
    http.expectOne('/api/v1/expense-receipts/r1/withdrawal').flush({ withdrawn: true });
    await settle(fixture);
    http.expectOne('/api/v1/expense-receipts/mine').flush({ receipts: all.slice(1) });
    await settle(fixture);
    expect(text()).toContain('Receipt withdrawn.');
    expect(buttons()).toHaveLength(0);
    confirm.mockRestore();
  });

  it('with the receipts choice off, offers no new receipt but keeps a rejected one to correct', async () => {
    const rejected = receipt({ state: 'rejected', decisionReason: 'Blurred (demo)', version: 2 });
    const { fixture, root, text } = await render('employee', [rejected], SITES, DAY_OFF);
    expect(root.querySelector('#receipt-amount')).toBeNull();
    expect(text()).not.toContain('No site');
    expect(text()).toContain('Reason: Blurred (demo)');
    root.querySelector<HTMLButtonElement>('#receipt-correct-r1')?.click();
    await settle(fixture);
    expect(text()).toContain('Correct a rejected receipt');
    expect(root.querySelector('#receipt-amount')).not.toBeNull();
  });

  it('asks for a photo and a valid amount before keeping a receipt', async () => {
    const { fixture, root, text, outbox } = await render('employee');
    const amount = root.querySelector<HTMLInputElement>('#receipt-amount');
    if (amount === null) throw new Error('no amount field');
    amount.value = '12,50';
    amount.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('#receipt-submit')?.click();
    await settle(fixture);
    expect(text()).toContain('Take a photo of the receipt first.');
    const page = fixture.componentInstance as unknown as { photo: { set(blob: Blob): void } };
    page.photo.set(new Blob([new Uint8Array([0xff, 0xd8, 0xff])], { type: 'image/jpeg' }));
    amount.value = '12,345';
    amount.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('#receipt-submit')?.click();
    await settle(fixture);
    expect(text()).toContain('Enter the amount in euro, for example 12,50.');
    expect(outbox.actions()).toEqual([]);
  });

  it('keeps the receipt with its photo on the phone and sends it once', async () => {
    const { fixture, root, text, outbox, http } = await render('employee');
    const page = fixture.componentInstance as unknown as {
      photo: { set(blob: Blob): void };
    };
    page.photo.set(new Blob([new Uint8Array([0xff, 0xd8, 0xff])], { type: 'image/jpeg' }));
    const amount = root.querySelector<HTMLInputElement>('#receipt-amount');
    if (amount === null) throw new Error('no amount field');
    amount.value = '12,50';
    amount.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('#receipt-submit')?.click();
    await settle(fixture);
    expect(text()).toContain('Saved on this phone.');
    const [action] = outbox.actions();
    expect(action?.path).toBe('/expense-receipts');
    expect(action?.body).toMatchObject({
      worksiteId: 's1',
      amountCents: 1250,
      category: 'parking',
    });
    expect(action?.body['image']).toBeInstanceOf(Blob);
    // The company did not ask for the supplier and invoice number: the form and body stay as before.
    expect(root.querySelector('#receipt-supplier')).toBeNull();
    expect(root.querySelector('#receipt-invoice')).toBeNull();
    expect(action?.body).not.toHaveProperty('supplierName');
    expect(action?.body).not.toHaveProperty('invoiceNumber');
    const sent = http.expectOne('/api/v1/expense-receipts');
    expect(sent.request.body).toBeInstanceOf(FormData);
    sent.flush(
      { receipt: receipt({ id: action?.id ?? '' }), replayed: false },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    http.expectOne('/api/v1/expense-receipts/mine').flush({ receipts: [receipt({})] });
    await settle(fixture);
    expect(outbox.actions()).toEqual([]);
  });

  it('asks for the supplier and invoice number only when the company switched it on', async () => {
    const { fixture, root, outbox, http } = await render('employee', [], {
      ...SITES,
      askInvoiceFields: true,
    });
    const page = fixture.componentInstance as unknown as { photo: { set(blob: Blob): void } };
    page.photo.set(new Blob([new Uint8Array([0xff, 0xd8, 0xff])], { type: 'image/jpeg' }));
    const type = (selector: string, text: string): void => {
      const input = root.querySelector<HTMLInputElement>(selector);
      if (input === null) throw new Error(`no ${selector}`);
      input.value = text;
      input.dispatchEvent(new Event('input'));
    };
    expect(root.querySelector('#receipt-supplier')?.hasAttribute('required')).toBe(false);
    type('#receipt-amount', '12,50');
    type('#receipt-supplier', '  Quayside Parking (demo) ');
    root.querySelector<HTMLButtonElement>('#receipt-submit')?.click();
    await settle(fixture);
    const [action] = outbox.actions();
    expect(action?.body).toMatchObject({
      supplierName: 'Quayside Parking (demo)',
      invoiceNumber: null,
    });
    const sent = http.expectOne('/api/v1/expense-receipts');
    const form = sent.request.body as FormData;
    expect(JSON.parse(form.get('receipt') as string)).toMatchObject({
      supplierName: 'Quayside Parking (demo)',
    });
    sent.flush({ receipt: receipt({ id: action?.id ?? '' }), replayed: false });
    await settle(fixture);
    http.expectOne('/api/v1/expense-receipts/mine').flush({ receipts: [] });
    await settle(fixture);
  });

  it('offers the sites of the chosen day, and none on a day without', async () => {
    const { fixture, root } = await render('employee');
    const date = root.querySelector<HTMLInputElement>('#receipt-date');
    if (date === null) throw new Error('no date field');
    expect(date.min).toBe(shiftDays(today, -366));
    const options = (): string[] =>
      [...root.querySelectorAll<HTMLOptionElement>('#receipt-site option')].map((option) =>
        option.textContent.trim(),
      );
    expect(options()).toEqual(['Harbour Lane 12 (demo)']);
    date.value = shiftDays(today, -7);
    date.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(options()).toEqual(['Harbour Lane 12 (demo)', 'Depot Ring Road (demo)']);
    date.value = '2025-06-01';
    date.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(options()).toEqual([]);
    expect(root.textContent).toContain('You were not on a site that day.');
  });

  it('corrects a rejected receipt and keeps it on the phone until it is sent', async () => {
    const rejected = receipt({
      state: 'rejected',
      decisionReason: 'Amount does not match (demo)',
      version: 2,
      amountCents: 4120,
      category: 'fuel',
      invoiceNumber: 'QP-0042',
    });
    const { fixture, root, text, outbox, http } = await render('employee', [rejected]);
    root.querySelector<HTMLButtonElement>('#receipt-correct-r1')?.click();
    await settle(fixture);
    expect(text()).toContain('Correct a rejected receipt');
    expect(text()).toContain('It was rejected because: Amount does not match (demo).');
    const amount = root.querySelector<HTMLInputElement>('#receipt-amount');
    expect(amount?.value).toBe('41,20');
    if (amount === null) throw new Error('no amount field');
    amount.value = '42,10';
    amount.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('#receipt-submit')?.click();
    await settle(fixture);
    // No new photo was needed: the one sent stays with the receipt.
    const [action] = outbox.actions();
    expect(action?.path).toBe('/expense-receipts/r1/resubmission');
    expect(action?.body).toMatchObject({
      version: 2,
      worksiteId: 's1',
      amountCents: 4210,
      category: 'fuel',
      spentOn: '2026-12-01',
      // Not asked on this phone: the correction keeps what the receipt already had.
      supplierName: null,
      invoiceNumber: 'QP-0042',
    });
    expect(action?.body['image']).toBeUndefined();
    expect(text()).toContain('the rejection stays in its history');
    // While the correction waits, the receipt is not offered for correction again.
    expect(root.querySelector('#receipt-correct-r1')).toBeNull();
    const sent = http.expectOne('/api/v1/expense-receipts/r1/resubmission');
    expect(sent.request.body).toMatchObject({ mutationId: action?.id, amountCents: 4210 });
    sent.flush({
      receipt: receipt({
        amountCents: 4210,
        category: 'fuel',
        version: 3,
        rejections: [
          {
            round: 1,
            worksiteLabel: 'Harbour Lane 12 (demo)',
            spentOn: '2026-12-01',
            amountCents: 4120,
            category: 'fuel',
            reason: 'Amount does not match (demo)',
            decidedByName: 'Sam Supervisor (demo)',
            decidedAt: '2026-12-02T09:00:00.000Z',
            resubmittedAt: '2026-12-03T09:00:00.000Z',
          },
        ],
      }),
      replayed: false,
    });
    await settle(fixture);
    http.expectOne('/api/v1/expense-receipts/mine').flush({
      receipts: [
        receipt({
          amountCents: 4210,
          version: 3,
          rejections: [
            {
              round: 1,
              worksiteLabel: 'Harbour Lane 12 (demo)',
              spentOn: '2026-12-01',
              amountCents: 4120,
              category: 'fuel',
              reason: 'Amount does not match (demo)',
              decidedByName: 'Sam Supervisor (demo)',
              decidedAt: '2026-12-02T09:00:00.000Z',
              resubmittedAt: '2026-12-03T09:00:00.000Z',
            },
          ],
        }),
      ],
    });
    await settle(fixture);
    expect(outbox.actions()).toEqual([]);
    expect(text()).toContain('Rejected before (1): €41.20');
    expect(text()).toContain('Sam Supervisor (demo): Amount does not match (demo)');
  });

  it('lets a supervisor approve, reject with a reason, and see the cost per project', async () => {
    const { fixture, root, text, http } = await render('supervisor');
    const list: ExpenseReceiptReview = {
      from: '2026-11-03',
      to: '2026-12-03',
      complete: true,
      receipts: [
        receipt({ id: 'r1', mine: false }),
        receipt({ id: 'r2', state: 'approved', amountCents: 4200, mine: false, version: 2 }),
        receipt({ id: 'r3', state: 'rejected', amountCents: 999, mine: false, version: 2 }),
      ],
    };
    http
      .expectOne((request) => request.url.startsWith('/api/v1/expense-receipts?from='))
      .flush(list);
    await settle(fixture);
    expect(text()).toContain('To decide (1)');
    // The approver may fill in the supplier and invoice number; only what changed is sent.
    const supplier = root.querySelector<HTMLInputElement>('#supplier-r1');
    if (supplier === null) throw new Error('no supplier field');
    supplier.value = 'Quayside Parking (demo)';
    supplier.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(text()).toContain('Harbour Lane renovation (demo): €42.00');
    // The invoices for a period are for administrators only (ADR 0045 amendment).
    expect(root.querySelector('[data-invoice-export]')).toBeNull();

    const button = (name: string) =>
      [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
    button('Approve')?.click();
    await settle(fixture);
    const decision = http.expectOne('/api/v1/expense-receipts/r1/decision');
    expect(decision.request.body).toEqual({
      decision: 'approve',
      version: 1,
      supplierName: 'Quayside Parking (demo)',
    });
    decision.flush({ receipt: receipt({ state: 'approved', version: 2 }), replayed: false });
    await settle(fixture);
    http
      .expectOne((request) => request.url.startsWith('/api/v1/expense-receipts?from='))
      .flush(list);
    await settle(fixture);
    expect(text()).toContain('Approved the receipt of Robin Worker (demo).');
    button('Reject')?.click();
    await settle(fixture);
    button('Reject with this reason')?.click();
    await settle(fixture);
    expect(text()).toContain('Give a reason for the rejection.');
  });
});
