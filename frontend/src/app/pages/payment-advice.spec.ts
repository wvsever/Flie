import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { PaymentAdvicePage } from './payment-advice';
import type { WithholdingCheck, WithholdingListing } from './withholding-check-rules';

const DAY = 86_400_000;
const ROOFER: WithholdingCheck = {
  id: 'c1',
  companyNumber: '0876543270',
  counterpartyName: 'Roofing Example (synthetic)',
  // Now, so it falls on today in any zone the test runs in.
  checkedAt: new Date().toISOString(),
  outcome: 'no-obligation',
  evidenceReference: 'SYNTH-CHECK-0001',
  projectId: 'p1',
  checkedBy: 'u1',
  checkedByName: 'Alex Admin (demo)',
  recordedAt: new Date().toISOString(),
};
const FACADES: WithholdingCheck = {
  ...ROOFER,
  id: 'c2',
  companyNumber: '0417497106',
  counterpartyName: 'Facades Example (synthetic)',
  checkedAt: new Date(Date.now() - 20 * DAY).toISOString(),
  outcome: 'obligation',
  evidenceReference: null,
  projectId: null,
};
const LISTING: WithholdingListing = {
  checks: [ROOFER, FACADES],
  counterparties: [
    { companyNumber: '0876543270', name: 'Roofing Example (synthetic)', projectIds: ['p1'] },
    { companyNumber: '0102030439', name: 'Electrics Example (synthetic)', projectIds: [] },
  ],
  projects: [{ id: 'p1', label: 'Flats (synthetic)', active: true }],
  staleAfterDays: 1,
  settingsVersion: 0,
};

describe('PaymentAdvicePage (BC3, ADR 0053)', () => {
  let fixture: ComponentFixture<PaymentAdvicePage>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(number?: string): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PaymentAdvicePage);
    if (number !== undefined) fixture.componentRef.setInput('number', number);
    fixture.detectChanges();
    http.expectOne('/api/v1/withholding-checks').flush(LISTING);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  async function choose(selector: string, value: string): Promise<void> {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
    await settle(fixture);
  }

  const advice = (): string[] =>
    [...root.querySelectorAll('[data-advice]')].map((li) => li.getAttribute('data-advice') ?? '');
  const text = (): string => root.textContent.replace(/\s+/g, ' ');

  afterEach(() => {
    // Only the listing is read: the page stores nothing and sends nothing.
    http.verify();
    fixture.destroy();
  });

  it('lists every counterparty by name and shows no advice until a company is chosen', async () => {
    await render();
    const options = [...root.querySelectorAll('#payment-company option')].map((o) =>
      o.textContent.trim(),
    );
    expect(options).toEqual([
      'Choose a company',
      'Electrics Example (synthetic) (0102.030.439)',
      'Facades Example (synthetic) (0417.497.106)',
      'Roofing Example (synthetic) (0876.543.270)',
    ]);
    expect(root.querySelector<HTMLInputElement>('#payment-day')?.value).toBe(
      localToday('Europe/Brussels'),
    );
    expect(root.querySelector('[data-payment-advice]')).toBeNull();
    expect(text()).toContain('Advice only. Flie does not block or make a payment');
  });

  it('warns of a stale check that reported an obligation, without computing an amount', async () => {
    await render();
    await choose('#payment-company', '0417497106');
    expect(advice()).toEqual(['stale', 'obligation']);
    expect(text()).toContain('Paying Facades Example (synthetic)');
    expect(text()).toContain('Before you pay');
    expect(text()).toContain('older than your company’s stale period of 1 days');
    expect(text()).toContain('After a fresh check, Flie proposes the amounts');
    expect(root.querySelector('[data-withholding-proposal]')).toBeNull();
    expect(text()).toMatch(/\(2[01] days before the payment\)/);
    expect(text()).not.toContain('€');
  });

  it('chooses the company from the link and states a check on the payment day as a fact', async () => {
    await render('0876.543.270');
    expect(advice()).toEqual(['same-day']);
    expect(root.querySelector('[data-advice="same-day"] .badge')).toBeNull();
    expect(text()).toContain('not a clearance');
    const latest = root.querySelector('[data-latest-check]')?.textContent.replace(/\s+/g, ' ');
    expect(latest).toContain('Reported: no obligation to withhold');
    expect(latest).toContain('(the day of payment) by Alex Admin (demo)');
    expect(latest).toContain('Evidence: SYNTH-CHECK-0001');
    expect(latest).toContain('for Flats (synthetic)');
    const record = root.querySelector<HTMLAnchorElement>('[data-payment-advice] a');
    expect(record?.getAttribute('href')).toBe(
      '/withholding-checks?number=0876.543.270&name=Roofing%20Example%20(synthetic)',
    );
  });

  it('says when no check is known, and judges an earlier payment by the checks of that day', async () => {
    await render();
    await choose('#payment-company', '0102030439');
    expect(advice()).toEqual(['none']);
    expect(text()).toContain('Flie can’t tell whether you must withhold');

    await choose('#payment-company', '0417497106');
    await choose('#payment-day', shiftDays(localToday('Europe/Brussels'), -25));
    expect(advice()).toEqual(['none', 'later']);
    expect(text()).toContain('Checks recorded after this day: 1.');
  });

  it('asks for a day when the field is cleared, and shows no advice without one', async () => {
    await render('0876543270');
    await choose('#payment-day', '');
    expect(root.querySelector('[data-payment-advice]')).toBeNull();
    expect(text()).toContain('Choose the day of the payment.');
  });
});
