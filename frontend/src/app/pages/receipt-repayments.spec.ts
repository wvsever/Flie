import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ExpenseReceipt } from '../api/models';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { ReceiptRepayments } from './receipt-repayments';

// BC14, ADR 0037 amendment of 24 December 2026; synthetic data.
const receipt = (over: Partial<ExpenseReceipt>): ExpenseReceipt => ({
  id: 'r1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12 (demo)',
  projectId: null,
  projectLabel: null,
  workOrderId: null,
  workOrderTitle: null,
  spentOn: '2026-12-01',
  amountCents: 1250,
  category: 'parking',
  note: null,
  supplierName: null,
  invoiceNumber: null,
  hasImage: false,
  state: 'approved',
  decisionReason: null,
  decidedByName: 'Sam Supervisor (demo)',
  decidedAt: '2026-12-02T08:00:00.000Z',
  repaidOn: null,
  repaymentNotNeeded: false,
  version: 2,
  submittedAt: '2026-12-01T16:00:00.000Z',
  submitterName: 'Robin Worker (demo)',
  workerId: 'w1',
  mine: false,
  rejections: [],
  ...over,
});
const PATH = '/api/v1/expense-receipts/repayment';

async function render(
  period: ExpenseReceipt[],
  open: ExpenseReceipt[] = period,
  invoices?: unknown[],
) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const fixture = TestBed.createComponent(ReceiptRepayments);
  fixture.componentRef.setInput('receipts', period);
  let changes = 0;
  fixture.componentInstance.changed.subscribe(() => (changes += 1));
  await settle(fixture);
  TestBed.inject(HttpTestingController)
    .expectOne({ method: 'GET', url: PATH })
    .flush({ complete: open.length < 3, receipts: open, ...(invoices && { invoices }) });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    root,
    http: TestBed.inject(HttpTestingController),
    text: () => root.textContent.replace(/\s+/g, ' '),
    button: (name: string) =>
      [...root.querySelectorAll('button')].find((one) => one.textContent.trim() === name),
    changes: () => changes,
  };
}

describe('ReceiptRepayments (BC14)', () => {
  it('says when a receipt looks like a supplier invoice, tied to its box (ADR 0135)', async () => {
    const page = await render([receipt({}), receipt({ id: 'r2' })], undefined, [
      {
        receiptId: 'r2',
        supplierName: 'Tool Shop Example',
        number: 'SYNTH-77',
        issuedOn: '2026-12-01',
        amountCents: 1250,
      },
    ]);
    const notes = page.root.querySelectorAll('[data-receipt-invoice]');
    expect(notes).toHaveLength(1);
    expect(notes[0]?.textContent).toContain('Looks like invoice SYNTH-77 from Tool Shop Example');
    const boxes = [...page.root.querySelectorAll('input[type="checkbox"]')];
    expect(boxes.map((box) => box.getAttribute('aria-describedby'))).toEqual([null, notes[0]?.id]);
  });

  it('records only the receipts still ticked, for the day chosen', async () => {
    const page = await render([
      receipt({}),
      receipt({ id: 'r2', spentOn: '2026-12-03', amountCents: 4000 }),
    ]);
    expect(page.text()).toContain('Robin Worker (demo) · €52.50');
    page.root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')[1]?.click();
    await settle(page.fixture);
    expect(page.text()).toContain('Robin Worker (demo) · €12.50');
    page.button('Record as paid back')?.click();
    const request = page.http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toEqual({
      receiptIds: ['r1'],
      repaidOn: localToday('Europe/Brussels'),
    });
    request.flush({ receiptIds: ['r1'], repaidOn: '2026-12-11' });
    await settle(page.fixture);
    expect(page.text()).toContain('Recorded as paid back to Robin Worker (demo): €12.50.');
    expect(page.changes()).toBe(1);
  });

  it('clears a repayment, and says so when the day is before an expense', async () => {
    const page = await render([
      receipt({ repaidOn: '2026-12-11' }),
      receipt({ id: 'r2', spentOn: '2026-12-03' }),
    ]);
    expect(page.text()).toContain('€12.50 of 1 Dec 2026, paid back on 11 Dec 2026');
    page.button('Undo')?.click();
    const undo = page.http.expectOne(PATH);
    expect(undo.request.body).toEqual({ receiptIds: ['r1'], repaidOn: null });
    undo.flush({ receiptIds: ['r1'], repaidOn: null });
    await settle(page.fixture);
    page.button('Record as paid back')?.click();
    page.http
      .expectOne(PATH)
      .flush({ reason: 'before-expense' }, { status: 422, statusText: 'Unprocessable' });
    await settle(page.fixture);
    expect(page.text()).toContain('That day is before one of the expenses');
    expect(page.changes()).toBe(1);
  });

  it('says when nothing is left to pay back', async () => {
    const page = await render([receipt({ state: 'rejected' })]);
    expect(page.text()).toContain('Nothing to pay back.');
  });

  it('lists older receipts, and records that the company paid one itself', async () => {
    const old = receipt({ id: 'r9', spentOn: '2025-03-04' });
    const page = await render([receipt({ repaymentNotNeeded: true })], [old]);
    expect(page.text()).toContain('€12.50 of 1 Dec 2026, no repayment needed');
    page.button('No repayment needed')?.click();
    const request = page.http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toEqual({ receiptIds: ['r9'], repaidOn: null, notNeeded: true });
    request.flush({ receiptIds: ['r9'], repaidOn: null, notNeeded: true });
    await settle(page.fixture);
    expect(page.text()).toContain('no repayment is needed for Robin Worker (demo): €12.50.');
    expect(page.changes()).toBe(1);
    // The parent reads its period again, which reads this list again too.
    page.fixture.componentRef.setInput('receipts', []);
    await settle(page.fixture);
    page.http
      .expectOne({ method: 'GET', url: PATH })
      .flush({ complete: false, receipts: [receipt({})] });
    await settle(page.fixture);
    expect(page.text()).toContain('There are more receipts than this list can show.');
  });
});
