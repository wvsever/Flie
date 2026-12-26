import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { ClaimWarning } from './claim-warning';
import type { PaymentHold, PaymentHolds } from './payment-hold-rules';
import { PaymentHoldsPage } from './payment-holds';

const PATH = '/api/v1/payment-holds';
const FIRST: PaymentHold = {
  id: 'h1',
  partyName: 'Roofing (demo)',
  companyNumber: '0876543270',
  claimantKind: 'tax',
  claimant: 'Tax office (demo)',
  reference: 'SYNTH-1',
  receivedOn: '2027-03-05',
  kind: 'hold',
  amountCents: 900_000,
  declaredOn: null,
  closedOn: null,
  version: 4,
};
const SECOND: PaymentHold = {
  ...FIRST,
  id: 'h2',
  claimant: 'Bailiff (demo)',
  receivedOn: '2027-03-10',
};
const INVOICE = {
  id: 'i88',
  kind: 'invoice',
  companyNumber: '0876543270',
  supplierName: 'Roofing (demo)',
  number: '88',
  issuedOn: '2027-02-01',
  dueOn: '2027-03-01',
  projectId: null,
  netCents: 420_000,
  vatCents: 0,
  openCents: 420_000,
  approval: 'approved',
};
const words = (element: Element | null): string =>
  element?.textContent.replace(/\s+/g, ' ').trim() ?? '';

describe('PaymentHoldsPage (BC82)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });
  async function open(listed: PaymentHolds) {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PaymentHoldsPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(PATH).flush(listed);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const press = async (name: string): Promise<void> => {
      const button = [...root.querySelectorAll('button')].find(
        (item) => (item.getAttribute('aria-label') ?? words(item)) === name,
      );
      if (button === undefined) throw new Error(name);
      button.click();
      await settle(fixture);
    };
    return { http, fixture, root, press };
  }

  it('shows the last day as an estimate and what the company owes on the sheet', async () => {
    const { http, fixture, root, press } = await open({
      enabled: true,
      years: 5,
      holds: [SECOND, FIRST],
    });
    expect(words(root.querySelectorAll('[data-hold]')[1] ?? null)).toMatch(/22.*2027.*estimate/i);
    await press('Facts for the declaration: Roofing (demo), Bailiff (demo)');
    http.expectOne('/api/v1/supplier-invoices-to-pay').flush({
      documents: [INVOICE, { ...INVOICE, id: 'i91', number: '91', approval: 'open' }],
      settlements: [],
      payments: [],
      truncated: false,
    });
    http
      .expectOne('/api/v1/counterparty-payments?companyNumber=0876543270')
      .flush({ companies: [], entries: [], truncated: false, years: 10 });
    await settle(fixture);
    const sheet = words(root.querySelector('article'));
    expect(sheet).toContain('Invoice 88');
    expect(sheet).toContain('€4,200.00');
    expect(sheet).toMatch(/Invoice 91.*not approved yet or disputed/);
    expect(sheet).toMatch(/Earlier open claims on this company.*Tax office \(demo\)/);
  });

  it('says that the declaration is due when nothing is owed', async () => {
    const { http, fixture, root, press } = await open({ enabled: true, years: 5, holds: [FIRST] });
    await press('Facts for the declaration: Roofing (demo), Tax office (demo)');
    http
      .expectOne('/api/v1/supplier-invoices-to-pay')
      .flush({ documents: [], settlements: [], payments: [], truncated: false });
    http
      .expectOne('/api/v1/counterparty-payments?companyNumber=0876543270')
      .flush({ companies: [], entries: [], truncated: false, years: 10 });
    await settle(fixture);
    expect(words(root.querySelector('article'))).toContain('The declaration is still due');
  });

  it('changes a letter against the version read', async () => {
    const { http, fixture, root, press } = await open({ enabled: true, years: 5, holds: [FIRST] });
    await press('Change: Roofing (demo), Tax office (demo)');
    const closed = root.querySelector<HTMLInputElement>('#field-closed');
    if (closed === null) throw new Error('closed');
    closed.value = '2027-03-12';
    closed.dispatchEvent(new Event('input'));
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const { request } = http.expectOne(`${PATH}/h1`);
    expect(request.method).toBe('PUT');
    expect(request.body).toEqual(
      expect.objectContaining({
        companyNumber: '0876543270',
        amountCents: 900_000,
        closedOn: '2027-03-12',
        version: 4,
      }),
    );
  });

  it('offers only reading and removing while the choice is off', async () => {
    const { root } = await open({ enabled: false, years: 5, holds: [FIRST] });
    expect(root.querySelector('form')).toBeNull();
    const buttons = [...root.querySelectorAll('[data-hold] button')].map(words);
    expect(buttons).toEqual(['Facts for the declaration', 'Remove']);
  });

  it('says that the key is missing', async () => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PaymentHoldsPage);
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne(PATH)
      .flush(
        { reason: 'personal-data-key-missing' },
        { status: 503, statusText: 'Service Unavailable' },
      );
    await settle(fixture);
    expect(words(fixture.nativeElement as HTMLElement)).toContain('must first set the key');
  });

  it.each([
    [{ companies: [{ companyNumber: '0876543270', claims: 1 }] }, 'A claim is open'],
    [{ companies: [{ companyNumber: '0876543270', claims: 2 }] }, '2 claims are open'],
    [{ companies: [{ companyNumber: '0400000086', claims: 1 }] }, ''],
    [null, 'could not check'],
  ])('warns before a payment: %j', async (answer, expected) => {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ClaimWarning);
    fixture.componentRef.setInput('companyNumber', null);
    fixture.detectChanges();
    http.expectNone(`${PATH}/companies`);
    fixture.componentRef.setInput('companyNumber', '0876543270');
    await settle(fixture);
    const request = http.expectOne(`${PATH}/companies`);
    if (answer === null) request.flush({}, { status: 503, statusText: 'Unavailable' });
    else request.flush(answer);
    await settle(fixture);
    const text = words(fixture.nativeElement as HTMLElement);
    if (expected === '') expect(text).toBe('');
    else expect(text).toContain(expected);
  });
});
