import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { claimDeclareBy, claimOrder, claimSteps, type WageClaim } from './wage-claim-rules';
import { WageClaims } from './wage-claims';

// BC82, ADR 0250: letters that claim a worker's wage; synthetic data.
const ANN = '11111111-1111-4111-8111-111111111111';
const today = localToday('Europe/Brussels');
const claim = (over: Partial<WageClaim> = {}): WageClaim => ({
  workerId: ANN,
  receivedOn: '2027-03-05',
  declaredOn: null,
  payrollOn: null,
  closedOn: null,
  ...over,
});

describe('the steps of a claim on a wage', () => {
  it('moves the last day for the declaration past a weekend', () => {
    // Day fifteen is Saturday 20 March 2027.
    expect(claimDeclareBy(claim())).toBe('2027-03-22');
    expect(claimSteps(claim(), [], '2027-03-22')).toEqual({
      declareBy: '2027-03-22',
      late: false,
      tellPayroll: true,
      earlier: 0,
    });
    expect(claimSteps(claim(), [], '2027-03-23').late).toBe(true);
  });

  it('asks nothing once the claim ended, and only what is left before', () => {
    const ended = claimSteps(claim({ closedOn: '2027-04-01' }), [], '2027-05-01');
    expect(ended).toEqual({ declareBy: null, late: false, tellPayroll: false, earlier: 0 });
    const declared = claimSteps(claim({ declaredOn: '2027-03-08' }), [], '2027-05-01');
    expect([declared.declareBy, declared.tellPayroll]).toEqual([null, true]);
  });

  it('counts the earlier claims of the same worker that still run', () => {
    const last = claim({ receivedOn: '2027-04-01' });
    const claims = [
      last,
      claim(),
      claim({ closedOn: '2027-03-20' }),
      claim({ receivedOn: '2027-04-02' }),
      claim({ workerId: 'other' }),
    ];
    expect(claimSteps(last, claims, '2027-04-02').earlier).toBe(1);
  });

  it('puts running claims first, the oldest on top', () => {
    const order = [
      claim({ receivedOn: '2026-01-01', closedOn: '2026-02-01' }),
      claim({ receivedOn: '2027-04-01' }),
      claim({ receivedOn: '2026-01-02', closedOn: '2026-03-01' }),
      claim(),
    ]
      .sort(claimOrder)
      .map(({ receivedOn }) => receivedOn);
    expect(order).toEqual(['2027-03-05', '2027-04-01', '2026-01-02', '2026-01-01']);
  });
});

describe('WageClaims', () => {
  let fixture: ComponentFixture<WageClaims>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function list(records: object[], enabled = true): Promise<void> {
    await settle(fixture);
    http.expectOne({ method: 'GET', url: '/api/v1/wage-claims' }).flush({ enabled, records });
    await settle(fixture);
  }
  async function open(records: object[], enabled = true): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WageClaims);
    root = fixture.nativeElement as HTMLElement;
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({
      workers: [
        {
          id: ANN,
          displayName: 'Ann (demo)',
          userId: null,
          active: false,
          erased: false,
          engagements: [
            { startsOn: '2025-02-03', endsOn: null },
            { startsOn: '2024-01-08', endsOn: '2024-06-28' },
          ],
        },
      ],
    });
    await list(records, enabled);
  }
  const fill = (id: string, value: string): void => {
    const field = must(root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`));
    field.value = value;
    field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
    fixture.detectChanges();
  };
  const submit = (): void => {
    must(root.querySelector('form')).dispatchEvent(new Event('submit', { cancelable: true }));
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('points to Company choices while it is off', async () => {
    await open([], false);
    expect(root.querySelector('[data-off] a')?.getAttribute('href')).toBe('/settings/choices');
    expect(root.querySelector('form')).toBeNull();
  });

  it('puts together the facts for the declaration, with the earlier claims that run', async () => {
    const at = (id: string, over: Partial<WageClaim>): object => ({
      ...claim(over),
      id,
      version: 1,
    });
    await open([
      at('letter-1', {}),
      at('letter-2', { receivedOn: '2027-04-01' }),
      at('letter-3', { closedOn: '2027-03-20' }),
    ]);
    const press = async (id: string): Promise<void> => {
      must(
        root.querySelector<HTMLButtonElement>(`[data-wage-claim="${id}"] [aria-expanded]`),
      ).click();
      await settle(fixture);
    };
    await press('letter-2');
    const paper = (): string => root.querySelector('.office-paper')?.textContent ?? '';
    expect(paper()).toContain('Facts for the declaration about Ann (demo)');
    expect(paper()).toContain('From 8 Jan 2024 to 28 Jun 2024\nSince 3 Feb 2025, still running');
    expect(paper()).toContain('Received 5 Mar 2027, from:');
    expect(paper()).not.toContain('None recorded in Flie.');
    // One sheet at a time; an ended claim needs none.
    await press('letter-1');
    expect(root.querySelectorAll('.office-paper')).toHaveLength(1);
    expect(paper()).toContain('None recorded in Flie.');
    expect(root.querySelector('[data-wage-claim="letter-3"] [aria-expanded]')).toBeNull();
    await press('letter-1');
    expect(paper()).toBe('');
  });

  it('says what a letter still asks, and sends only the days', async () => {
    const received = shiftDays(today, -1);
    const stored = { ...claim({ receivedOn: received }), id: 'letter-1', version: 1 };
    await open([stored]);
    const row = (): string => root.querySelector('[data-wage-claim]')?.textContent ?? '';
    expect(row()).toContain('Ann (demo)');
    expect(row()).toContain('Pass this letter to the payroll office now.');
    expect(row()).toContain('Declare by');
    const change = [...root.querySelectorAll('button')].find((button) =>
      button.getAttribute('aria-label')?.startsWith('Change Ann (demo)'),
    );
    must(change).click();
    await settle(fixture);
    fill('wage-claim-payroll', today);
    submit();
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/wage-claims/letter-1' });
    expect(request.request.body).toEqual({
      workerId: ANN,
      receivedOn: received,
      declaredOn: null,
      payrollOn: today,
      closedOn: null,
      version: 1,
    });
    request.flush({});
    await list([{ ...stored, payrollOn: today, version: 2 }]);
    expect(row()).toContain('Passed to the payroll office on');
    expect(root.querySelector('#register-notice')?.textContent).toContain('Saved.');
  });

  it('explains a day before the letter', async () => {
    await open([]);
    fill('wage-claim-worker', ANN);
    fill('wage-claim-received', today);
    fill('wage-claim-closed', shiftDays(today, -1));
    submit();
    http
      .expectOne({ method: 'POST', url: '/api/v1/wage-claims' })
      .flush(
        { code: 'validation', reason: 'before-received', field: 'closedOn' },
        { status: 422, statusText: 'Unprocessable' },
      );
    await list([]);
    expect(root.querySelector('#register-notice')?.getAttribute('role')).toBe('alert');
  });
});
