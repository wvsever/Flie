import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
  type TestRequest,
} from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PaymentDrafts } from '../shared/payment-draft';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { CounterpartyPaymentsPage } from './counterparty-payments';
import {
  checkFindings,
  paymentKeptUntil,
  payments,
  paymentsCsv,
  type PaymentEntry,
  type PaymentListing,
} from './counterparty-payment-rules';
import type { ToPay } from './supplier-to-pay-rules';
import type { WithholdingListing } from './withholding-check-rules';

const ROOFER = '0876543270';
const ENTRY: PaymentEntry = {
  id: 'e1',
  paymentId: 'e1',
  revision: 1,
  companyNumber: ROOFER,
  paidOn: '2026-12-10',
  amountCents: 125_050,
  invoiceReference: '=SYNTH-1',
  withheld: null,
  check: {
    id: 'c1',
    checkedAt: '2026-12-10T09:00:00.000Z',
    outcome: 'no-obligation',
    evidenceReference: 'SYNTH-CHECK-1',
  },
  recordedBy: 'u1',
  recordedByName: 'Alex Admin (demo)',
  recordedAt: '2026-12-10T10:00:00.000Z',
};
const CORRECTION: PaymentEntry = {
  ...ENTRY,
  id: 'e2',
  revision: 2,
  amountCents: 0,
  recordedAt: '2026-12-11T10:00:00.000Z',
};
const kinds = (entry: PaymentEntry): string[] =>
  checkFindings(entry, 1, 'Europe/Brussels').map((finding) => finding.kind);

describe('payment rules (BC3, ADR 0053 amendment)', () => {
  it('counts the highest revision and keeps a payment by its latest day', () => {
    const later = { ...ENTRY, id: 'e3', paymentId: 'e3', paidOn: '2026-12-12' };
    const [first, second] = payments([ENTRY, later, { ...CORRECTION, paidOn: '2025-12-31' }]);
    expect(first?.current.id).toBe('e3');
    expect(second?.current.id).toBe('e2');
    expect(second?.earlier.map((entry) => entry.id)).toEqual(['e1']);
    if (second === undefined) throw new Error('no payment');
    expect(paymentKeptUntil(second, 7)).toBe('2033-12-31');
  });

  it('says what the linked check shows for the payment day', () => {
    expect(kinds(ENTRY)).toEqual(['same-day']);
    expect(kinds({ ...ENTRY, check: null })).toEqual(['none']);
    expect(kinds({ ...ENTRY, paidOn: '2026-12-15' })).toEqual(['stale']);
  });

  it('writes every entry to the CSV with its status, neutralises formulas and names no member', () => {
    const lines = paymentsCsv([ENTRY, CORRECTION], 'Roofing Example (synthetic)').split('\r\n');
    expect(lines).toHaveLength(4);
    expect(lines[1]).toContain('"0.00","\'=SYNTH-1","not-made","2"');
    expect(lines[2]).toContain('"1250.50","\'=SYNTH-1","corrected","1"');
    expect(lines[2]).toContain('"no-obligation","2026-12-10T09:00:00.000Z","SYNTH-CHECK-1"');
    expect(lines.join()).not.toContain('Alex Admin');
  });

  it('ends each CSV line with the amounts withheld, empty when none were recorded', () => {
    const withheld = { rszCents: 35_000, taxCents: 0, rsvzCents: 5 };
    const [header, first, second] = paymentsCsv(
      [{ ...ENTRY, withheld }, CORRECTION],
      'Synthetic',
    ).split('\r\n');
    expect(header).toContain('"entryId","withheldRszEur","withheldTaxEur","withheldRsvzEur"');
    expect([first, second].filter((line) => line?.endsWith('"350.00","0.00","0.05"'))).toHaveLength(
      1,
    );
    expect([first, second].filter((line) => line?.endsWith('"","",""'))).toHaveLength(1);
  });
});

const CHECKS: WithholdingListing = {
  checks: [],
  counterparties: [{ companyNumber: ROOFER, name: 'Roofing Example (synthetic)', projectIds: [] }],
  projects: [],
  staleAfterDays: 1,
  settingsVersion: 0,
};
const LISTING: PaymentListing = {
  companies: [
    { companyNumber: ROOFER, name: 'Roofing Example (synthetic)', payments: 1 },
    // Named by nothing else any more, but still to be found for an erasure request.
    { companyNumber: '0102030439', name: null, payments: 1 },
  ],
  entries: [ENTRY],
  truncated: false,
  years: 7,
};

const TO_PAY = '/api/v1/supplier-invoices-to-pay';
const INVOICE = {
  id: 'i1',
  kind: 'invoice',
  companyNumber: ROOFER,
  supplierName: 'Roofing Example (synthetic)',
  number: 'R-7',
  issuedOn: '2026-12-01',
  dueOn: '2026-12-20',
  projectId: null,
  netCents: 100_000,
  vatCents: 0,
  openCents: 100_000,
  approval: null,
} as const;
const OPEN: ToPay = {
  documents: [
    INVOICE,
    { ...INVOICE, id: 'i2', number: 'SYNTH-1', openCents: 60_050, dueOn: null },
    { ...INVOICE, id: 'i3', number: 'OTHER', companyNumber: '0102030439' },
    { ...INVOICE, id: 'i4', number: 'PAID', openCents: 0 },
    { ...INVOICE, id: 'i5', number: 'CREDIT', kind: 'credit-note' },
  ],
  settlements: [],
  payments: [
    {
      paymentId: 'e1',
      companyNumber: ROOFER,
      paidOn: '2026-12-10',
      invoiceReference: '=SYNTH-1',
      totalCents: 125_050,
      leftCents: 125_050,
    },
  ],
  filed: [],
  truncated: false,
};

describe('CounterpartyPaymentsPage', () => {
  let fixture: ComponentFixture<CounterpartyPaymentsPage>;
  let http: HttpTestingController;
  let root: HTMLElement;
  const PATH = '/api/v1/counterparty-payments';

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CounterpartyPaymentsPage);
    fixture.componentRef.setInput('number', '0876.543.270');
    fixture.detectChanges();
    http.expectOne('/api/v1/withholding-checks').flush(CHECKS);
    http.expectOne(PATH).flush({ ...LISTING, entries: [] });
    await settle(fixture);
    http.expectOne(`${PATH}?companyNumber=${ROOFER}`).flush(LISTING);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    // The invoices beside the payments are read again with each list; most tests don't need them.
    http.match(TO_PAY);
    http.verify();
    fixture.destroy();
  });

  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  async function type(selector: string, value: string): Promise<void> {
    const field = root.querySelector<HTMLInputElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await settle(fixture);
  }
  async function press(label: string): Promise<void> {
    const button = [...root.querySelectorAll('button')].find(
      (candidate) => candidate.textContent.trim() === label,
    );
    if (button === undefined) throw new Error(`no ${label}`);
    button.click();
    await settle(fixture);
  }
  const submit = async (): Promise<TestRequest> => {
    await press('Save the payment');
    return http.expectOne({ method: 'POST', url: PATH });
  };

  it('opens on the linked company and shows each payment with its check', () => {
    expect(text()).toContain('Payments to Roofing Example (synthetic)');
    expect(text()).toContain('€1,250.50');
    expect(root.querySelector('[data-finding]')?.getAttribute('data-finding')).toBe('same-day');
    expect(text()).toContain('Evidence: SYNTH-CHECK-1');
    expect(text()).toMatch(/Kept until (31 Dec|Dec 31,) 2033/);
    expect(
      [...root.querySelectorAll('#paid-company option')].map((o) => o.textContent.trim()),
    ).toContain('0102.030.439');
  });

  it('records a payment, and repeats a failed one under the same id', async () => {
    const save = [...root.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Save the payment'),
    );
    await type('#paid-amount', '0');
    expect(save?.disabled).toBe(true);
    await type('#paid-amount', '99,90');
    await type('#paid-on', shiftDays(localToday('Europe/Brussels'), 1));
    expect(save?.disabled).toBe(true);
    await type('#paid-on', '2026-12-14');
    const lost = await submit();
    lost.error(new ProgressEvent('error'));
    await settle(fixture);
    const again = await submit();
    expect(again.request.body).toEqual(lost.request.body);
    expect(again.request.body).toMatchObject({
      companyNumber: ROOFER,
      paidOn: '2026-12-14',
      amountCents: 9990,
      corrects: null,
    });
    again.flush({ entry: ENTRY, replayed: false });
    await settle(fixture);
    http.expectOne(`${PATH}?companyNumber=${ROOFER}`).flush(LISTING);
    await settle(fixture);
    expect(text()).toContain('Payment saved.');
  });

  it('sends the amounts withheld: an empty one beside others is 0, an unreadable one blocks', async () => {
    const save = [...root.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Save the payment'),
    );
    await type('#paid-amount', '650');
    await type('#withheld-rsz', 'abc');
    expect(save?.disabled).toBe(true);
    await type('#withheld-rsz', '350');
    const request = await submit();
    const withheld = { rszCents: 35_000, taxCents: 0, rsvzCents: 0 };
    expect(request.request.body).toMatchObject({ withheld });
    request.flush({ entry: ENTRY, replayed: false });
    await settle(fixture);
    http
      .expectOne(`${PATH}?companyNumber=${ROOFER}`)
      .flush({ ...LISTING, entries: [{ ...ENTRY, withheld }] });
    await settle(fixture);
    expect(text()).toContain('Withheld: Social debts (RSZ): €350.00');
    await press('Correct');
    expect(root.querySelector<HTMLInputElement>('#withheld-rsz')?.value).toBe('350.00');
  });

  it('corrects a payment to not made, and says so when it changed meanwhile', async () => {
    await press('Correct');
    expect(root.querySelector<HTMLInputElement>('#paid-amount')?.value).toBe('1250.50');
    await type('#paid-amount', '0');
    const request = await submit();
    expect(request.request.body).toMatchObject({
      amountCents: 0,
      corrects: { paymentId: 'e1', revision: 1 },
    });
    request.flush(
      { type: 'about:blank', status: 409, reason: 'stale-version' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    http
      .expectOne(`${PATH}?companyNumber=${ROOFER}`)
      .flush({ ...LISTING, entries: [CORRECTION, ENTRY] });
    await settle(fixture);
    expect(text()).toContain('This payment was changed meanwhile.');
    expect(text()).toContain('Not made (corrected)');
    expect(root.querySelectorAll('[data-earlier]')).toHaveLength(1);
  });

  it('links a payment to an open invoice, the one it names first, and shows what is left', async () => {
    http.expectOne(TO_PAY).flush(OPEN);
    await settle(fixture);
    await press('Link to an invoice');
    const field = root.querySelector<HTMLSelectElement>('#link-invoice-e1');
    expect([...(field?.options ?? [])].map(({ value }) => value)).toEqual(['i2', 'i1']);
    const amount = (): string | undefined =>
      root.querySelector<HTMLInputElement>('#link-amount-e1')?.value;
    expect(amount()).toBe('600.50');
    if (field === null) throw new Error('no invoice');
    field.value = 'i1';
    field.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(amount()).toBe('1000.00');
    field.value = 'i2';
    field.dispatchEvent(new Event('change'));
    await settle(fixture);

    const url = '/api/v1/supplier-invoices/i2/settlements';
    await press('Link');
    const refused = http.expectOne(url);
    refused.flush(
      { type: 'about:blank', status: 400, field: 'amountCents', reason: 'over-invoice' },
      { status: 400, statusText: 'Bad Request' },
    );
    await settle(fixture);
    expect(root.querySelector('[role=alert]')?.textContent).toContain('more than is open');
    await press('Link');
    const sent = http.expectOne(url);
    // The same link again keeps its id, so a lost answer adds it once.
    expect(sent.request.body).toEqual(refused.request.body);
    expect(sent.request.body).toMatchObject({
      paymentId: 'e1',
      creditNoteId: null,
      paidOn: null,
      amountCents: 60_050,
    });
    sent.flush({});
    await settle(fixture);
    http.expectOne(`${PATH}?companyNumber=${ROOFER}`).flush(LISTING);
    await settle(fixture);
    const link = { creditNoteId: null, paidOn: null, on: '2026-12-10', amountCents: 60_050 };
    http.expectOne(TO_PAY).flush({
      ...OPEN,
      settlements: [
        { ...link, id: 's1', invoiceId: 'i2', paymentId: 'e1', cancelled: false },
        { ...link, id: 's2', invoiceId: 'i1', paymentId: 'other', cancelled: false },
      ],
      payments: OPEN.payments.map((payment) => ({ ...payment, leftCents: 65_000 })),
    });
    await settle(fixture);
    expect([...root.querySelectorAll('[data-linked]')].map((p) => p.textContent.trim())).toEqual([
      '€600.50 for invoice SYNTH-1',
    ]);
    expect(root.querySelector('[data-left]')?.textContent).toContain('€650.00 is not linked');
    expect(root.querySelector('#link-invoice-e1')).toBeNull();
  });

  it('keeps the payments usable when the invoices cannot be read', async () => {
    http.expectOne(TO_PAY).error(new ProgressEvent('error'));
    await settle(fixture);
    expect(root.querySelector('flie-payment-invoices')).toBeNull();
    expect(root.querySelector('.notice-error')).toBeNull();
    expect(text()).toContain('€1,250.50');
  });

  it('deletes every payment only after a confirmation that names the company and the count', async () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    await press('Delete all payments to this company');
    expect(confirm).toHaveBeenCalledWith(
      expect.stringContaining('Delete all 1 payments to Roofing Example (synthetic)?'),
    );
    http.expectNone('/api/v1/counterparty-payment-deletions');
    confirm.mockReturnValue(true);
    await press('Delete all payments to this company');
    const request = http.expectOne('/api/v1/counterparty-payment-deletions');
    expect(request.request.body).toEqual({ companyNumber: ROOFER });
    request.flush({ payments: 1, entries: 1 });
    await settle(fixture);
    http
      .expectOne(`${PATH}?companyNumber=${ROOFER}`)
      .flush({ ...LISTING, companies: [], entries: [] });
    await settle(fixture);
    expect(text()).toContain('1 payments deleted.');
    expect(text()).toContain('No payments recorded for this company.');
  });
});

describe('CounterpartyPaymentsPage opened from Before a payment', () => {
  it.each([
    [ROOFER, '650.00', '350.00'],
    ['0102030439', '', ''],
  ])('fills in the confirmed payment only for its own company: %s', async (number, paid, rsz) => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const drafts = TestBed.inject(PaymentDrafts);
    drafts.put({
      companyNumber: number,
      paidOn: '2026-12-10',
      amountCents: 65_000,
      invoiceReference: 'SYNTH-2',
      withheld: { rszCents: 35_000, taxCents: 0, rsvzCents: 0 },
    });
    const fixture = TestBed.createComponent(CounterpartyPaymentsPage);
    fixture.componentRef.setInput('number', ROOFER);
    fixture.detectChanges();
    http.expectOne('/api/v1/withholding-checks').flush(CHECKS);
    http.expectOne('/api/v1/counterparty-payments').flush({ ...LISTING, entries: [] });
    await settle(fixture);
    http.expectOne(`/api/v1/counterparty-payments?companyNumber=${ROOFER}`).flush(LISTING);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector<HTMLInputElement>('#paid-amount')?.value).toBe(paid);
    expect(root.querySelector<HTMLInputElement>('#withheld-rsz')?.value).toBe(rsz);
    expect(drafts.take()).toBeNull();
    http.match(TO_PAY);
    http.verify();
    fixture.destroy();
  });
});
