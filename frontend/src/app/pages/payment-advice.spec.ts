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

const HISTORY = '/api/v1/withholding-checks?companyNumber=0417497106';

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

  async function answerHistory(checks: readonly WithholdingCheck[]): Promise<void> {
    http.expectOne(HISTORY).flush({ ...LISTING, checks });
    await settle(fixture);
  }

  const advice = (): string[] =>
    [...root.querySelectorAll('[data-advice]')].map((li) => li.getAttribute('data-advice') ?? '');
  const text = (): string => root.textContent.replace(/\s+/g, ' ');

  afterEach(() => {
    // Only checks are read: the page stores nothing and sends nothing.
    // Whether a creditor claims this money (BC82, claim-warning in payment-holds.spec.ts).
    http.match('/api/v1/payment-holds/companies');
    http.match('/api/v1/bankruptcy-files/parties');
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
    // The listing holds only the latest check, so nothing is said before the earlier ones are read.
    expect(root.querySelector('[data-payment-advice]')).toBeNull();
    expect(text()).toContain('Reading this company’s earlier checks');
    await answerHistory([FACADES]);
    expect(advice()).toEqual(['none', 'later']);
    expect(text()).toContain('Checks recorded after this day: 1.');
  });

  it('finds the earlier check that counted on a past payment day, and reads the checks once', async () => {
    await render('0417497106');
    await choose('#payment-day', shiftDays(localToday('Europe/Brussels'), -30));
    const earlier: WithholdingCheck = {
      ...FACADES,
      id: 'c0',
      checkedAt: new Date(Date.now() - 30 * DAY).toISOString(),
      outcome: 'no-obligation',
      evidenceReference: 'SYNTH-CHECK-0000',
    };
    await answerHistory([FACADES, earlier]);
    expect(advice()).toEqual(['same-day', 'later']);
    expect(root.querySelector('[data-latest-check]')?.textContent).toContain('SYNTH-CHECK-0000');

    await choose('#payment-day', shiftDays(localToday('Europe/Brussels'), -31));
    expect(advice()).toEqual(['none', 'later']);
  });

  it('says nothing about the day when the earlier checks cannot be read, until a retry', async () => {
    await render('0417497106');
    await choose('#payment-day', shiftDays(localToday('Europe/Brussels'), -25));
    http
      .expectOne(HISTORY)
      .flush({ error: { code: 'internal' } }, { status: 500, statusText: 'Error' });
    await settle(fixture);
    expect(root.querySelector('[data-payment-advice]')).toBeNull();
    expect(text()).toContain('could not be read, so Flie says nothing about this day');
    root.querySelector<HTMLButtonElement>('[role="alert"] button')?.click();
    await answerHistory([FACADES]);
    expect(advice()).toEqual(['none', 'later']);
  });

  it('does not claim there was no check when older ones were left out of the answer', async () => {
    await render('0417497106');
    await choose('#payment-day', shiftDays(localToday('Europe/Brussels'), -25));
    await answerHistory(Array.from({ length: 200 }, (_, n) => ({ ...FACADES, id: `h${n}` })));
    expect(root.querySelector('[data-payment-advice]')).toBeNull();
    expect(root.querySelector('[data-history-cut]')?.textContent).toContain('latest 200 checks');
  });

  it('asks for a day when the field is cleared, and shows no advice without one', async () => {
    await render('0876543270');
    await choose('#payment-day', '');
    expect(root.querySelector('[data-payment-advice]')).toBeNull();
    expect(text()).toContain('Choose the day of the payment.');
  });
});
