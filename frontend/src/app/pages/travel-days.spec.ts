import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import {
  belowAllowance,
  parseKilometres,
  totalKilometres,
  travelCsv,
  type TravelDay,
  type TravelRole,
} from '../shared/travel-days';
import { settle } from '../testing/settle';
import { TravelDays } from './travel-days';
import type { TravelYear } from './travel-year';

// BC35, ADR 0077 amendment: each worker's daily travel; synthetic data.
const ANN = '11111111-1111-4111-8111-111111111111';
const BOB = '22222222-2222-4222-8222-222222222222';
const CAS = '33333333-3333-4333-8333-333333333333';
const PATH = '/api/v1/payroll/travel-days';
const day = (id: string, date: string, role: TravelRole, kilometres: number): TravelDay => ({
  id,
  workerId: ANN,
  date,
  role,
  kilometres,
});

describe('travel day rules', () => {
  it('reads kilometres with a comma or a point and at most one decimal', () => {
    expect(['42', '42,5', ' 42.5 ', '2000'].map(parseKilometres)).toEqual([42, 42.5, 42.5, 2000]);
    for (const text of ['', '0', '-3', '4,25', '2000,1', '1.000,5', 'ten'])
      expect(parseKilometres(text)).toBeNull();
  });

  it('adds a mixed trip exactly, and calls only days under 10 km short', () => {
    const mixed = [day('a', '2026-06-01', 'train', 0.1), day('b', '2026-06-01', 'own', 0.2)];
    expect(totalKilometres(mixed)).toBe(0.3);
    expect(belowAllowance(mixed)).toBe(true);
    expect(belowAllowance([day('a', '2026-06-01', 'own', 9.9)])).toBe(true);
    expect(belowAllowance([day('a', '2026-06-01', 'own', 10)])).toBe(false);
    expect(belowAllowance([day('a', '2026-06-01', 'driver-staff', 4)])).toBe(false);
    expect(belowAllowance([day('a', '2026-06-01', 'bicycle', 4)])).toBe(false);
  });

  it('writes one line per day and role, with the article and the day’s total', () => {
    const csv = travelCsv(
      [
        day('b', '2026-06-02', 'driver-staff', 74),
        day('a', '2026-06-01', 'train', 58),
        day('c', '2026-06-01', 'own', 6.4),
      ],
      () => '=Ann',
    );
    expect(csv.split('\r\n')).toEqual([
      '"date","worker_id","worker_name","role","article","kilometres","day_kilometres"',
      `"2026-06-01","${ANN}","'=Ann","own","art. 5 § 3","6.4","64.4"`,
      `"2026-06-01","${ANN}","'=Ann","train","art. 5 § 2","58","64.4"`,
      `"2026-06-02","${ANN}","'=Ann","driver-staff","art. 5 § 5","74","74"`,
      '',
    ]);
  });
});

describe('TravelDays (BC35)', () => {
  let fixture: ComponentFixture<TravelDays>;
  let http: HttpTestingController;
  const thisMonth = localToday('Europe/Brussels').slice(0, 7);
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => root().textContent.replace(/\s+/g, ' ');
  /** Answers every open request for a year's count; off, as in a new installation. */
  const year = (enabled = false, workers: TravelYear['workers'] = []): void => {
    for (const request of http.match((r) => r.url.startsWith('/api/v1/payroll/travel-year')))
      request.flush({ year: 2026, thresholdKilometres: 28_500, enabled, workers });
  };
  const month = (value: string, days: TravelDay[], fromSite: object[] = []): void => {
    http.expectOne(`${PATH}?month=${value}`).flush({ month: value, days, fromSite });
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TravelDays);
    fixture.detectChanges();
    month(thisMonth, []);
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: ANN, displayName: 'Ann (demo)', userId: null, active: true, erased: false },
        { id: BOB, displayName: 'Bob (demo)', userId: null, active: true, erased: false },
        { id: CAS, displayName: 'Cas (demo)', userId: null, active: true, erased: false },
        { id: 'gone', displayName: 'Former worker 1', userId: null, active: false, erased: true },
      ],
    });
    await settle(fixture);
  });

  afterEach(() => {
    year();
    http.verify();
    fixture.destroy();
  });

  function set(selector: string, next: string, event?: string): void {
    const field = root().querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = next;
    field.dispatchEvent(
      new Event(event ?? (field instanceof HTMLSelectElement ? 'change' : 'input')),
    );
  }
  const submit = () => root().querySelector('form')?.dispatchEvent(new Event('submit'));

  it('names the supervisor who recorded a day from the site', async () => {
    set('#travel-month', '2026-06', 'change');
    month(
      '2026-06',
      [day('a', '2026-06-01', 'train', 58), day('b', '2026-06-02', 'own', 12)],
      [{ id: 'b', by: 'Sam (demo)' }],
    );
    await settle(fixture);
    const marks = [...root().querySelectorAll('[data-from-site]')];
    expect(marks.map((mark) => mark.textContent)).toEqual(['Entered from the site by Sam (demo)']);
  });

  it('shows a month per worker and day, notes a day under 10 km and states no amount', async () => {
    expect(text()).toContain('No travel recorded for this month.');
    set('#travel-month', '2026-06', 'change');
    month('2026-06', [
      day('a', '2026-06-01', 'train', 58),
      day('b', '2026-06-01', 'own', 6.4),
      day('c', '2026-06-02', 'own', 8),
    ]);
    await settle(fixture);
    expect(text()).toContain('72.4 km this month');
    expect(text()).toContain('1 Jun 2026: 64.4 km');
    expect(text()).toContain('Own transport, not the train, 6.4 km');
    expect(root().querySelectorAll('[data-short]')).toHaveLength(1);
    expect(text()).not.toContain('€');
    root().querySelector<HTMLButtonElement>('[data-worker] button')?.click();
    http.expectOne({ method: 'DELETE', url: `${PATH}/a` }).flush({ removed: true });
    await settle(fixture);
    month('2026-06', []);
    await settle(fixture);
    expect(root().querySelector('[role="status"]')?.textContent).toContain('Removed for Ann');
  });

  it('counts the year only once switched on, notes who reached 28,500 km and reads it again', async () => {
    set('#travel-month', '2026-06', 'change');
    month('2026-06', [day('a', '2026-06-01', 'own', 58)]);
    await settle(fixture);
    year();
    await settle(fixture);
    expect(root().querySelector('#travel-year-heading')).toBeNull();
    root().querySelector<HTMLButtonElement>('[data-worker] button')?.click();
    http.expectOne({ method: 'DELETE', url: `${PATH}/a` }).flush({ removed: true });
    await settle(fixture);
    month('2026-06', []);
    year(true, [
      { workerId: ANN, kilometres: 28_500 },
      { workerId: 'gone', kilometres: 28_499.9 },
    ]);
    await settle(fixture);
    expect(root().querySelector('#travel-year-heading')?.textContent).toContain('2026');
    expect(text()).toContain('28,500 of 28,500 km');
    expect(text()).toContain('28,499.9 of 28,500 km');
    expect(root().querySelectorAll('[data-reached]')).toHaveLength(1);
    expect(text()).toContain('by 31 March 2027');

    // The threshold starts in 2026: an earlier year asks nothing and shows nothing.
    set('#travel-month', '2025-12', 'change');
    month('2025-12', []);
    await settle(fixture);
    http.expectNone((r) => r.url.includes('travel-year'));
    expect(root().querySelector('#travel-year-heading')).toBeNull();
  });

  it('records a day, shows its month and keeps the trip for the next person', async () => {
    set('#travel-worker', ANN);
    set('#travel-date', '2026-06-10');
    set('#travel-role', 'driver-staff');
    set('#travel-km', '74,5');
    await settle(fixture);
    expect(text()).toContain('counts for the whole trip, also the part driven alone (art. 5 § 5)');
    submit();
    const request = http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toMatchObject({
      workerId: ANN,
      date: '2026-06-10',
      role: 'driver-staff',
      kilometres: 74.5,
    });
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    month('2026-06', []);
    await settle(fixture);
    expect(root().querySelector('[role="status"]')?.textContent).toContain('74.5 km, on 10 Jun');
    expect(root().querySelector<HTMLInputElement>('#travel-km')?.value).toBe('74,5');
  });

  it('records the same trip for a crew, and names who already had one', async () => {
    expect(root().querySelector('flie-crew-picker details')).toBeNull();
    set('#travel-worker', ANN);
    set('#travel-km', '40');
    await settle(fixture);
    const boxes = [...root().querySelectorAll<HTMLInputElement>('flie-crew-picker input')];
    expect(boxes).toHaveLength(2);
    for (const box of boxes) box.click();
    await settle(fixture);
    expect(text()).toContain('Same for others of the crew (2 chosen)');
    submit();
    const ids = new Set<unknown>();
    for (const workerId of [ANN, BOB, CAS]) {
      const request = http.expectOne({ method: 'POST', url: PATH });
      const body = request.request.body as Record<string, unknown>;
      expect(body).toMatchObject({ workerId, role: 'passenger', kilometres: 40 });
      ids.add(body['id']);
      if (workerId === BOB)
        request.flush({ reason: 'role-taken' }, { status: 409, statusText: 'Conflict' });
      else request.flush({}, { status: 201, statusText: 'Created' });
      await settle(fixture);
    }
    expect(ids.size).toBe(3);
    month(thisMonth, []);
    await settle(fixture);
    const notice = root().querySelector('[role="alert"]')?.textContent;
    expect(notice).toContain('Recorded for Ann (demo) and Cas (demo):');
    expect(notice).toContain('Not recorded for Bob (demo)');
  });

  it('stops at a failure and says for whom it was recorded', async () => {
    set('#travel-worker', ANN);
    set('#travel-km', '40');
    await settle(fixture);
    for (const box of root().querySelectorAll<HTMLInputElement>('flie-crew-picker input'))
      box.click();
    submit();
    http.expectOne({ method: 'POST', url: PATH }).flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne({ method: 'POST', url: PATH }).error(new ProgressEvent('error'));
    await settle(fixture);
    month(thisMonth, []);
    await settle(fixture);
    const notice = root().querySelector('[role="alert"]')?.textContent ?? '';
    expect(notice).toContain('Recorded for Ann (demo):');
    expect(notice).not.toContain('Bob');
    expect(notice.length).toBeGreaterThan('Recorded for Ann (demo): '.length + 20);
  });

  it('explains a distance it cannot read, and a total that is already there', async () => {
    set('#travel-worker', ANN);
    set('#travel-km', '12,34');
    submit();
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain('at most one decimal');
    set('#travel-km', '12');
    submit();
    http
      .expectOne({ method: 'POST', url: PATH })
      .flush({ reason: 'role-taken', status: 409 }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    month(thisMonth, []);
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain('Remove them first');
  });
});
