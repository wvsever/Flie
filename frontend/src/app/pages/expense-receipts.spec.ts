import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ExpenseReceipt, ExpenseReceiptReview, MyDay } from '../api/models';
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
};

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
  hasImage: true,
  state: 'submitted',
  decisionReason: null,
  decidedByName: null,
  decidedAt: null,
  version: 1,
  submittedAt: '2026-12-01T16:00:00.000Z',
  submitterName: 'Robin Worker (demo)',
  workerId: 'w1',
  mine: true,
  ...over,
});

async function render(role: 'employee' | 'supervisor', mine: ExpenseReceipt[] = []) {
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
  http.expectOne('/api/v1/me/day').flush(DAY);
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
    expect(text()).toContain('Harbour Lane renovation (demo): €42.00');

    const button = (name: string) =>
      [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
    button('Approve')?.click();
    await settle(fixture);
    const decision = http.expectOne('/api/v1/expense-receipts/r1/decision');
    expect(decision.request.body).toEqual({ decision: 'approve', version: 1 });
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
