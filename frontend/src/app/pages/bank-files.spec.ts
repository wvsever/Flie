import { TestBed } from '@angular/core/testing';
import type { ExpenseReceipt } from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { API, render } from '../testing/office-page';
import { settle } from '../testing/settle';
import { codaFile, codaMovement, csvFile } from '../testing/synthetic-bank-file';
import { syntheticUbl } from '../testing/synthetic-ubl';
import { BankFilePage } from './bank-file';
import { CustomerPaymentsPage } from './customer-payments';
import type { CollectedInvoice } from './customer-payment-rules';
import { PaymentFilePage } from './payment-file';
import { SOME_RECEIPTS_MAX, someReceipts } from './receipt-bank-rules';
import { SupplierBankFile } from './supplier-bank-file';
import { supplierBankInvoices } from './supplier-bank-file-rules';
import type { PayableDocument, ToPay } from './supplier-to-pay-rules';

// BC66 and BC70 (ADRs 0177 to 0179). Every party, number and amount is invented.
const TODAY = localToday('Europe/Brussels');
const invoice = (over: Partial<CollectedInvoice> = {}): CollectedInvoice => ({
  id: 'i1',
  number: '2026-0001',
  projectLabel: 'House (synthetic)',
  billToName: 'Customer Example',
  billToAddress: 'Example Street 1',
  billToVatNumber: null,
  customerReference: null,
  issuedOn: '2026-08-01',
  dueOn: '2026-08-31',
  grossCents: 100_000,
  creditedCents: 0,
  heldCents: 0,
  sellerName: 'Company Example',
  sellerAddress: 'Example Street 2',
  sellerVatNumber: null,
  sellerBankAccount: null,
  customerKind: 'business',
  disputedSince: null,
  version: 0,
  entries: [],
  ...over,
});
const listed = (...invoices: CollectedInvoice[]) => ({
  enabled: true,
  years: 7,
  truncated: false,
  invoices,
});

/** Gives a file input its files, as a person who chose them. */
async function chooseFiles(
  page: { readonly root: HTMLElement; readonly fixture: Parameters<typeof settle>[0] },
  id: string,
  ...contents: string[]
): Promise<void> {
  const input = page.root.querySelector<HTMLInputElement>(id);
  if (input === null) throw new Error(id);
  const files = contents.map((content, index) => new File([content], `${String(index)}.xml`));
  Object.defineProperty(input, 'files', { value: files, configurable: true });
  input.dispatchEvent(new Event('change'));
  // Reading a file and naming its payments take turns of their own.
  await new Promise((resolve) => setTimeout(resolve, 20));
  await settle(page.fixture);
}

describe('interest and costs on a late invoice', () => {
  const open = async (over: Partial<CollectedInvoice> = {}, rates: object[] = []) => {
    const page = await render(CustomerPaymentsPage, ['/customer-payments', listed(invoice(over))]);
    page.click('Payment or reminder for 2026-0001');
    page.click('Work out interest and costs');
    await page.answer('/interest-rates', { rates });
    return page;
  };

  it('shows each line and writes the letter, and sends nothing', async () => {
    const page = await open({ dueOn: null });
    expect(page.text('[data-claim-state]')).toContain('Type the last day to pay.');
    page.fill('#field-claim-day', shiftDays(TODAY, -1));
    // One day, at the rate of the period today is in when this version knows it.
    if (TODAY < '2027-01-01') {
      expect(page.text('[data-interest]')).toContain('Interest at 10.5% on €1,000.00');
      expect(page.text('[data-costs]')).toContain('€40.00');
      expect(page.text('flie-late-claim article')).toContain('Late payment of invoice 2026-0001');
      await page.answer('/letter-mails?kind=late-claim&subjectId=i1', {
        enabled: true,
        from: 'office@example.invalid',
        suggested: 'ann@example.invalid',
        mails: [],
      });
      page.click('Send this letter by e-mail');
      const text = page.root.querySelector<HTMLTextAreaElement>('#late-claim-text')?.value ?? '';
      expect(text).toContain('Interest at 10.5%');
    }
    // The page only asks whether letters can be e-mailed (ADR 0190), and about a bankruptcy.
    await page.answer('/bankruptcy-files/parties', { parties: [] });
    page.http.expectOne({
      method: 'GET',
      url: '/api/v1/letter-mails?kind=payment-reminder&subjectId=i1',
    });
    page.http.verify();
  });

  it('asks once for a rate that nobody knows yet, and stores it', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-02T12:00:00Z') });
    try {
      const page = await open({ dueOn: '2026-12-31', issuedOn: '2026-12-01' });
      expect(page.text()).toContain('from 1 Jan 2027 yet');
      expect(page.root.querySelector('flie-late-claim article')).toBeNull();
      page.fill('[id^=field-rate-commercial]', '9,9');
      page.click('Save the rate');
      const request = page.http.expectOne({ method: 'PUT', url: `${API}/interest-rates` });
      const rate = { kind: 'commercial', startsOn: '2027-01-01', rateBp: 990 };
      expect(request.request.body).toEqual(rate);
      request.flush({ rates: [rate] });
      await settle(page.fixture);
      expect(page.text('[data-interest]')).toContain('9.9%');
    } finally {
      vi.useRealTimers();
    }
  });

  it('asks nothing of a private person without a reminder', async () => {
    const page = await open({ customerKind: 'consumer' });
    page.fill('#field-claim-rate', '8');
    expect(page.text('[data-claim-state]')).toContain('Send a first, free reminder');
    page.fill('#field-claim-rate', 'eight');
    expect(page.text('flie-late-claim [role=alert]')).toContain('Type an amount or a percentage');
  });
});

const payable = (over: Partial<PayableDocument> = {}): PayableDocument => ({
  id: 's1',
  kind: 'invoice',
  companyNumber: '0876543270',
  supplierName: 'Roofing Example (synthetic)',
  number: 'SYNTH-UBL-1',
  issuedOn: shiftDays(TODAY, -40),
  dueOn: shiftDays(TODAY, -1),
  projectId: null,
  netCents: 100_000,
  vatCents: 21_000,
  openCents: 121_000,
  approval: null,
  ...over,
});
const toPay = (over: Partial<ToPay> = {}): ToPay => ({
  documents: [payable()],
  settlements: [],
  payments: [],
  filed: [],
  truncated: false,
  ...over,
});

describe('BankFilePage', () => {
  const statement = codaFile([
    codaMovement({ cents: 100_000, payer: 'Customer Example', text: 'Invoice 2026-0001' }),
    codaMovement({ sequence: 2, cents: 2_500, payer: 'Somebody Else' }),
  ]);

  const open = (
    list: object,
    suppliers: ToPay = toPay({ documents: [] }),
    parties: readonly object[] = [],
  ) =>
    render(
      BankFilePage,
      ['/customer-payments', list],
      ['/supplier-invoices-to-pay', suppliers],
      ['/bankruptcy-files/parties', { parties }],
    );

  it('warns of money that came in once a customer was bankrupt', async () => {
    const party = (judgmentOn: string) => [
      { partyName: 'Customer Example', companyNumber: null, judgmentOn },
    ];
    const page = await open(listed(invoice()), undefined, party('2026-12-01'));
    await chooseFiles(page, '#bank-file', statement);
    const text = page.text('[data-bankruptcy-warning]');
    expect(text).toContain('a judgment of 1 Dec 2026, and this money came in');
    expect(text).toContain('does not change by itself');
    // It blocks nothing, and stands only with the payment of that customer.
    expect(page.button('Record the payment').disabled).toBe(false);
    expect(page.root.querySelectorAll('[data-bankruptcy-warning]')).toHaveLength(1);
    TestBed.resetTestingModule();

    const before = await open(listed(invoice()), undefined, party('2026-12-02'));
    await chooseFiles(before, '#bank-file', statement);
    expect(before.root.querySelector('#field-amount-0')).not.toBeNull();
    expect(before.root.querySelector('[data-bankruptcy-warning]')).toBeNull();
  });

  it('asks which column is what in a CSV file, and shows the payments after that', async () => {
    const page = await open(listed(invoice()));
    await chooseFiles(
      page,
      '#bank-file',
      csvFile([
        ['01/12/2026', '1.000,00', 'Customer Example', 'BE00000000000000', 'Invoice 2026-0001'],
        ['02/12/2026', '-25,00', 'Shop Example', 'BE00000000000000', ''],
      ]),
    );
    const column = (field: string): string =>
      page.root.querySelector<HTMLSelectElement>(`#field-column-${field}`)?.value ?? 'none';
    expect(['day', 'amount', 'payer', 'text', 'status'].map(column)).toEqual([
      '0',
      '1',
      '2',
      '4',
      '',
    ]);
    expect(page.text('[data-csv-preview]')).toContain('1 Dec 2026 · €1,000.00 · Customer Example');
    expect(page.text('[data-csv-preview]')).not.toContain('no negative amounts');
    expect(page.text()).not.toContain('BE0000');
    expect(page.root.querySelector('[data-payment]')).toBeNull();

    page.fill('#field-column-day', '4', 'change');
    expect(page.text('[data-csv-preview]')).toContain('cannot read “Invoice 2026-0001” as a day');
    expect(page.button('The columns are right').disabled).toBe(true);
    page.fill('#field-column-day', '0', 'change');
    page.click('The columns are right');
    await new Promise((resolve) => setTimeout(resolve, 20));
    await settle(page.fixture);
    expect(page.root.querySelector('flie-bank-csv-columns')).toBeNull();
    expect(page.text('[data-payment]')).toContain('The message names this invoice.');
    page.http.verify();
  });

  it('proposes the invoice, records what the office confirms and never sends the file', async () => {
    const page = await open(listed(invoice()));
    await chooseFiles(page, '#bank-file', statement);
    expect(page.text()).toContain('Payments in the file: 2. Fully recorded: 0.');
    expect(page.text('[data-payment]')).toContain('The message names this invoice.');
    expect(page.root.querySelector<HTMLSelectElement>('#field-invoice-1')?.value).toBe('');
    page.http.verify();

    page.fill('#field-amount-0', '1000,01');
    expect(page.button('Record the payment').disabled).toBe(true);
    page.fill('#field-amount-0', '1000');
    page.click('Record the payment');
    const request = page.http.expectOne({
      method: 'POST',
      url: `${API}/invoices/i1/payment-entries`,
    });
    const body = request.request.body as { id: string };
    expect(body).toEqual({
      id: body.id,
      kind: 'payment',
      happenedOn: '2026-12-01',
      amountCents: 100_000,
      channel: null,
    });
    request.flush({});
    await settle(page.fixture);
    const entry = { ...body, kind: 'payment', happenedOn: '2026-12-01', channel: null } as const;
    await page.answer(
      '/customer-payments',
      listed(invoice({ entries: [{ ...entry, amountCents: 100_000 }] })),
    );
    await page.answer('/supplier-invoices-to-pay', toPay({ documents: [] }));
    expect(page.text('[data-recorded]')).toContain('€1,000.00 recorded on 2026-0001');
    expect(page.text()).toContain('Fully recorded: 1.');
  });

  it('finds the credit note that a supplier paid back, and closes it', async () => {
    const note = payable({
      id: 'n1',
      kind: 'credit-note',
      number: 'CN-1001',
      netCents: 30_000,
      vatCents: 0,
      openCents: 30_000,
    });
    const page = await open(listed(invoice()), toPay({ documents: [note, payable()] }));
    const labels = (): string[] =>
      [...page.root.querySelectorAll('#field-invoice-0 option')].map(({ textContent }) =>
        textContent.trim(),
      );
    await chooseFiles(
      page,
      '#bank-file',
      codaFile([
        codaMovement({
          cents: 30_000,
          payer: 'Roofing Example (synthetic)',
          text: 'refund CN-1001',
        }),
        // Another party with the same number in its message: the office has to look.
        codaMovement({ sequence: 2, cents: 5, payer: 'Somebody Else', text: 'CN-1001' }),
      ]),
    );
    // A supplier's invoice is never paid by money that came in.
    expect(labels()).toHaveLength(3);
    expect(labels()[1]).toContain('credit note CN-1001 · Roofing Example');
    expect(page.root.querySelector<HTMLSelectElement>('#field-invoice-0')?.value).toBe('n1');
    expect(page.root.querySelector<HTMLSelectElement>('#field-invoice-1')?.value).toBe('');
    expect(page.text('[data-note]')).toContain('the supplier paid it back');
    page.click('Record the payment');
    const request = page.http.expectOne({
      method: 'POST',
      url: `${API}/supplier-invoices/n1/settlements`,
    });
    const body = request.request.body as { id: string };
    expect(body).toEqual({
      id: body.id,
      paymentId: null,
      creditNoteId: null,
      paidOn: '2026-12-01',
      amountCents: 30_000,
    });
    request.flush({ reason: 'over-credit-note' }, { status: 422, statusText: 'Unprocessable' });
    await settle(page.fixture);
    await page.answer('/customer-payments', listed(invoice()));
    const settlement = { ...body, invoiceId: 'n1', on: '2026-12-01', cancelled: false };
    await page.answer(
      '/supplier-invoices-to-pay',
      toPay({
        documents: [{ ...note, openCents: 0 }],
        settlements: [settlement as unknown as ToPay['settlements'][number]],
      }),
    );
    expect(page.text('[role=alert]')).toContain('more than is left on the credit note');
    expect(page.text('[data-recorded]')).toContain('€300.00 recorded on credit note CN-1001');
  });

  it('says what is wrong with a file', async () => {
    const page = await open(listed());
    await chooseFiles(page, '#bank-file', 'day;amount');
    expect(page.text('[role=alert]')).toContain('not a CODA, camt.053 or CSV file');
    await chooseFiles(page, '#bank-file', statement.slice(0, 400));
    expect(page.text('[role=alert]')).toContain('not complete');
  });

  it('opens no file while the company does not follow payments', async () => {
    const page = await render(BankFilePage, [
      '/customer-payments',
      { ...listed(), enabled: false },
    ]);
    expect(page.root.querySelector('#bank-file')).toBeNull();
  });
});

describe('SupplierBankFile', () => {
  const PATH = '/supplier-invoices-to-pay';
  const paid = codaFile([
    codaMovement({
      cents: 121_000,
      credit: false,
      payer: 'Roofing Example (synthetic)',
      text: 'SYNTH-UBL-1',
    }),
    codaMovement({ sequence: 2, cents: 2_500, payer: 'Customer Example' }),
  ]);
  const NONE = { ...listed(), enabled: false };
  const RECEIPTS = '/expense-receipts/repayment';
  const NO_RECEIPTS = { complete: true, receipts: [], invoices: [], repaid: [] };
  const open = async (
    list: ToPay,
    customers: object = NONE,
    file = paid,
    receipts: object = NO_RECEIPTS,
    parties: readonly object[] = [],
  ) => {
    const page = await render(
      SupplierBankFile,
      [PATH, list],
      ['/customer-payments', customers],
      [RECEIPTS, receipts],
      ['/bankruptcy-files/parties', { parties }],
    );
    await chooseFiles(page, '#bank-file', file);
    return page;
  };
  const sent = (page: Awaited<ReturnType<typeof open>>) =>
    page.http.expectOne({ method: 'POST', url: `${API}/supplier-invoices/s1/settlements` });

  it('proposes the invoice the bank paid and records its day once confirmed', async () => {
    const page = await open(toPay());
    expect(page.text()).toContain('Money that went out');
    expect(page.root.querySelectorAll('[data-payment]').length).toBe(1);
    expect(page.text('[data-payment]')).toContain('The message names this invoice.');
    expect(page.root.querySelector('[data-note]')).toBeNull();
    page.http.verify();
    page.click('Record the payment');
    const request = sent(page);
    const body = request.request.body as { id: string };
    expect(body).toEqual({
      id: body.id,
      paymentId: null,
      creditNoteId: null,
      paidOn: '2026-12-01',
      amountCents: 121_000,
    });
    request.flush({});
    await settle(page.fixture);
    const settlement = {
      id: body.id,
      invoiceId: 's1',
      paymentId: null,
      creditNoteId: null,
      paidOn: '2026-12-01',
      amountCents: 121_000,
      on: '2026-12-01',
      cancelled: false,
    };
    await page.answer(
      PATH,
      toPay({ documents: [payable({ openCents: 0 })], settlements: [settlement] }),
    );
    await page.answer('/customer-payments', NONE);
    await page.answer(RECEIPTS, NO_RECEIPTS);
    expect(page.text('[data-recorded]')).toContain('€1,210.00 recorded on SYNTH-UBL-1');
    expect(page.text()).toContain('Fully recorded: 1.');
  });

  it('warns of money that went to a bankrupt supplier, and never for a worker’s receipts', async () => {
    const roofing = {
      partyName: 'Roofing (other name)',
      companyNumber: '0876543270',
      judgmentOn: '2026-11-30',
    };
    const page = await open(toPay(), undefined, undefined, undefined, [roofing]);
    const text = page.text('[data-bankruptcy-warning]');
    expect(text).toContain('a judgment of 30 Nov 2026, and this money went out');
    expect(text).toContain('Tell the trustee');
    TestBed.resetTestingModule();

    const robin = { ...roofing, partyName: 'Robin Example', companyNumber: null };
    const receipts = await open(toPay(), undefined, toRobin(3_250), both, [robin]);
    expect(receipts.text('[data-note]')).toContain('Robin Example');
    expect(receipts.root.querySelector('[data-bankruptcy-warning]')).toBeNull();
  });

  it('links the payment that was recorded in Flie already, and says so', async () => {
    const payment = {
      paymentId: 'p1',
      companyNumber: '0876543270',
      paidOn: '2026-11-29',
      invoiceReference: null,
      totalCents: 121_000,
      leftCents: 121_000,
    };
    const page = await open(toPay({ payments: [payment] }));
    expect(page.text('[data-note]')).toContain('the payment of 29 Nov 2026');
    page.click('Record the payment');
    const request = sent(page);
    expect(request.request.body).toMatchObject({ paymentId: 'p1', paidOn: null });
    request.flush({ reason: 'mutation-reused' }, { status: 409, statusText: 'Conflict' });
    await settle(page.fixture);
    await page.answer(PATH, toPay({ payments: [{ ...payment, paidOn: '2026-11-23' }] }));
    await page.answer('/customer-payments', NONE);
    await page.answer(RECEIPTS, NO_RECEIPTS);
    expect(page.text('[role=alert]')).toContain('Somebody recorded this payment meanwhile');
    // More than a week apart is another payment.
    expect(page.root.querySelector('[data-note]')).toBeNull();
  });

  it('records money that went back to a customer who paid too much', async () => {
    const entry = { happenedOn: '2026-11-20', channel: null } as const;
    const paidInFull = { ...entry, id: 'e1', kind: 'payment', amountCents: 100_000 } as const;
    const over = invoice({ creditedCents: 30_000, entries: [paidInFull] });
    const back = codaFile([
      codaMovement({
        cents: 30_000,
        credit: false,
        payer: 'Customer Example',
        text: 'back 2026-0001',
      }),
    ]);
    const page = await open(
      toPay(),
      listed(over, invoice({ id: 'i2', number: '2026-0002' })),
      back,
    );
    const options = [...page.root.querySelectorAll('#field-invoice-0 option')];
    // An invoice the customer still has to pay is not among them.
    expect(options).toHaveLength(3);
    expect(options[1]?.textContent).toContain('your invoice 2026-0001 · Customer Example');
    expect(page.root.querySelector<HTMLSelectElement>('#field-invoice-0')?.value).toBe('i1');
    expect(page.text('[data-note]')).toContain('You record that you paid it back.');
    page.click('Record the payment');
    const request = page.http.expectOne({
      method: 'POST',
      url: `${API}/invoices/i1/payment-entries`,
    });
    const body = request.request.body as { id: string };
    expect(body).toEqual({
      id: body.id,
      kind: 'refund',
      happenedOn: '2026-12-01',
      amountCents: 30_000,
      channel: null,
    });
    request.flush({});
    await settle(page.fixture);
    await page.answer(PATH, toPay());
    const refund = {
      ...body,
      kind: 'refund',
      happenedOn: '2026-12-01',
      amountCents: 30_000,
      channel: null,
    } as const;
    await page.answer('/customer-payments', listed({ ...over, entries: [paidInFull, refund] }));
    await page.answer(RECEIPTS, NO_RECEIPTS);
    expect(page.text('[data-recorded]')).toContain('€300.00 recorded on your invoice 2026-0001');
    expect(page.text()).toContain('Fully recorded: 1.');
  });

  const receipt = (id: string, spentOn: string, amountCents: number) => ({
    id,
    spentOn,
    amountCents,
    state: 'approved',
    repaidOn: null,
    repaymentNotNeeded: false,
    workerId: 'w1',
    submitterName: 'Robin Example',
  });
  const toRobin = (cents: number) =>
    codaFile([codaMovement({ cents, credit: false, payer: 'Robin Example', text: 'receipts' })]);
  const both = {
    ...NO_RECEIPTS,
    receipts: [receipt('r1', '2026-11-03', 1_250), receipt('r2', '2026-11-20', 2_000)],
  };

  it('finds receipts that were paid back to a worker, together or one (BC14)', async () => {
    const page = await open(toPay(), NONE, toRobin(3_250), both);
    const options = [...page.root.querySelectorAll('#field-invoice-0 option')].map((option) =>
      option.textContent.trim(),
    );
    expect(options.slice(1, 4)).toEqual([
      '2 receipts · Robin Example · €32.50 open',
      'receipt of 3 Nov 2026 · Robin Example · €12.50 open',
      'receipt of 20 Nov 2026 · Robin Example · €20.00 open',
    ]);
    expect(page.text('[data-note]')).toContain('paid this back to Robin Example on that day');
    page.click('Record the payment');
    const request = page.http.expectOne({ method: 'POST', url: `${API}${RECEIPTS}` });
    expect(request.request.body).toEqual({ receiptIds: ['r1', 'r2'], repaidOn: '2026-12-01' });
    request.flush({});
    await settle(page.fixture);
    const repaid = [{ name: 'Robin Example', repaidOn: '2026-12-01', amountCents: 3_250 }];
    await page.answer(PATH, toPay());
    await page.answer('/customer-payments', NONE);
    await page.answer(RECEIPTS, { ...NO_RECEIPTS, repaid });
    expect(page.text('[role=status]')).toContain('Recorded as paid back.');
    expect(page.text('[data-recorded]')).toContain('€32.50 recorded on receipts of Robin Example');
    expect(page.text()).toContain('Fully recorded: 1.');
    TestBed.resetTestingModule();

    // Read again on another day: the page only knows that this amount went back around then.
    const again = await open(toPay(), NONE, toRobin(3_250), { ...NO_RECEIPTS, repaid });
    expect(again.text('[data-payment]')).toContain(
      'Somebody may have typed this payment already: see receipts of Robin Example.',
    );
  });

  const three = {
    ...NO_RECEIPTS,
    receipts: [...both.receipts, receipt('r3', '2026-11-25', 4_000)],
  };
  const choices = (page: Awaited<ReturnType<typeof open>>): string[] =>
    [...page.root.querySelectorAll<HTMLOptionElement>('#field-invoice-0 option')].map(
      ({ value }) => value,
    );

  it('finds some of a worker’s receipts that add up to the payment', async () => {
    const page = await open(toPay(), NONE, toRobin(5_250), three);
    expect(page.text('#field-invoice-0 option:checked')).toContain(
      '2 receipts: 3 Nov 2026, 25 Nov 2026 · Robin Example · €52.50 open',
    );
    expect(page.text('[data-note]')).toContain('paid this back to Robin Example on that day');
    page.click('Record the payment');
    const request = page.http.expectOne({ method: 'POST', url: `${API}${RECEIPTS}` });
    expect(request.request.body).toEqual({ receiptIds: ['r1', 'r3'], repaidOn: '2026-12-01' });
    request.flush({});
    await settle(page.fixture);
    await page.answer(PATH, toPay());
    await page.answer('/customer-payments', NONE);
    await page.answer(RECEIPTS, NO_RECEIPTS);
    expect(page.text('[role=status]')).toContain('Recorded as paid back.');
  });

  it('fills nothing in when more than one set of receipts fits', async () => {
    const more = [...three.receipts, receipt('r4', '2026-11-26', 4_000)];
    const two = await open(toPay(), NONE, toRobin(5_250), { ...three, receipts: more });
    expect(choices(two)).toEqual(expect.arrayContaining(['receipts:r1,r3', 'receipts:r1,r4']));
    expect(two.root.querySelector<HTMLSelectElement>('#field-invoice-0')?.value).toBe('');
  });

  it('looks for some receipts only of the person paid, and from before the payment', () => {
    const given = (...receipts: readonly ReturnType<typeof receipt>[]) =>
      receipts as unknown as readonly ExpenseReceipt[];
    const payment = { payer: 'ROBIN EXAMPLE', day: '2026-11-24' };
    const found = (
      receipts: readonly ExpenseReceipt[],
      cents: number,
      over: Partial<typeof payment> = {},
    ): string[] => someReceipts(receipts, { ...payment, ...over }, cents).map(({ id }) => id);
    const all = given(...three.receipts);
    // Everything that was spent before the payment; the last receipt came after it.
    expect(found(all, 3_250)).toEqual(['receipts:r1,r2']);
    expect(found(all, 5_250)).toEqual([]);
    expect(found(all, 3_250, { payer: 'Sam Example' })).toEqual([]);
    // All of them, or one, is a choice of its own already.
    expect(found(all, 7_250, { day: '2026-12-01' })).toEqual([]);
    expect(found(all, 1_250)).toEqual([]);
    const same = (count: number) =>
      given(
        ...Array.from({ length: count }, (_, index) =>
          receipt(`same${String(index)}`, '2026-11-02', 1_000),
        ),
      );
    expect(found(same(3), 2_000)).toHaveLength(3);
    expect(found(same(4), 2_000)).toEqual([]);
    expect(found(same(SOME_RECEIPTS_MAX + 1), SOME_RECEIPTS_MAX * 1_000)).toEqual([]);
  });

  it('records no other amount than the receipts add up to, nor a day before one', async () => {
    const page = await open(toPay(), NONE, toRobin(2_500), both);
    page.fill('#field-invoice-0', 'receipts:r1,r2', 'change');
    expect(page.text('[data-note]')).toContain('Choose this only when €32.50 was paid back');
    page.click('Record the payment');
    await settle(page.fixture);
    page.http.expectNone(`${API}${RECEIPTS}`);
    expect(page.text('[role=alert]')).toContain('is not the total of these receipts');
    TestBed.resetTestingModule();

    const late = { ...NO_RECEIPTS, receipts: [receipt('r3', '2026-12-05', 2_500)] };
    const early = await open(toPay(), NONE, toRobin(2_500), late);
    early.click('Record the payment');
    early.http
      .expectOne({ method: 'POST', url: `${API}${RECEIPTS}` })
      .flush({ reason: 'before-expense' }, { status: 422, statusText: 'Unprocessable' });
    await settle(early.fixture);
    await early.answer(PATH, toPay());
    await early.answer('/customer-payments', NONE);
    await early.answer(RECEIPTS, late);
    expect(early.text('[role=alert]')).toContain('older than one of the expenses');
  });

  it('does not count a payment that was cancelled later', () => {
    const settlement = {
      id: 'x',
      invoiceId: 's1',
      paymentId: 'p1',
      creditNoteId: null,
      paidOn: null,
      amountCents: 5,
      on: '2026-12-01',
      cancelled: true,
    };
    const filed = (invoiceId: string, amountCents: number) => ({
      fileId: 'f',
      invoiceId,
      amountCents,
      payOn: '2026-12-01',
    });
    const [invoice] = supplierBankInvoices(
      toPay({ settlements: [settlement], filed: [filed('s1', 400), filed('s2', 600)] }),
    );
    expect(invoice).toMatchObject({
      entries: [],
      files: [{ totalCents: 1_000, cents: 400 }],
      amounts: [121_000, 121_000, 400],
    });
  });
});

describe('PaymentFilePage', () => {
  const PATH = '/supplier-invoices-to-pay';
  const open = (list: ToPay, checks: object[] = []) =>
    render(
      PaymentFilePage,
      [
        '/withholding-checks',
        { checks, counterparties: [], projects: [], staleAfterDays: 7, settingsVersion: 1 },
      ],
      [
        '/invoices',
        {
          invoices: [],
          settings: { sellerName: 'Builders Example', sellerBankAccount: 'BE68 5390 0754 7034' },
        },
      ],
      [PATH, list],
    );
  /** Ticks the invoice; the page then asks whether a creditor claims this money (BC82). */
  const tick = async (page: Awaited<ReturnType<typeof open>>, claims = 0): Promise<void> => {
    page.root.querySelector<HTMLInputElement>('[data-invoice] input[type=checkbox]')?.click();
    page.fixture.detectChanges();
    await page.answer('/payment-holds/companies', {
      companies: claims === 0 ? [] : [{ companyNumber: '0876543270', claims }],
    });
    await page.answer('/bankruptcy-files/parties', { parties: [] });
  };
  const read = async (blob: Blob | undefined): Promise<string> => (await blob?.text()) ?? '';

  it('asks nothing before the company’s own details are there to fill in', async () => {
    const page = await render(
      PaymentFilePage,
      [
        '/withholding-checks',
        { checks: [], counterparties: [], projects: [], staleAfterDays: 7, settingsVersion: 1 },
      ],
      [PATH, toPay()],
    );
    expect(page.root.querySelector('input')).toBeNull();
    await page.answer('/invoices', {
      invoices: [],
      settings: { sellerName: 'Builders Example', sellerBankAccount: null },
    });
    expect(page.root.querySelector<HTMLInputElement>('#field-payer-name')?.value).toBe(
      'Builders Example',
    );
  });

  it('reads the account number from the invoice file and keeps it off the server', async () => {
    let made: Blob | undefined;
    vi.stubGlobal(
      'URL',
      Object.assign(URL, {
        createObjectURL: (blob: Blob) => ((made = blob), 'blob:x'),
        revokeObjectURL: () => undefined,
      }),
    );
    const page = await open(toPay());
    const ubl = syntheticUbl({
      replace: [
        [
          '<cac:TaxTotal>',
          [
            '<cac:PaymentMeans><cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>',
            '<cbc:PaymentID>+++010/8068/17183+++</cbc:PaymentID><cac:PayeeFinancialAccount>',
            '<cbc:ID>BE68539007547034</cbc:ID></cac:PayeeFinancialAccount></cac:PaymentMeans>',
            '<cac:TaxTotal>',
          ].join(''),
        ],
      ],
    });
    await tick(page);
    expect(page.text('[data-problem]')).toContain('account number');
    expect(page.button('Make the file').disabled).toBe(true);
    await chooseFiles(page, '#payment-invoice-files', ubl);
    expect(page.text('[role=status]')).toContain('read from 1 of 1 files');
    expect(page.root.querySelector('[data-problem]')).toBeNull();

    page.click('Make the file');
    const request = page.http.expectOne({ method: 'POST', url: `${API}/supplier-payment-files` });
    const body = request.request.body as { id: string };
    expect(body).toEqual({
      id: body.id,
      payOn: TODAY,
      lines: [{ invoiceId: 's1', amountCents: 121_000 }],
    });
    expect(made).toBeUndefined();
    request.flush({});
    await settle(page.fixture);
    const xml = await read(made);
    expect(xml).toContain('<Ref>010806817183</Ref>');
    expect(xml).toContain('<InstdAmt Ccy="EUR">1210.00</InstdAmt>');
    await page.answer(PATH, toPay());
    expect(page.text('[role=status]')).toContain('File made with 1 transfers');
  });

  it('leaves the amount open for a duty to withhold and warns of a creditor’s claim', async () => {
    const page = await open(toPay(), [
      {
        id: 'c1',
        companyNumber: '0876543270',
        counterpartyName: 'Roofing Example',
        checkedAt: new Date().toISOString(),
        recordedAt: new Date().toISOString(),
        outcome: 'obligation',
      },
    ]);
    await tick(page, 1);
    expect(page.text('[data-claim-warning]')).not.toBe('');
    expect(page.root.querySelector<HTMLInputElement>('#field-amount-s1')?.value).toBe('');
    expect(page.text('[data-invoice]')).toContain('Type only what goes to the supplier');
  });

  it('warns before an invoice goes into a second file, and forgets an unused one', async () => {
    const filed = [
      { fileId: 'f1', invoiceId: 's1', amountCents: 121_000, payOn: TODAY, madeAt: 'x' },
    ];
    const page = await open(toPay({ filed }));
    expect(page.text('[data-filed]')).toContain('Already in a payment file');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    await tick(page);
    page.fill('#field-iban-s1', 'BE68539007547034');
    page.click('Make the file');
    await settle(page.fixture);
    expect(confirm).toHaveBeenCalledOnce();
    page.http.verify();

    confirm.mockReturnValue(true);
    page.click('That file was not used');
    page.http.expectOne({ method: 'DELETE', url: `${API}/supplier-payment-files/f1` }).flush(null);
    await settle(page.fixture);
    await page.answer(PATH, toPay());
    expect(page.text('[role=status]')).toContain('Forgotten');
    confirm.mockRestore();
  });
});
