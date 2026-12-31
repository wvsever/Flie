import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { InvoiceMatch } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { orderInvoice, purchaseDelivery, purchaseOrder } from '../testing/purchases';
import { settle } from '../testing/settle';
import InvoiceAnswers from './invoice-answers';
import InvoiceContest from './invoice-contest';
import { differencesOf, disputedCents, type AnsweredInvoice } from './invoice-contest-rules';
import { groupOf, payNowCents, proposedCents, type PayableDocument } from './supplier-to-pay-rules';

// BC124: ten ordered, eight delivered, ten invoiced at 12.50 euro, with 21% VAT. All synthetic.
const PATH = '/api/v1/supplier-invoices/i1';
const MAILS = '/api/v1/letter-mails?kind=invoice-contest&subjectId=i1';
const INVOICE = {
  id: 'i1',
  kind: 'invoice' as const,
  companyNumber: '0876543270',
  supplierName: 'Building Supplies (demo)',
  number: 'F-1',
  issuedOn: '2026-12-03',
  netCents: 12_500,
  vatCents: 2_625,
};
const order = purchaseOrder({
  deliveries: [purchaseDelivery()],
  lines: [
    {
      item: 'Plasterboard',
      quantityThousandths: 10_000,
      unit: 'piece',
      unitPriceCents: 1_250,
      requestLine: null,
    },
  ],
});
const MATCH: InvoiceMatch = {
  invoice: INVOICE,
  match: orderInvoice(),
  orders: [
    {
      order,
      lines: [{ orderLine: 1, quantityThousandths: 10_000 }],
      excess: [{ orderLine: 1, invoicedThousandths: 10_000, receivedThousandths: 8_000 }],
      others: [],
    },
  ],
  amount: { expectedCents: 12_500, differs: false },
  needsReason: true,
};
const listed = (over: Partial<AnsweredInvoice>): AnsweredInvoice => ({
  id: 'i1',
  supplierName: INVOICE.supplierName,
  number: 'F-1',
  issuedOn: '2026-12-03',
  recordedAt: '2026-12-04T08:00:00.000Z',
  totalCents: 15_125,
  openCents: 15_125,
  disputedNowCents: 0,
  approval: null,
  waiting: true,
  answer: null,
  ...over,
});

describe('contesting a supplier invoice (BC124)', () => {
  let http: HttpTestingController;

  async function setUp() {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
  }
  const type = (fixture: ComponentFixture<unknown>, selector: string, value: string): void => {
    const field = must(
      (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>(selector),
    );
    field.value = value;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  afterEach(() => {
    http.verify();
  });

  it('puts an amount on what was not delivered and on a higher price', async () => {
    await setUp();
    const differences = differencesOf(MATCH);
    expect(differences).toMatchObject({
      tooMany: [{ quantityThousandths: 2_000, netCents: 2_500 }],
      priceCents: 0,
    });
    expect(disputedCents(differences, INVOICE)).toBe(3_025);
    const dearer = differencesOf({
      ...MATCH,
      invoice: { ...INVOICE, netCents: 13_000 },
      amount: { expectedCents: 12_500, differs: true },
    });
    expect(dearer.priceCents).toBe(500);
    expect(disputedCents(dearer, { netCents: 13_000, vatCents: 0 })).toBe(3_000);
    // Without an order, or with nothing different, a person types the amount.
    const none = differencesOf({ ...MATCH, match: null, orders: [], amount: null });
    expect(disputedCents(none, INVOICE)).toBeNull();
  });

  it('keeps what is in dispute out of what is asked now', async () => {
    await setUp();
    const document: PayableDocument = {
      ...INVOICE,
      dueOn: '2026-12-10',
      projectId: null,
      openCents: 15_125,
      heldCents: 125,
      disputedCents: 3_025,
      approval: 'open',
    };
    expect(proposedCents(document)).toBe(11_975);
    expect(payNowCents(document)).toBe(11_975);
    expect(groupOf(document, '2026-12-20')).toBe('overdue');
    const whole = { ...document, heldCents: 0, disputedCents: 20_000 };
    expect(groupOf(whole, '2026-12-20')).toBe('disputed');
    expect(payNowCents(whole)).toBeNull();
  });

  it('drafts the letter, keeps what a person changed and records the day it was sent', async () => {
    await setUp();
    const fixture = TestBed.createComponent(InvoiceContest);
    fixture.componentRef.setInput('id', 'i1');
    fixture.detectChanges();
    http.expectOne(`${PATH}/answer`).flush({ invoice: INVOICE, answer: null });
    http.expectOne(`${PATH}/order`).flush(MATCH);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const letter = must(root.querySelector<HTMLTextAreaElement>('#contest-letter'));
    expect(must(root.querySelector<HTMLInputElement>('#contest-amount')).value).toBe('30.25');
    expect(letter.value).toContain('10 pieces invoiced, 8 pieces received. 2 pieces too much');
    expect(letter.value).toContain('We accept the rest of the invoice, €121.00 with VAT.');
    // Another amount changes the draft; an amount above the invoice cannot be saved.
    type(fixture, '#contest-amount', '15,13');
    expect(letter.value).toContain('for €15.13 with VAT');
    type(fixture, '#contest-amount', '151,26');
    const save = must(root.querySelector<HTMLButtonElement>('button[type="submit"]'));
    expect(save.disabled).toBe(true);
    type(fixture, '#contest-amount', '30,25');
    type(fixture, '#contest-letter', 'Our own words.');
    type(fixture, '#contest-sent', '2026-12-05');
    expect(root.querySelector('.office-paper')?.textContent).toContain('Our own words.');
    must(root.querySelector('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: `${PATH}/answer` });
    const facts = {
      answer: 'contested',
      answeredOn: '2026-12-05',
      disputedCents: 3_025,
      letter: 'Our own words.',
      solvedOn: null,
    };
    expect(sent.request.body).toEqual({ version: 0, ...facts });
    sent.flush({ invoice: INVOICE, answer: { ...facts, version: 1 } });
    await settle(fixture);
    expect(root.querySelector('[data-answer]')?.textContent).toContain('€30.25');
    http.expectOne(MAILS).flush({ enabled: false, from: null, suggested: null, mails: [] });
    await settle(fixture);
    expect(root.textContent).toContain('first switches on “Letters by e-mail”');
  });

  it('contests a second invoice of the supplier in the same letter, each with its own amount', async () => {
    await setUp();
    const fixture = TestBed.createComponent(InvoiceContest);
    fixture.componentRef.setInput('id', 'i1');
    fixture.detectChanges();
    http.expectOne(`${PATH}/answer`).flush({ invoice: INVOICE, answer: null });
    http.expectOne(`${PATH}/order`).flush(MATCH);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const part = must(root.querySelector('details'));
    part.open = true;
    part.dispatchEvent(new Event('toggle'));
    const second = { ...INVOICE, id: 'i2', number: 'F-2' };
    const listedInvoice = { ...second, openCents: 15_125, disputedCents: 0, approval: null };
    http.expectOne('/api/v1/supplier-invoices-to-pay').flush({
      documents: [
        { ...listedInvoice, id: 'i1', number: 'F-1' },
        listedInvoice,
        { ...listedInvoice, id: 'i3', companyNumber: '0123456749' },
        { ...listedInvoice, id: 'i4', approval: 'approved' },
        { ...listedInvoice, id: 'i5', disputedCents: 100 },
        { ...listedInvoice, id: 'i6', kind: 'credit-note' },
      ],
    });
    await settle(fixture);
    const boxes = part.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    expect(boxes).toHaveLength(1);
    const other = '/api/v1/supplier-invoices/i2';
    must(boxes[0]).click();
    http.expectOne(`${other}/answer`).flush({ invoice: second, answer: null });
    http.expectOne(`${other}/order`).flush({ ...MATCH, orders: [], invoice: second });
    await settle(fixture);
    const save = must(root.querySelector<HTMLButtonElement>('button[type="submit"]'));
    // Nothing says what is wrong with the second one: a person fills that in.
    expect(save.disabled).toBe(true);
    type(fixture, '#contest-amount-i2', '10');
    const letter = must(root.querySelector<HTMLTextAreaElement>('#contest-letter')).value;
    expect(letter).toContain('We contest 2 of your invoices');
    expect(letter).toContain('for €30.25 with VAT');
    expect(letter).toMatch(/F-2[^]*for €10\.00 with VAT/);
    type(fixture, '#contest-letter', 'About F-1 only.');
    expect(root.textContent).toContain('does not name invoice F-2');
    expect(save.disabled).toBe(true);
    type(fixture, '#contest-letter', 'About F-1 and F-2.');
    must(root.querySelector('form')).dispatchEvent(new Event('submit'));
    const facts = { answer: 'contested', answeredOn: null, letter: 'About F-1 and F-2.' };
    const saved = async (url: string, invoice: object, cents: number): Promise<void> => {
      await settle(fixture);
      const sent = http.expectOne({ method: 'PUT', url: `${url}/answer` });
      expect(sent.request.body).toMatchObject({ ...facts, version: 0, disputedCents: cents });
      const answer = { ...facts, disputedCents: cents, solvedOn: null, version: 1 };
      sent.flush({ invoice, answer });
    };
    await saved(other, second, 1_000);
    await saved(PATH, INVOICE, 3_025);
    await settle(fixture);
    // Both hold the letter, so it can go by e-mail; the server then dates the first one only.
    http.expectOne(MAILS).flush({ enabled: true, from: 'office@example.invalid', mails: [] });
    await settle(fixture);
    const page = fixture.componentInstance as unknown as { refresh: () => void };
    page.refresh();
    const mailed = { ...facts, answeredOn: '2026-12-05', disputedCents: 3_025, solvedOn: null };
    http.expectOne(`${PATH}/answer`).flush({ invoice: INVOICE, answer: { ...mailed, version: 2 } });
    await settle(fixture);
    const dated = http.expectOne({ method: 'PUT', url: `${other}/answer` });
    expect(dated.request.body).toMatchObject({
      version: 1,
      answeredOn: '2026-12-05',
      disputedCents: 1_000,
    });
    dated.flush({ invoice: second, answer: { ...mailed, disputedCents: 1_000, version: 2 } });
    await settle(fixture);
    http.match(MAILS);
  });

  it('e-mails only the letter as it was saved, and shows it as the answer', async () => {
    await setUp();
    const fixture = TestBed.createComponent(InvoiceContest);
    fixture.componentRef.setInput('id', 'i1');
    fixture.detectChanges();
    const draft = {
      answer: 'contested',
      answeredOn: null,
      disputedCents: 3_025,
      letter: 'We dispute this.\n\nName and signature\n…………………………',
      solvedOn: null,
      version: 1,
    };
    http.expectOne(`${PATH}/answer`).flush({ invoice: INVOICE, answer: draft });
    http.expectOne(`${PATH}/order`).flush(MATCH);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const state = { enabled: true, from: 'office@example.invalid', suggested: 'a@example.invalid' };
    http.expectOne(MAILS).flush({ ...state, mails: [] });
    await settle(fixture);
    type(fixture, '#contest-amount', '15,13');
    expect(root.querySelector('[data-letter-mail]')).toBeNull();
    expect(root.querySelector('[data-mail-first]')).not.toBeNull();
    type(fixture, '#contest-amount', '30,25');
    await settle(fixture);
    http.expectOne(MAILS).flush({ ...state, mails: [] });
    await settle(fixture);
    const press = async (text: string): Promise<void> => {
      must(
        [...root.querySelectorAll('button')].find((one) => one.textContent.trim() === text),
      ).click();
      await settle(fixture);
    };
    await press('Send by e-mail');
    const text = must(root.querySelector<HTMLTextAreaElement>('#invoice-contest-text')).value;
    expect(text).toMatch(/^We dispute this\.\n\n/);
    expect(text).not.toMatch(/signature|…/);
    must(root.querySelector('[data-letter-mail] form')).dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    await press('Yes, send it');
    const sent = http.expectOne('/api/v1/letter-mails');
    expect(sent.request.body).toMatchObject({ kind: 'invoice-contest', subjectId: 'i1', text });
    sent.flush({ mail: { state: 'sent', failure: null }, replayed: false });
    await settle(fixture);
    http.expectOne(`${PATH}/answer`).flush({
      invoice: INVOICE,
      answer: { ...draft, answeredOn: '2026-12-05', letter: text, version: 2 },
    });
    http.expectOne(MAILS).flush({ ...state, mails: [] });
    await settle(fixture);
    expect(root.querySelector('[data-answer]')?.textContent).toContain('Contested on');
  });

  it('lists what waits, what is a draft, what is in dispute and what was answered', async () => {
    await setUp();
    const fixture = TestBed.createComponent(InvoiceAnswers);
    fixture.detectChanges();
    await settle(fixture);
    const contested = { answer: 'contested', disputedCents: 3_025, solvedOn: null, version: 1 };
    const invoices = [
      listed({}),
      listed({ id: 'i2', number: 'F-2', answer: { ...contested, answeredOn: null } as never }),
      listed({
        id: 'i3',
        number: 'F-3',
        waiting: false,
        disputedNowCents: 3_025,
        answer: { ...contested, answeredOn: '2026-12-05' } as never,
      }),
      listed({
        id: 'i4',
        number: 'F-4',
        waiting: false,
        approval: 'approved',
        answer: { ...contested, answeredOn: '2026-12-05' } as never,
      }),
    ];
    http.expectOne('/api/v1/supplier-invoice-answers').flush({ days: 8, invoices });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const parts = [...root.querySelectorAll('[data-part]')].map((part) => [
      part.getAttribute('data-part'),
      [...part.querySelectorAll('[data-invoice]')].map((row) => row.getAttribute('data-invoice')),
    ]);
    expect(parts).toEqual([
      ['waiting', ['F-1']],
      ['draft', ['F-2']],
      ['contested', ['F-3']],
      ['done', ['F-4']],
    ]);
    expect(root.querySelector('[data-days]')?.textContent).toContain('after 8 days');
    must(root.querySelector<HTMLButtonElement>('[data-part="waiting"] button')).click();
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: `${PATH}/answer` });
    expect(sent.request.body).toMatchObject({ version: 0, answer: 'agreed' });
    sent.flush({});
    await settle(fixture);
    http.expectOne('/api/v1/supplier-invoice-answers').flush({ days: 8, invoices: [] });
    await settle(fixture);
    expect(root.textContent).toContain('Saved');
  });
});
