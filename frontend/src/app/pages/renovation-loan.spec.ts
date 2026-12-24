import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { vi } from 'vitest';
import { settle } from '../testing/settle';
import { RenovationLoanCard } from './renovation-loan';

const PATH = '/api/v1/quotations/q-1/renovation-loan';
const facts = {
  sentOn: ['2026-01-10'],
  acceptedOn: '2026-01-11',
  signedOn: null,
  invoicedOn: null,
  plannedOn: null,
};
const saved = {
  lender: 'swcs',
  appliedOn: '2026-01-12',
  approvedOn: null,
  signedOn: null,
  depositOn: null,
  version: 1,
};

describe('RenovationLoanCard (BC83)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<RenovationLoanCard>;
  const root = () => fixture.nativeElement as HTMLElement;
  const open = async (page: object, status = 200): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(RenovationLoanCard);
    fixture.componentRef.setInput('quotationId', 'q-1');
    fixture.componentRef.setInput('state', 'draft');
    await settle(fixture);
    http.expectOne(PATH).flush(page, { status, statusText: 'x' });
    await settle(fixture);
  };
  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  it('shows nothing while the company did not choose it', async () => {
    await open({ enabled: false, recorded: false });
    expect(root().textContent.trim()).toBe('');
  });

  it('shows the lender’s rule, warns, and reads the days again when the version changes', async () => {
    await open({
      enabled: true,
      recorded: true,
      loan: saved,
      facts: { ...facts, acceptedOn: null },
    });
    expect(root().querySelector('[data-loan-rule]')?.textContent).toContain('III-5');
    expect(root().querySelector('[data-loan-note]')).toBeNull();
    fixture.componentRef.setInput('state', 'accepted');
    await settle(fixture);
    http.expectOne(PATH).flush({ enabled: true, recorded: true, loan: saved, facts });
    await settle(fixture);
    expect(root().querySelector('[data-loan-note="before-application"]')?.textContent).toContain(
      'quotation accepted on',
    );
  });

  it('saves the lender with the days that are known', async () => {
    await open({ enabled: true, recorded: false, loan: null, facts });
    expect(root().querySelector('input')).toBeNull();
    const lender = root().querySelector<HTMLSelectElement>('select');
    if (lender === null) throw new Error('lender');
    lender.value = 'flanders';
    lender.dispatchEvent(new Event('change'));
    await settle(fixture);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: PATH });
    expect(request.request.body).toEqual({
      lender: 'flanders',
      appliedOn: null,
      approvedOn: null,
      signedOn: null,
      depositOn: null,
      version: 0,
    });
    request.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({
      enabled: true,
      recorded: true,
      loan: { ...saved, lender: 'flanders' },
      facts,
    });
    await settle(fixture);
    expect(root().textContent).toContain('Saved.');
  });

  it('asks the deposit’s day where the lender’s rules speak of money paid', async () => {
    await open({
      enabled: true,
      recorded: true,
      loan: { ...saved, depositOn: '2026-01-13' },
      facts,
    });
    const field = () => root().querySelector<HTMLInputElement>('#field-loan-depositOn');
    expect(field()?.value).toBe('2026-01-13');
    expect(root().querySelector('[data-loan-note="before-signature"]')?.textContent).toContain(
      'deposit received without an invoice',
    );
    const lender = root().querySelector<HTMLSelectElement>('select');
    if (lender === null) throw new Error('lender');
    lender.value = 'flw';
    lender.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(field()).toBeNull();
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: PATH });
    expect(request.request.body).toMatchObject({ lender: 'flw', depositOn: null });
    request.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({ enabled: true, recorded: true, loan: saved, facts });
    await settle(fixture);
  });

  it('still removes a record while switched off, or when it cannot be opened', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    await open({ reason: 'personal-data-unreadable' }, 503);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain('cannot be opened');
    root().querySelector<HTMLButtonElement>('button')?.click();
    await settle(fixture);
    http.expectOne({ method: 'DELETE', url: PATH }).flush({ removed: true });
    await settle(fixture);
    http.expectOne(PATH).flush({ enabled: false, recorded: true });
    await settle(fixture);
    expect(root().querySelector('form')).toBeNull();
    expect(root().querySelector('button')?.textContent).toContain('Remove the renovation loan');
  });
});
