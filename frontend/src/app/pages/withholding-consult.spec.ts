import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import {
  checkOf,
  WithholdingConsult,
  type ConsultedCheck,
  type RetainmentReading,
} from './withholding-consult';

const NUMBER = '0876543270';
const READ: Extract<RetainmentReading, { outcome: 'read' }> = {
  mode: 'production',
  companyNumber: NUMBER,
  consultedAt: '2026-12-23T09:00:00.000Z',
  outcome: 'read',
  status: {
    reference: 'SYNTH0001KZ',
    social: { situation: 'not-in-domain', percentage: 0, validUntil: '2027-01-28' },
    tax: { situation: 'obligation', percentage: 15, validUntil: null },
  },
};
const NONE = { situation: 'no-obligation', percentage: 0, validUntil: null } as const;
const OWED = (percentage: number) =>
  ({ situation: 'obligation', percentage, validUntil: null }) as const;

describe('WithholdingConsult', () => {
  let fixture: ComponentFixture<WithholdingConsult>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let used: ConsultedCheck[];

  function render(number: string | null, mode: RetainmentReading['mode'] = 'production'): void {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WithholdingConsult);
    fixture.componentRef.setInput('companyNumber', number);
    fixture.componentRef.setInput('mode', mode);
    used = [];
    fixture.componentInstance.use.subscribe((check) => used.push(check));
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
  }
  const button = (label: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll('button')].find((item) => item.textContent.trim() === label);
  async function answer(reading: RetainmentReading): Promise<void> {
    button('Ask the service')?.click();
    const request = http.expectOne('/api/v1/withholding-consultations');
    expect(request.request.body).toEqual({ companyNumber: NUMBER });
    request.flush(reading);
    await settle(fixture);
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('asks only when pressed, shows both parts and fills in the check', async () => {
    render(NUMBER);
    http.expectNone('/api/v1/withholding-consultations');
    await answer(READ);
    expect(root.querySelector('[data-part="social"]')?.textContent).toMatch(/grey.*28 Jan 2027/s);
    expect(root.querySelector('[data-part="tax"]')?.textContent).toContain('15%');
    button('Fill in this answer')?.click();
    expect(used).toEqual([
      {
        consultedAt: READ.consultedAt,
        outcome: 'obligation',
        evidence:
          'BillRetainment SYNTH0001KZ; RSZ/ONSS: not-in-domain (2027-01-28); FOD/SPF: obligation 15%',
      },
    ]);
  });

  it('drops the answer when the form names another company', async () => {
    render(NUMBER);
    await answer(READ);
    fixture.componentRef.setInput('companyNumber', '0417497106');
    await settle(fixture);
    expect(root.querySelector('[data-part]')).toBeNull();
    expect(button('Fill in this answer')).toBeUndefined();
  });

  it('never offers an answer from the simulation as a check, and marks test data', async () => {
    render(NUMBER, 'simulation');
    await answer({ ...READ, mode: 'simulation' });
    expect(root.querySelector('[data-part="tax"]')).not.toBeNull();
    expect(button('Fill in this answer')).toBeUndefined();
    expect(checkOf(READ, true).evidence).toMatch(/^TEST; /);
  });

  it.each([
    [{ kind: 'refused', code: 'tooManyRequests' }, 'tooManyRequests'],
    [{ kind: 'unavailable', note: 'timeout' }, 'That is not “no obligation”'],
    [{ kind: 'unavailable', note: 'no-token' }, 'BillRetainment settings'],
    [{ kind: 'unreadable' }, 'not in the published form'],
  ] as const)('says why there is no answer: %o', async (failure, text) => {
    render(NUMBER);
    await answer({
      mode: 'production',
      companyNumber: NUMBER,
      consultedAt: READ.consultedAt,
      outcome: 'failed',
      failure,
    });
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(text);
    expect(button('Fill in this answer')).toBeUndefined();
  });

  it('ticks debts on a proposed withholding, and fills in no check there', async () => {
    render(NUMBER);
    fixture.componentRef.setInput('forPayment', true);
    const debts: unknown[] = [];
    fixture.componentInstance.useDebts.subscribe((shown) => debts.push(shown));
    await answer(READ);
    expect(button('Fill in this answer')).toBeUndefined();
    button('Tick these debts')?.click();
    expect(debts).toEqual([{ rsz: false, tax: true, rsvz: false }]);
  });

  it.each([
    ['production', NONE, NONE, 'none'],
    ['production', OWED(50), OWED(15), 'unknown'],
    ['simulation', OWED(35), OWED(15), null],
  ] as const)('offers no debts to tick: %s %o %o', async (mode, social, tax, said) => {
    render(NUMBER, mode);
    fixture.componentRef.setInput('forPayment', true);
    await answer({ ...READ, mode, status: { reference: null, social, tax } });
    expect(button('Tick these debts')).toBeUndefined();
    expect(root.querySelector('[data-debts]')?.getAttribute('data-debts') ?? null).toBe(said);
  });

  it('needs a valid number first', () => {
    render(null);
    expect(button('Ask the service')?.disabled).toBe(true);
    expect(root.textContent).toContain('Fill in a valid company number first.');
  });

  it('keeps the evidence within what a check can hold', () => {
    const part = { situation: 'not-in-domain', percentage: 0, validUntil: '2027-01-28' } as const;
    const longest = {
      ...READ,
      status: { reference: 'A'.repeat(40), social: part, tax: part },
    };
    expect(checkOf(longest, true).evidence.length).toBeLessThanOrEqual(200);
    expect(checkOf(longest, false).outcome).toBe('no-obligation');
  });
});
