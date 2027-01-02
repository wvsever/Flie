import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { API, render } from '../testing/office-page';
import { settle } from '../testing/settle';
import { Bankruptcies } from './bankruptcies';
import { BankruptcyWarning } from './bankruptcy-warning';
import {
  bankruptcyOf,
  claimState,
  claimTotal,
  lateUntil,
  type BankruptcyFile,
} from './bankruptcy-rules';
import { CustomerPaymentsPage } from './customer-payments';
import type { CollectedInvoice } from './customer-payment-rules';
import { OfficeReminder } from './office-reminder';
import { SitePaperworkReminder } from './site-paperwork-reminder';
import { QuotationFollowUp } from './quotation-follow-up';
import { groupOf, reasonCounts, type FollowUp } from './quotation-follow-up-rules';
import { PaymentFilePage } from './payment-file';
import { SupplierToPay } from './supplier-to-pay';
import {
  askedCents,
  groupOf as payGroup,
  heldBackOf,
  proposedCents,
  sourcesFor,
  type PayableDocument,
  type ToPay,
} from './supplier-to-pay-rules';

// BC66, BC69, BC70 and BC77 (ADRs 0133 to 0136). Every party, number and amount is invented.
const TODAY = localToday('Europe/Brussels');

describe('CustomerPaymentsPage', () => {
  const invoice = (over: Partial<CollectedInvoice> = {}): CollectedInvoice => ({
    id: 'i1',
    number: '2026-0001',
    projectLabel: 'House (demo)',
    billToName: 'Customer Example',
    billToAddress: 'Example Street 1',
    billToVatNumber: null,
    customerReference: null,
    issuedOn: shiftDays(TODAY, -60),
    dueOn: shiftDays(TODAY, -20),
    grossCents: 100_000,
    creditedCents: 0,
    heldCents: 0,
    sellerName: 'Company Example',
    sellerAddress: 'Example Street 2',
    sellerVatNumber: 'BE 0000.000.000',
    sellerBankAccount: 'BE00 0000',
    customerKind: 'consumer',
    disputedSince: null,
    version: 2,
    entries: [],
    ...over,
  });
  const listed = (...invoices: CollectedInvoice[]) => ({
    enabled: true,
    years: 7,
    truncated: false,
    invoices,
  });
  const PATH = '/customer-payments';

  it('records a payment of what is open, and shows the invoice as paid', async () => {
    const page = await render(CustomerPaymentsPage, [PATH, listed(invoice())]);
    expect(page.text('[data-group=late-30]')).toContain('€1,000.00 open');
    page.click('Payment or reminder for 2026-0001');
    expect(page.root.querySelector<HTMLInputElement>('#entry-amount')?.value).toBe('1000.00');
    page.click('Save');
    const request = page.http.expectOne({
      method: 'POST',
      url: `${API}/invoices/i1/payment-entries`,
    });
    expect(request.request.body).toMatchObject({
      kind: 'payment',
      happenedOn: TODAY,
      amountCents: 100_000,
      channel: null,
    });
    request.flush({});
    await settle(page.fixture);
    const entry = { id: 'e1', kind: 'payment', happenedOn: TODAY, channel: null } as const;
    await page.answer(PATH, listed(invoice({ entries: [{ ...entry, amountCents: 100_000 }] })));
    expect(page.text('[data-group=settled]')).toContain('2026-0001');
    expect(page.root.querySelector('flie-office-paper')).toBeNull();
  });

  it('writes a first reminder with the facts, a last day and no costs', async () => {
    const page = await render(CustomerPaymentsPage, [PATH, listed(invoice())]);
    page.click('Payment or reminder for 2026-0001');
    const letter = page.text('article');
    for (const part of [
      'Company Example',
      'BE 0000.000.000',
      'Customer Example',
      'Still to pay: €1,000.00',
      'You have up to and including',
      'We ask no interest and no costs',
    ])
      expect(letter).toContain(part);
    expect(letter).not.toContain('Earlier reminder');
  });

  it('gives no new term after the first reminder, and says until when that one ran', async () => {
    const reminder = {
      id: 'e1',
      kind: 'reminder',
      happenedOn: shiftDays(TODAY, -15),
      amountCents: null,
      channel: 'electronic',
    } as const;
    const page = await render(CustomerPaymentsPage, [
      PATH,
      listed(invoice({ entries: [reminder] })),
    ]);
    expect(page.text()).toContain('The term of the first reminder ran up to and including');
    page.click('Payment or reminder for 2026-0001');
    expect(page.text('article')).toContain('Earlier reminder');
    expect(page.text('article')).toContain('We ask you to pay this amount now.');
  });

  it('proposes no reminder for a disputed invoice', async () => {
    const page = await render(CustomerPaymentsPage, [
      PATH,
      listed(invoice({ disputedSince: TODAY })),
    ]);
    page.click('Payment or reminder for 2026-0001');
    expect(page.text('[data-group=disputed]')).toContain('Flie proposes no reminder.');
    expect(page.root.querySelector('article')).toBeNull();
  });

  it('loads the invoices again when somebody changed the customer first', async () => {
    const page = await render(CustomerPaymentsPage, [PATH, listed(invoice())]);
    page.click('Payment or reminder for 2026-0001');
    page.fill('#customer-kind', 'business', 'change');
    const request = page.http.expectOne({ method: 'PUT', url: `${API}/invoices/i1/collection` });
    expect(request.request.body).toEqual({
      customerKind: 'business',
      disputedSince: null,
      version: 2,
    });
    request.flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(page.fixture);
    await page.answer(PATH, listed(invoice({ version: 3 })));
    expect(page.text('[role=alert]')).toContain('Somebody else changed this');
  });

  it('shows only a link to the choice while it is off', async () => {
    const page = await render(CustomerPaymentsPage, [PATH, { ...listed(), enabled: false }]);
    expect(page.text()).toContain('does not follow customers’ payments');
    expect(page.root.querySelector('a[href="/settings/choices"]')).not.toBeNull();
  });
});

describe('QuotationFollowUp', () => {
  const item = (over: Partial<FollowUp> = {}): FollowUp => ({
    revisionId: 'r1',
    quotationId: 'q1',
    projectLabel: 'House (demo)',
    title: 'Roof',
    number: 2,
    state: 'in-review',
    sentAt: `${shiftDays(TODAY, -14)}T10:00:00.000Z`,
    decidedAt: null,
    grossCents: 500_000,
    validUntil: null,
    askAgainOn: null,
    lostReason: null,
    version: 0,
    ...over,
  });

  it('sorts by the day to ask again and the last day of the price', () => {
    expect(groupOf(item(), TODAY)).toBe('waiting');
    expect(groupOf(item({ askAgainOn: TODAY }), TODAY)).toBe('ask');
    expect(groupOf(item({ askAgainOn: shiftDays(TODAY, 1) }), TODAY)).toBe('waiting');
    expect(groupOf(item({ validUntil: TODAY }), TODAY)).toBe('waiting');
    expect(groupOf(item({ validUntil: shiftDays(TODAY, -1) }), TODAY)).toBe('expired');
    const lost = item({ state: 'rejected' });
    expect(groupOf(lost, TODAY)).toBe('lost');
    expect(
      reasonCounts([lost, { ...lost, lostReason: 'price' }, { ...lost, lostReason: 'price' }]),
    ).toEqual([
      { reason: 'price', count: 2, grossCents: 1_000_000 },
      { reason: null, count: 1, grossCents: 500_000 },
    ]);
  });

  it('gives a question to copy and saves the next day to ask', async () => {
    const page = await render(QuotationFollowUp, [
      '/quotation-follow-ups',
      { followUps: [item({ askAgainOn: TODAY, validUntil: shiftDays(TODAY, -1), version: 1 })] },
    ]);
    expect(page.text('[data-group=ask]')).toContain('Roof');
    page.click('Follow up: Roof');
    expect(page.text('article')).toContain('our quotation “Roof”');
    expect(page.text('article')).toContain('The price held up to');
    page.click('In 14 days');
    page.click('Save');
    const request = page.http.expectOne({
      method: 'PUT',
      url: `${API}/quotation-revisions/r1/follow-up`,
    });
    expect(request.request.body).toEqual({
      validUntil: shiftDays(TODAY, -1),
      askAgainOn: shiftDays(TODAY, 14),
      lostReason: null,
      version: 1,
    });
    request.flush({});
    await settle(page.fixture);
    await page.answer('/quotation-follow-ups', { followUps: [] });
    expect(page.text()).toContain('No quotations waiting for an answer.');
  });

  it('counts how long a price holds from the day of sending, and what was lost', async () => {
    const page = await render(QuotationFollowUp, [
      '/quotation-follow-ups',
      { followUps: [item(), item({ revisionId: 'r2', state: 'rejected', lostReason: 'price' })] },
    ]);
    expect(page.text('[data-reasons]')).toBe('Price: 1 (€5,000.00)');
    page.click('Follow up: Roof');
    page.click('Price holds 30 days after sending');
    page.click('Save');
    const request = page.http.expectOne({
      method: 'PUT',
      url: `${API}/quotation-revisions/r1/follow-up`,
    });
    // Sent fourteen days ago; nothing else was filled in by itself.
    expect(request.request.body).toMatchObject({
      validUntil: shiftDays(TODAY, 16),
      askAgainOn: null,
    });
  });
});

describe('SupplierToPay', () => {
  const invoice = (over: Partial<PayableDocument> = {}): PayableDocument => ({
    id: 's1',
    kind: 'invoice',
    companyNumber: '0876543270',
    supplierName: 'Roofing Example',
    number: 'SYNTH-17',
    issuedOn: shiftDays(TODAY, -40),
    dueOn: shiftDays(TODAY, -1),
    projectId: null,
    netCents: 100_000,
    vatCents: 0,
    openCents: 100_000,
    approval: null,
    ...over,
  });
  const payment = (paymentId: string, leftCents: number, invoiceReference: string | null) => ({
    paymentId,
    companyNumber: '0876543270',
    paidOn: TODAY,
    invoiceReference,
    totalCents: leftCents,
    leftCents,
  });
  const all = (over: Partial<ToPay> = {}): ToPay => ({
    documents: [invoice()],
    settlements: [],
    payments: [],
    filed: [],
    truncated: false,
    ...over,
  });
  const checks = (outcome: string) => ({
    checks: [
      {
        id: 'c1',
        companyNumber: '0876543270',
        counterpartyName: 'Roofing Example',
        checkedAt: new Date().toISOString(),
        recordedAt: new Date().toISOString(),
        outcome,
      },
    ],
    counterparties: [],
    projects: [],
    staleAfterDays: 7,
    settingsVersion: 1,
  });

  it('sorts by due day, credit notes and settled documents apart', () => {
    const on = (days: number) => payGroup(invoice({ dueOn: shiftDays(TODAY, days) }), TODAY);
    expect([on(-1), on(0), on(7), on(8)]).toEqual(['overdue', 'week', 'week', 'later']);
    expect(payGroup(invoice({ dueOn: null }), TODAY)).toBe('no-day');
    expect(payGroup(invoice({ kind: 'credit-note' }), TODAY)).toBe('credit');
    expect(payGroup(invoice({ openCents: 0 }), TODAY)).toBe('settled');
  });

  it('keeps money the company holds back out of what is asked (BC68)', () => {
    const held = invoice({ heldCents: 5_000 });
    expect([heldBackOf(held), askedCents(held), proposedCents(held)]).toEqual([
      5_000, 95_000, 95_000,
    ]);
    expect(payGroup(held, TODAY)).toBe('overdue');
    expect(sourcesFor(held, all()).at(-1)).toMatchObject({ value: 'day', cents: 95_000 });
    const exact = all({ payments: [payment('p1', 100_000, null), payment('p2', 95_000, null)] });
    expect(sourcesFor(held, exact)[0]).toMatchObject({ value: 'payment:p2', cents: 95_000 });

    const left = invoice({ openCents: 5_000, heldCents: 5_000 });
    expect(payGroup(left, TODAY)).toBe('held');
    expect([askedCents(left), proposedCents(left)]).toEqual([0, 5_000]);
    // More held than open, as after a credit note, never gives a negative amount.
    expect(askedCents(invoice({ openCents: 3_000, heldCents: 5_000 }))).toBe(0);
    expect(payGroup(invoice({ openCents: 0, heldCents: 5_000 }), TODAY)).toBe('settled');
    expect(heldBackOf(invoice({ kind: 'credit-note', heldCents: 5_000 }))).toBe(0);
  });

  it('warns on the list about a company with an open bankruptcy file (BC77)', async () => {
    const list = all({
      documents: [
        invoice(),
        invoice({ id: 's2', number: 'SYNTH-18', kind: 'credit-note' }),
        invoice({ id: 's3', number: 'SYNTH-19', openCents: 0 }),
        invoice({ id: 's4', number: 'SYNTH-20', companyNumber: '0202239951' }),
      ],
    });
    const answers: [string, object][] = [
      ['/withholding-checks', checks('clear')],
      ['/supplier-invoices-to-pay', list],
    ];
    const parties = [
      { companyNumber: '0876543270', partyName: 'Roofing Example', judgmentOn: '2026-12-01' },
    ];
    const page = await render(
      SupplierToPay,
      ['/bankruptcy-files/parties', { parties }],
      ...answers,
    );
    expect(page.root.querySelectorAll('[data-bankruptcy-warning]')).toHaveLength(2);
    expect(page.text('[data-invoice=SYNTH-17]')).toContain('which account to pay to');
    // The supplier owes a credit note: that is claimed from the trustee.
    expect(page.text('[data-invoice=SYNTH-18]')).toContain('enter your claim');
  });

  it('says on both payment pages what is held back and leaves it out of the amounts', async () => {
    const list = all({
      documents: [
        invoice({ heldCents: 5_000 }),
        invoice({ id: 's2', number: 'SYNTH-18', openCents: 5_000, heldCents: 5_000 }),
        invoice({ id: 's3', number: 'SYNTH-19' }),
      ],
    });
    const answers: [string, object][] = [
      ['/withholding-checks', checks('clear')],
      ['/supplier-invoices-to-pay', list],
    ];
    const page = await render(SupplierToPay, ...answers);
    expect(page.root.querySelectorAll('[data-held-back]')).toHaveLength(2);
    expect(page.text('[data-invoice=SYNTH-17]')).toContain('You hold back €50.00 of this');
    expect(page.text('[data-group=overdue] .amount')).toContain('€1,950.00');
    expect(page.text('[data-group=held]')).toContain('SYNTH-18');
    expect(page.text('[data-group=held] .amount')).toContain('€50.00');
    TestBed.resetTestingModule();

    const file = await render(PaymentFilePage, ...answers, ...own(PaymentFilePage));
    expect(file.root.querySelectorAll('[data-held-back]')).toHaveLength(2);
    for (const box of file.root.querySelectorAll<HTMLInputElement>('li input[type=checkbox]'))
      box.click();
    await settle(file.fixture);
    const amounts = [...file.root.querySelectorAll<HTMLInputElement>('[id^="field-amount-"]')];
    expect(amounts.map(({ value }) => value)).toEqual(['950.00', '50.00', '1000.00']);
  });

  it('offers the payment that names the invoice first, and never another company’s', () => {
    const payments = [
      payment('p1', 500, null),
      payment('p2', 100_000, null),
      payment('p3', 200_000, 'invoice synth 17'),
      { ...payment('p4', 100_000, 'SYNTH-17'), companyNumber: '0102030439' },
    ];
    const note = invoice({ id: 's2', kind: 'credit-note', openCents: 30_000 });
    expect(
      sourcesFor(invoice(), all({ documents: [invoice(), note], payments })).map(
        ({ value, cents }) => [value, cents],
      ),
    ).toEqual([
      ['payment:p3', 100_000],
      ['payment:p2', 100_000],
      ['payment:p1', 500],
      ['credit:s2', 30_000],
      ['day', 100_000],
    ]);
  });

  /** The payment file also asks for the company's own details. */
  const own = (page: Type<unknown>): [string, object][] =>
    page === PaymentFilePage ? [['/invoices', { invoices: [], settings: null }]] : [];

  it('says on both payment pages that a credit note of the supplier is still to set off', async () => {
    const note = (id: string, over: Partial<PayableDocument> = {}) =>
      invoice({ id, kind: 'credit-note', number: id, openCents: 30_000, ...over });
    const list = all({
      documents: [
        invoice(),
        invoice({ id: 's9', number: 'SETTLED', openCents: 0 }),
        note('CN-1'),
        note('CN-USED', { openCents: 0 }),
        note('CN-OTHER', { companyNumber: '0102030439' }),
      ],
    });
    const pages: readonly Type<unknown>[] = [SupplierToPay, PaymentFilePage];
    for (const page of pages) {
      const { root } = await render(
        page,
        ['/withholding-checks', checks('clear')],
        ['/supplier-invoices-to-pay', list],
        ...own(page),
      );
      const lines = [...root.querySelectorAll('[data-open-credit]')].map(
        (line) => line.textContent,
      );
      expect(lines).toHaveLength(1);
      expect(lines[0]).toContain('Credit note CN-1 of this supplier still has €300.00 to set off');
      TestBed.resetTestingModule();
    }
  });

  it('says on both payment pages that an invoice looks like a worker’s receipt (BC14)', async () => {
    const match = {
      invoiceId: invoice().id,
      receiptId: 'r1',
      spentOn: TODAY,
      amountCents: 12_345,
      repaidOn: null,
    };
    const listed = all({
      receipts: [
        match,
        { ...match, receiptId: 'r2', repaidOn: TODAY },
        { ...match, receiptId: 'r3', invoiceId: 'another' },
      ],
    });
    const pages: readonly Type<unknown>[] = [SupplierToPay, PaymentFilePage];
    for (const component of pages) {
      const page = await render(
        component,
        ['/withholding-checks', checks('clear')],
        ['/supplier-invoices-to-pay', listed],
        ...own(component),
      );
      const notes = [...page.root.querySelectorAll('[data-receipt-match]')].map(
        ({ textContent }) => textContent,
      );
      expect(notes).toHaveLength(2);
      expect(notes[0]).toContain('123.45');
      expect(notes[0]).not.toContain('paid back');
      expect(notes[1]).toContain('paid back');
      expect(notes.join()).not.toContain('{');
      TestBed.resetTestingModule();
    }
  });

  it('names the company’s own period beside a check that is too old', async () => {
    const old = checks('obligation');
    const page = await render(
      SupplierToPay,
      [
        '/withholding-checks',
        {
          ...old,
          checks: old.checks.map((check) => ({
            ...check,
            checkedAt: new Date(Date.now() - 20 * 86_400_000).toISOString(),
          })),
        },
      ],
      ['/supplier-invoices-to-pay', all({})],
    );
    const line = page.root.querySelector('[data-advice=stale]')?.textContent;
    expect(line).toContain('7');
    expect(line).not.toContain('{');
  });

  it('shows the check beside an open invoice and links the payment that settled it', async () => {
    const page = await render(
      SupplierToPay,
      ['/withholding-checks', checks('obligation')],
      ['/supplier-invoices-to-pay', all({ payments: [payment('p1', 65_000, 'SYNTH-17')] })],
    );
    expect(page.root.querySelector('[data-advice=obligation]')).not.toBeNull();
    page.click('SYNTH-17 was paid');
    page.click('Link');
    const request = page.http.expectOne({
      method: 'POST',
      url: `${API}/supplier-invoices/s1/settlements`,
    });
    expect(request.request.body).toMatchObject({
      paymentId: 'p1',
      creditNoteId: null,
      paidOn: null,
      amountCents: 65_000,
    });
    request.flush({ reason: 'over-payment' }, { status: 422, statusText: 'Unprocessable' });
    await settle(page.fixture);
    expect(page.text('[role=alert]')).toContain('more than is left of that payment');
  });

  it('records that the supplier paid a credit note back', async () => {
    const note = invoice({ id: 's2', kind: 'credit-note', number: 'CN-1', openCents: 30_000 });
    const page = await render(
      SupplierToPay,
      ['/withholding-checks', checks('clear')],
      [
        '/supplier-invoices-to-pay',
        all({ documents: [note], payments: [payment('p1', 30_000, 'CN-1')] }),
      ],
    );
    page.click('The supplier paid back credit note CN-1');
    // Only a day and an amount: a payment of the company does not settle a credit note.
    expect(page.root.querySelector('#settle-source')).toBeNull();
    page.click('Record');
    const request = page.http.expectOne({
      method: 'POST',
      url: `${API}/supplier-invoices/s2/settlements`,
    });
    expect(request.request.body).toMatchObject({
      paymentId: null,
      creditNoteId: null,
      paidOn: TODAY,
      amountCents: 30_000,
    });
  });
});

describe('Bankruptcies', () => {
  const file = (over: Partial<BankruptcyFile> = {}): BankruptcyFile => ({
    id: 'b1',
    partyKind: 'customer',
    partyName: 'Customer Example',
    companyNumber: null,
    judgmentOn: shiftDays(TODAY, -40),
    claimBy: shiftDays(TODAY, -5),
    court: null,
    trustee: 'Trustee Example',
    enteredOn: null,
    reference: null,
    closedOn: null,
    lines: [{ kind: 'work', invoiceId: null, description: 'Roof', amountCents: 5_000 }],
    version: 1,
    ...over,
  });
  const listed = (...files: BankruptcyFile[]) => ({ enabled: true, years: 7, files });
  const off = { enabled: false, years: 7, invoices: [], truncated: false };

  it('finds the file by number, and by name when one of both has none', () => {
    const open = { companyNumber: '0876543270', partyName: 'Shop Example', judgmentOn: TODAY };
    const nameOnly = { ...open, companyNumber: null, partyName: 'Baker  Example' };
    const files = [open, nameOnly];
    const find = (companyNumber: string | null, name: string) =>
      bankruptcyOf({ companyNumber, name }, files);
    expect(find('BE 0876.543.270', 'Another name')).toBe(open);
    // The same name under another number is another company.
    expect(find('0102030439', 'Shop Example')).toBeNull();
    expect(find(null, 'shop example')).toBe(open);
    expect(find('0102030439', 'baker example ')).toBe(nameOnly);
    expect(find('NL000000000B00', 'Baker Example')).toBe(nameOnly);
    expect(find(null, '')).toBeNull();
  });

  it.each([
    ['pay', 'Ask the trustee which account to pay to'],
    ['collect', 'Write to the trustee and enter your claim'],
  ])('warns before a payment or a reminder: %s', async (side, expected) => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const url = `${API}/bankruptcy-files/parties`;
    const fixture = TestBed.createComponent(BankruptcyWarning);
    const words = (): string => (fixture.nativeElement as HTMLElement).textContent;
    fixture.componentRef.setInput('side', side);
    fixture.componentRef.setInput('companyNumber', null);
    fixture.detectChanges();
    http.expectNone(url);
    const party = { companyNumber: '0876543270', partyName: 'Shop Example', judgmentOn: TODAY };
    fixture.componentRef.setInput('companyNumber', '0876543270');
    await settle(fixture);
    http.expectOne(url).flush({ parties: [party] });
    await settle(fixture);
    expect(words()).toContain(expected);
    // A name typed beside the number asks nothing again; another company does.
    fixture.componentRef.setInput('name', 'Shop');
    await settle(fixture);
    http.expectNone(url);
    fixture.componentRef.setInput('companyNumber', '0102030439');
    await settle(fixture);
    http.expectOne(url).flush({}, { status: 503, statusText: 'Unavailable' });
    await settle(fixture);
    expect(words()).toContain('could not check');
  });

  it('knows where a claim stands and when a late one ends', () => {
    const on = (days: number) => claimState(file({ claimBy: shiftDays(TODAY, days) }), TODAY);
    expect([on(-1), on(0), on(30), on(31)]).toEqual(['passed', 'soon', 'soon', 'open']);
    expect(claimState(file({ claimBy: null }), TODAY)).toBe('no-day');
    expect(claimState(file({ enteredOn: TODAY }), TODAY)).toBe('entered');
    expect(claimState(file({ enteredOn: TODAY, closedOn: TODAY }), TODAY)).toBe('closed');
    expect([lateUntil('2026-12-14'), lateUntil('2028-02-29')]).toEqual([
      '2027-12-14',
      '2029-02-28',
    ]);
    expect(
      claimTotal([
        ...file().lines,
        { kind: 'other', invoiceId: null, description: 'Door', amountCents: null },
      ]),
    ).toEqual({
      cents: 5_000,
      without: 1,
    });
  });

  it('warns once the last day has passed, and prints the list for the claim', async () => {
    const page = await render(
      Bankruptcies,
      ['/bankruptcy-files', listed(file())],
      ['/customer-payments', off],
      ['/invoices', { invoices: [], taxCodes: [], settings: null }],
    );
    expect(page.text('[data-file]')).toContain('A late claim shares only in what was not paid out');
    page.click('List for the claim: Customer Example');
    expect(page.text('article')).toContain('Trustee and address: Trustee Example');
    expect(page.text('article')).toContain('Work not invoiced: Roof, €50.00');
  });

  it('starts a file with what is still open on the customer’s invoices', async () => {
    const invoice = {
      id: 'i1',
      number: '2026-0001',
      billToName: 'Customer  example',
      grossCents: 100_000,
      creditedCents: 0,
      entries: [{ id: 'e1', kind: 'payment', amountCents: 40_000 }],
    };
    const page = await render(
      Bankruptcies,
      ['/bankruptcy-files', listed()],
      ['/customer-payments', { ...off, enabled: true, invoices: [invoice] }],
    );
    page.fill('#file-name', 'Customer Example');
    page.fill('#file-judgmentOn', shiftDays(TODAY, -3));
    page.click('Add this customer’s invoices (1)');
    page.click('Save');
    const request = page.http.expectOne({ method: 'POST', url: `${API}/bankruptcy-files` });
    expect(request.request.body).toMatchObject({
      partyKind: 'customer',
      partyName: 'Customer Example',
      claimBy: null,
      lines: [
        {
          kind: 'invoice',
          invoiceId: 'i1',
          description: 'Invoice 2026-0001',
          amountCents: 60_000,
        },
      ],
    });
    request.flush({});
    await settle(page.fixture);
    await page.answer('/bankruptcy-files', listed(file()));
  });

  it('loads a file again when somebody changed it first', async () => {
    const page = await render(
      Bankruptcies,
      ['/bankruptcy-files', listed(file())],
      ['/customer-payments', off],
      ['/invoices', { invoices: [], taxCodes: [], settings: null }],
    );
    page.click('Change: Customer Example');
    page.click('Save');
    page.http
      .expectOne({ method: 'PUT', url: `${API}/bankruptcy-files/b1` })
      .flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(page.fixture);
    await page.answer('/bankruptcy-files', listed(file({ trustee: 'Another', version: 2 })));
    expect(page.text('[role=alert]')).toContain('It is loaded again.');
    expect(page.root.querySelector<HTMLInputElement>('#file-trustee')?.value).toBe('Another');
  });
});

describe('OfficeReminder', () => {
  it('counts what is late and names the first day to enter a claim', async () => {
    const page = await render(OfficeReminder, [
      '/office-reminders',
      {
        lateInvoices: 1,
        overpaidInvoices: 1,
        quotationsToAsk: 2,
        supplierInvoicesDue: 0,
        claimDays: [shiftDays(TODAY, -1)],
        inspectionDay: shiftDays(TODAY, 2),
      },
    ]);
    expect([...page.root.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      '/invoices/bankruptcies',
      '/inspection-visits',
      '/invoices/payments',
      '/invoices/payments',
      '/quotations/follow-up',
    ]);
    expect(page.text()).toContain('1 customer’s invoice was paid too much');
    expect(page.text()).toContain('1 customer invoice is late');
    expect(page.text()).toContain('the last day for your claim was');
    expect(page.text()).toContain('Inspection: something is due by');
  });

  it('names the last day to answer a claim, and the maintenance to plan (BC82, BC57)', async () => {
    const none = { lateInvoices: 0, quotationsToAsk: 0, supplierInvoicesDue: 0, claimDays: [] };
    const boiler = (id: string, buildYear: number) => ({
      id,
      worksiteId: 'site-1',
      kind: 'boiler',
      label: id,
      fuel: 'gas',
      powerWatts: 24_000,
      buildYear,
      endedOn: null,
      visits: [{ id: `${id}-v`, kind: 'full-service', doneOn: shiftDays(TODAY, -900) }],
    });
    const page = await render(
      OfficeReminder,
      [
        '/office-reminders',
        {
          ...none,
          inspectionDay: null,
          undeclaredHolds: [shiftDays(TODAY, -40)],
          undeclaredWageClaims: [shiftDays(TODAY, -2), shiftDays(TODAY, -40)],
          wageClaimsToPass: 2,
          maintainedAppliances: 2,
        },
      ],
      [
        '/maintained-appliances',
        { enabled: true, appliances: [boiler('a', 2020), boiler('b', 2020)] },
      ],
      ['/worksites', { worksites: [{ id: 'site-1', region: 'flanders' }] }],
    );
    expect(page.text()).toContain('declare what you owe after a creditor’s claim was');
    expect(page.root.querySelector('a[href="/payment-holds"]')).not.toBeNull();
    expect(page.text()).toContain('after a claim on a worker’s wage was');
    expect(page.text()).toContain('2 claims on a wage to pass to the payroll office');
    expect(page.root.querySelectorAll('a[href="/payroll/wage-claims"]')).toHaveLength(2);
    expect(page.text()).toContain('Maintenance: 2 jobs to do, the first by');
    expect(page.root.querySelector('a[href="/maintenance"]')).not.toBeNull();
  });

  it('counts receipts to pay back and names a starter’s next category date (BC14, BC35)', async () => {
    const none = { lateInvoices: 0, quotationsToAsk: 0, supplierInvoicesDue: 0, claimDays: [] };
    const category = (workerId: string, startsOn: string) => ({
      id: workerId,
      workerId,
      category: 'I',
      crewLeader: false,
      startsOn,
    });
    const page = await render(
      OfficeReminder,
      [
        '/office-reminders',
        { ...none, inspectionDay: null, receiptsToRepay: 2, starters: 3, inboxUnread: 1 },
      ],
      [
        '/payroll/wage-categories',
        {
          categories: [
            category('soon', shiftDays(TODAY, -265)),
            category('later', shiftDays(TODAY, -30)),
            category('left', shiftDays(TODAY, -265)),
          ],
        },
      ],
      [
        '/workers',
        {
          workers: ['soon', 'later', 'left'].map((id) => ({
            id,
            active: id !== 'left',
            erased: false,
          })),
        },
      ],
    );
    expect(page.root.querySelector('a[href="/expense-receipts"]')?.textContent).toContain(
      '2 approved receipts without a recorded repayment',
    );
    expect(
      page.root.querySelector('a[href="/withholding-checks/supplier-invoices"]')?.textContent,
    ).toContain('Nobody has looked for a week at the invoices waiting at the Peppol provider');
    expect(page.root.querySelector('a[href="/payroll/wage-categories"]')?.textContent).toContain(
      '1 date about a worker’s wage category, if they are starting out in the trade:',
    );
  });

  it('gives a supervisor the lines of their own sites (BC52, BC84)', async () => {
    const page = await render(SitePaperworkReminder, [
      '/site-reminders',
      {
        wasteReceipts: [{ worksiteId: 's1', worksiteLabel: 'Harbour Lane', count: 2 }],
        wasteRegister: [],
        pollution: [{ worksiteId: 's2', worksiteLabel: 'Mill Street', happenedOn: TODAY }],
        lateSnags: [{ worksiteId: 's3', worksiteLabel: 'Quay', count: 3 }],
      },
    ]);
    expect([...page.root.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      '/sites/s2/pollution',
      '/sites/s1',
      '/sites/s3',
    ]);
    expect(page.text()).toContain('Quay: 3 open snags whose last day has passed');
    expect(page.text()).toContain('Harbour Lane: 2 waste removals without a receipt recorded');
  });

  it('says when the plan asks for more toilets on a site (BC80)', async () => {
    const site = (id: string, workers: number) => ({
      worksiteId: id,
      worksiteLabel: `Site ${id}`,
      others: 6,
      planned: [
        { date: TODAY, workers: 4 },
        { date: shiftDays(TODAY, 3), workers },
      ],
    });
    const page = await render(OfficeReminder, [
      '/office-reminders',
      {
        lateInvoices: 0,
        quotationsToAsk: 0,
        supplierInvoicesDue: 0,
        claimDays: [],
        inspectionDay: null,
        // 10 people today: 1 toilet and 1 urinal; 11 need a second urinal.
        plannedSites: [site('a', 5), site('b', 4)],
      },
    ]);
    expect(page.text()).toContain('Site a: 11 people planned together on');
    expect(page.text()).toContain('toilets 1, urinals 2');
    expect(page.root.querySelector('a[href="/sites/a/facilities"]')).not.toBeNull();
    expect(page.text()).not.toContain('Site b');
  });

  it('asks who files the return for pumped water (BC88)', async () => {
    const page = await render(OfficeReminder, [
      '/office-reminders',
      {
        lateInvoices: 0,
        quotationsToAsk: 0,
        supplierInvoicesDue: 0,
        claimDays: [],
        inspectionDay: null,
        pumpingReturns: 1,
        publicLetters: 2,
        publicAdvances: 1,
        preventionDue: 1,
        serviceVisit: 1,
        ownAgreements: 2,
      },
    ]);
    expect(page.root.querySelector('a[href="/pumping-years"]')).not.toBeNull();
    expect(page.root.querySelector('a[href="/sites"]')).not.toBeNull();
    expect(page.text()).toContain('before 15 March');
    // Letters on public works (BC43).
    expect(page.text()).toContain('2 letters on public works contracts must go out soon');
    // An advance that did not come (BC81).
    expect(page.text()).toContain('1 advance on a public contract was asked for');
    // The next visit of the external prevention service (BC107).
    expect(
      page.root.querySelector('a[href="/settings/prevention-service"]')?.textContent,
    ).toContain('has to visit your company soon');
    // Agreements the company added itself (BC30).
    expect(page.root.querySelector('a[href="/settings/agreements"]')?.textContent).toContain(
      '2 collective agreements your company added',
    );
    // A prevention plan that ends (BC37).
    expect(page.root.querySelector('a[href="/settings/prevention"]')?.textContent).toContain(
      '1 prevention plan',
    );
  });

  it('lists the paperwork that is still open, with the first day to answer (ADR 0171)', async () => {
    const page = await render(OfficeReminder, [
      '/office-reminders',
      {
        lateInvoices: 0,
        quotationsToAsk: 0,
        supplierInvoicesDue: 0,
        claimDays: [],
        inspectionDay: null,
        wasteReceipts: Array.from({ length: 7 }, (_, index) => ({
          worksiteId: `s${String(index)}`,
          worksiteLabel: `Site ${String(index)}`,
          count: index === 0 ? 2 : 1,
        })),
        wasteRegister: [{ worksiteId: 's0', worksiteLabel: 'Site 0', count: 3 }],
        privacyRequests: [
          { receivedOn: TODAY, extended: false },
          { receivedOn: '2026-01-31', extended: false },
        ],
        privacyIncidents: [new Date().toISOString()],
        privacySettingsChanged: true,
        agreementsMissing: 1,
        termsPassed: 1,
        contractDates: 1,
        productsToComplete: 2,
        trainingsEnding: 1,
        certificatesEnding: 2,
        assessmentsToReview: [{ worksiteId: 's8', worksiteLabel: 'Site 8', count: 1 }],
        pollution: [{ worksiteId: 's9', worksiteLabel: 'Site 9', happenedOn: '2026-01-31' }],
        invoicesNotSent: 1,
        asbestosNotices: [
          { workOrderId: 'w1', title: 'Boiler', plannedOn: '2026-01-31', moved: false },
          { workOrderId: 'w2', title: 'Roof', plannedOn: '2099-01-31', moved: false },
          { workOrderId: 'w3', title: 'Shed', plannedOn: '2099-02-01', moved: true },
          ...['w4', 'w5', 'w6'].map((workOrderId) => ({
            workOrderId,
            title: workOrderId,
            plannedOn: '2099-02-02',
            moved: false,
          })),
        ],
        asbestosTrainings: 2,
      },
    ]);
    expect([...page.root.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      '/sites/s9/pollution',
      '/invoices',
      '/settings/privacy-log',
      '/settings/privacy-log',
      '/settings/privacy-papers',
      '/settings/privacy-papers',
      '/shortcomings',
      '/quotations',
      ...['w1', 'w2', 'w3', 'w4', 'w5'].map((id) => `/work-orders/${id}/asbestos`),
      '/sites',
      '/dossier',
      '/dossier',
      '/dossier',
      '/hazardous-products',
      '/sites/s8',
      ...[0, 1, 2, 3, 4].map((index) => `/sites/s${String(index)}`),
      '/sites',
      '/sites/s0',
    ]);
    const text = page.text();
    expect(text).toContain('Site 0: 3 waste removals of an earlier month with empty columns');
    expect(text).toContain('Data incident: decide by');
    expect(text).toContain('the last day to answer was');
    expect(text).toContain('Feb');
    expect(text).toContain('1 term you gave');
    expect(text).toContain('1 party handles personal data for you without an agreement noted');
    expect(text).toContain(
      '“Boiler” on 31 Jan 2026: no notice recorded, and its last day was 16 Jan',
    );
    expect(text).toContain('“Roof” on 31 Jan 2099: tell the labour inspectorate by 16 Jan 2099');
    expect(text).toContain('“Shed” is now on 1 Feb 2099');
    expect(text).toContain('1 more asbestos removals with an open notice');
    expect(text).toContain('2 workers whose asbestos training ends soon');
    expect(text).toContain('1 worker whose diisocyanate training ends soon');
    expect(text).toContain('Site 9: pollution we caused on 31 Jan 2026');
    expect(text).toContain('1 invoice was refused by the Peppol provider');
    expect(text).toContain('Site 8: 1 risk assessment to look at again');
    expect(text).toContain('2 other safety certificates of workers end soon');
    expect(text).toContain('2 hazardous products in use without a safety data sheet');
    expect(text).toContain('Site 0: 2 waste removals without a receipt');
    expect(text).toContain('Site 1: 1 waste removal without a receipt');
    expect(text).toContain('on other sites: 2');
  });

  it('shows nothing when there is nothing to do', async () => {
    const page = await render(OfficeReminder, [
      '/office-reminders',
      {
        lateInvoices: 0,
        quotationsToAsk: 0,
        supplierInvoicesDue: 0,
        claimDays: [],
        inspectionDay: null,
      },
    ]);
    expect(page.root.querySelector('[data-office-reminder]')).toBeNull();
  });
});
