import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { starterTerms, wageCategoryOn, type WorkerWageCategory } from '../shared/wage-categories';
import { settle } from '../testing/settle';
import { WageCategories } from './wage-categories';

// BC35, ADR 0077: each worker's wage category, from a date; synthetic data.
const ANN = '11111111-1111-4111-8111-111111111111';
const PATH = '/api/v1/payroll/wage-categories';
const value = (
  id: string,
  category: WorkerWageCategory['category'],
  startsOn: string,
  crewLeader = false,
): WorkerWageCategory => ({ id, workerId: ANN, category, crewLeader, startsOn });

describe('wageCategoryOn', () => {
  it('takes the latest value on or before the day, and none before the first or after a stop', () => {
    const values = [
      value('a', 'II', '2026-02-02'),
      value('c', null, '2026-09-01'),
      value('b', 'II-A', '2026-06-10'),
    ];
    const on = (date: string) => wageCategoryOn(values, date)?.category ?? null;
    expect(on('2026-02-01')).toBeNull();
    expect(on('2026-06-09')).toBe('II');
    expect(on('2026-06-10')).toBe('II-A');
    expect(on('2026-09-01')).toBeNull();
  });
});

describe('starterTerms (arts. 4 and 5)', () => {
  const on = (values: WorkerWageCategory[], today = '2026-12-24') => starterTerms(values, today);

  it('gives nine months for category I, counted from its first day', () => {
    expect(on([value('b', 'I', '2026-06-01', true), value('a', 'I', '2026-05-31')])).toEqual({
      kind: 'assess',
      from: '2026-05-31',
      by: '2027-02-28',
    });
  });

  it('gives six and 24 months to who begins in I A, and only the 24 once II is recorded', () => {
    const first = value('a', 'I-A', '2026-02-02');
    expect(on([first])).toEqual({
      kind: 'trained',
      from: '2026-02-02',
      second: '2026-08-02',
      secondA: '2028-02-02',
    });
    expect(on([first, value('b', 'II', '2026-08-03')])).toMatchObject({
      second: null,
      secondA: '2028-02-02',
    });
  });

  it('says nothing after an assessment, in another category, after a stop or before the start', () => {
    expect(on([value('a', 'I', '2026-01-05'), value('b', 'I-A', '2026-09-01')])).toBeNull();
    expect(on([value('a', 'II', '2026-01-05')])).toBeNull();
    expect(on([value('a', 'I-A', '2026-01-05'), value('b', 'II-A', '2026-09-01')])).toBeNull();
    expect(on([value('a', 'I', '2026-01-05'), value('b', null, '2026-09-01')])).toBeNull();
    expect(on([value('a', 'I', '2027-01-04')])).toBeNull();
    expect(on([])).toBeNull();
  });
});

describe('WageCategories (BC35)', () => {
  let fixture: ComponentFixture<WageCategories>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => root().textContent.replace(/\s+/g, ' ');

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WageCategories);
    fixture.detectChanges();
    http.expectOne(PATH).flush({
      categories: [value('v1', 'II', '2020-01-06'), value('v2', 'II-A', '2021-03-01', true)],
    });
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: ANN, displayName: 'Ann (demo)', userId: null, active: true, erased: false },
        { id: 'gone', displayName: 'Former worker 1', userId: null, active: false, erased: true },
      ],
    });
    await settle(fixture);
  });

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  function set(selector: string, next: string): void {
    const field = root().querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = next;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  it('shows each worker’s category today and its history, and states no wage', () => {
    expect(root().querySelector('[data-current]')?.textContent).toBe('Category II A, leads a crew');
    expect(text()).toContain('Category II, from 6 Jan 2020');
    expect(text()).toContain('Flie does not show the minimum hourly wage');
    expect(text()).not.toContain('€');
    expect(root().querySelectorAll('#wage-worker option')).toHaveLength(2);
  });

  it('records a crew leader’s category from a date, and offers no crew for a foreman', async () => {
    set('#wage-worker', ANN);
    set('#wage-category', 'III');
    set('#wage-from', '2026-06-10');
    await settle(fixture);
    expect(text()).toContain('practised for at least three years');
    root().querySelector<HTMLInputElement>('input[type="checkbox"]')?.click();
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toMatchObject({
      workerId: ANN,
      category: 'III',
      crewLeader: true,
      startsOn: '2026-06-10',
    });
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(PATH).flush({ categories: [] });
    await settle(fixture);
    expect(root().querySelector('[role="status"]')?.textContent).toContain(
      'Recorded for Ann (demo): Category III, leads a crew, from 10 Jun 2026.',
    );
    set('#wage-category', 'foreman');
    await settle(fixture);
    expect(root().querySelector('input[type="checkbox"]')).toBeNull();
  });

  it('shows when a starter in category I is assessed', async () => {
    set('#wage-worker', ANN);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    http.expectOne({ method: 'POST', url: PATH }).flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    expect(root().querySelector('[data-starter]')).toBeNull();
    http.expectOne(PATH).flush({ categories: [value('v1', 'I', '2020-01-06')] });
    await settle(fixture);
    expect(root().querySelector('[data-starter]')?.textContent).toContain(
      'assess them by 6 Oct 2020 at the latest, 9 months after 6 Jan 2020',
    );
  });

  it('says how to correct a date that is taken, and removes a value', async () => {
    set('#wage-worker', ANN);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    http
      .expectOne({ method: 'POST', url: PATH })
      .flush({ reason: 'date-taken', status: 409 }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(PATH).flush({ categories: [value('v1', 'II', '2020-01-06')] });
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain('Remove it first');
    root().querySelector<HTMLButtonElement>('[data-worker] button')?.click();
    http.expectOne({ method: 'DELETE', url: `${PATH}/v1` }).flush({ removed: true });
    await settle(fixture);
    http.expectOne(PATH).flush({ categories: [] });
    await settle(fixture);
    expect(text()).toContain('No categories recorded yet.');
  });
});
