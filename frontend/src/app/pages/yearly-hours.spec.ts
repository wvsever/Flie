import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { YearlyHoursPage } from './yearly-hours';

// BC22, ADR 0044: the yearly counts of royal decree no. 213, art. 7, worked out in the browser;
// synthetic data.
const H = 3_600_000;

describe('YearlyHoursPage (BC22)', () => {
  let fixture: ComponentFixture<YearlyHoursPage>;
  let http: HttpTestingController;

  // A fixed day well into a year: in the first days of January the last full week, and even this
  // week's Thursday, can still belong to the year before.
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-09-16T10:00:00Z') });
  });

  afterEach(() => {
    vi.useRealTimers();
    for (const request of http.match('/api/v1/worker-categories'))
      request.flush({ error: 'forbidden' }, { status: 403, statusText: 'Forbidden' });
    // The counters below the list (ADR 0168) have their own spec; here they get no further.
    http.match('/api/v1/company-choices');
    http.verify();
    fixture.destroy();
  });

  it('reads the weeks of the year four at a time and lists Saturday and long days', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(YearlyHoursPage);
    fixture.detectChanges();
    await settle(fixture);

    const today = localToday('Europe/Brussels');
    const year = today.slice(0, 4);
    const thisMonday = mondayOf(today);
    // A week wholly in this year: the one before, unless it began in the year before.
    const busy =
      shiftDays(thisMonday, -7).slice(0, 4) === year ? shiftDays(thisMonday, -7) : thisMonday;
    const first = mondayOf(`${year}-01-01`);
    const expected = Math.round(
      (Date.parse(`${thisMonday}T00:00:00Z`) - Date.parse(`${first}T00:00:00Z`)) / (7 * 86_400_000),
    );

    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [] });
    const weeks: string[] = [];
    for (;;) {
      const pending = http.match((r) => r.url.startsWith('/api/v1/timesheets?week='));
      if (pending.length === 0) break;
      expect(pending.length).toBeLessThanOrEqual(4);
      for (const request of pending) {
        const week = request.request.url.split('=')[1] ?? '';
        weeks.push(week);
        request.flush({
          timesheets:
            week === busy
              ? [
                  {
                    workerId: 'w-ann',
                    workerName: 'Ann (demo)',
                    // A 12-hour Thursday and 6 hours on Saturday.
                    dailyMs: [8 * H, 8 * H, 8 * H, 12 * H, 8 * H, 6 * H, 0],
                  },
                ]
              : [],
        });
      }
      await settle(fixture);
    }
    expect(weeks[0]).toBe(first);
    expect(weeks).toContain(busy);
    expect(weeks.length).toBeGreaterThanOrEqual(expected);
    await settle(fixture);

    const root = fixture.nativeElement as HTMLElement;
    const row = root.querySelector('li[data-worker="w-ann"]');
    expect(row?.textContent).toContain('Ann (demo)');
    expect(row?.textContent).toContain('Saturday hours: 6:00 of 96');
    expect(row?.textContent).toContain('of 180');
    expect(row?.textContent).toContain('More than 1:30 above the day limit (8 hours, or 9');
    // No 9-hour day is recorded, so the count from 8 hours is the same and not repeated.
    expect(row?.textContent).not.toContain('Stricter count');
    expect(root.textContent).not.toContain('Stricter count');
    expect(row?.textContent).not.toContain('Above the 96 Saturday hours');
    // Four extra hours: the prior agreement for the first 130 is named from the first extra
    // hour (art. 7 § 1, fifth para.), the 50 beyond only above 130 (Fable review, 7 December 2026).
    expect(row?.textContent).toContain('The first 130 extra hours need the prior agreement');
    expect(row?.textContent).not.toContain('Above 130 extra hours');
    expect(root.textContent).toContain('blue-collar workers');
    expect(root.textContent).toContain('Workers: 1');
    expect(root.textContent).toContain('Royal decree no. 213 of 26 September 1983, art. 7');
    expect(root.textContent).toContain('joint committee 124 (construction)');
    // Advice only: no action besides choosing the year.
    expect(root.querySelector('button')).toBeNull();
    expect(root.querySelectorAll('select option').length).toBe(2);
  });

  it('counts the 130 hours without Saturday hours and names both conditions above 180', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(YearlyHoursPage);
    fixture.detectChanges();
    await settle(fixture);
    const flushAll = async (): Promise<void> => {
      for (;;) {
        const pending = http.match((r) => r.url.startsWith('/api/v1/timesheets?week='));
        if (pending.length === 0) break;
        for (const request of pending)
          request.flush({
            timesheets: [
              // 10 hours Monday to Friday: 10 extra hours a week.
              {
                workerId: 'w-ann',
                workerName: 'Ann (demo)',
                dailyMs: [10 * H, 10 * H, 10 * H, 10 * H, 10 * H, 0, 0],
              },
              // 8 hours each Saturday only: Saturday hours, no extra hours.
              { workerId: 'w-bo', workerName: 'Bo (demo)', dailyMs: [0, 0, 0, 0, 0, 8 * H, 0] },
            ],
          });
        await settle(fixture);
      }
    };
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [] });
    await flushAll();
    // The year before has every week, so the counts pass 180 hours.
    const select = (fixture.nativeElement as HTMLElement).querySelector('select');
    if (select === null) throw new Error('no year select');
    select.value = select.options[1]?.value ?? '';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [] });
    await flushAll();
    await settle(fixture);

    const root = fixture.nativeElement as HTMLElement;
    const ann = root.querySelector('li[data-worker="w-ann"]')?.textContent ?? '';
    expect(ann).toContain('Above the 180 hours a year.');
    expect(ann).toContain('The first 130 extra hours need the prior agreement');
    expect(ann).toContain('Above 130 extra hours');
    const bo = root.querySelector('li[data-worker="w-bo"]')?.textContent ?? '';
    expect(bo).toContain('Above the 96 Saturday hours a year.');
    expect(bo).toContain('Above the 180 hours a year.');
    // Saturday hours are deducted from the 180 only (art. 7 § 2), not counted in the 130.
    expect(bo).not.toContain('130');
    expect(root.textContent).toContain('Above 130 extra hours: 1');
  });

  it('shows the stricter count from 8 hours as well on a recorded 9-hour day', async () => {
    // Owner decision, 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4).
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(YearlyHoursPage);
    fixture.detectChanges();
    await settle(fixture);

    const today = localToday('Europe/Brussels');
    const year = today.slice(0, 4);
    const thisMonday = mondayOf(today);
    const busy =
      shiftDays(thisMonday, -7).slice(0, 4) === year ? shiftDays(thisMonday, -7) : thisMonday;
    http.expectOne('/api/v1/working-time/arrangements').flush({
      arrangements: [
        {
          id: 'a-nine',
          kind: 'nine-hour-day',
          workerId: null,
          startsOn: `${year}-01-01`,
          endsOn: null,
          weeklyMinutes: null,
          reference: null,
        },
      ],
    });
    for (;;) {
      const pending = http.match((r) => r.url.startsWith('/api/v1/timesheets?week='));
      if (pending.length === 0) break;
      for (const request of pending)
        request.flush({
          timesheets: request.request.url.endsWith(busy)
            ? [
                {
                  workerId: 'w-ann',
                  workerName: 'Ann (demo)',
                  // 10 hours Monday: 1 hour above 9, 2 above 8, and above 9:30 but not 10:30.
                  dailyMs: [10 * H, 8 * H, 8 * H, 8 * H, 0, 0, 0],
                },
              ]
            : [],
        });
      await settle(fixture);
    }
    await settle(fixture);

    const root = fixture.nativeElement as HTMLElement;
    const row = root.querySelector('li[data-worker="w-ann"]')?.textContent ?? '';
    expect(row).toContain(
      'Counted from 9 hours on recorded 9-hour days, Saturdays included: 1:00 of 180',
    );
    expect(row).toContain('Stricter count, from 8 hours on recorded 9-hour days too: 2:00 of 180');
    expect(row).toContain('of which 2:00 extra hours against the first 130');
    expect(row).toContain('The saved texts do not settle which count applies');
    expect(row).not.toContain('More than 1:30 above the day limit');
    expect(row).toContain('More than 9:30 on a recorded 9-hour day');
    expect(root.textContent).toContain('Stricter count from 8 hours on recorded 9-hour days');
  });

  it('shows an error when a week cannot be read', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(YearlyHoursPage);
    fixture.detectChanges();
    await settle(fixture);

    http
      .expectOne('/api/v1/working-time/arrangements')
      .flush({}, { status: 500, statusText: 'Server Error' });
    const [failing, ...rest] = http.match((r) => r.url.startsWith('/api/v1/timesheets?week='));
    failing?.flush({}, { status: 500, statusText: 'Server Error' });
    for (const request of rest) request.flush({ timesheets: [] });
    for (;;) {
      await settle(fixture);
      const pending = http.match((r) => r.url.startsWith('/api/v1/timesheets?week='));
      if (pending.length === 0) break;
      for (const request of pending) request.flush({ timesheets: [] });
    }
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.querySelector('li[data-worker]')).toBeNull();
  });

  // BC29, ADR 0050 amendment (item 178): royal decree no. 213 is for PC 124 manual workers.
  it('leaves out other staff and words unknown workers "if this worker is under PC 124"', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(YearlyHoursPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/worker-categories').flush({
      engagements: [
        { workerId: 'w-ann', startsOn: '2020-01-01', endsOn: null, workerCategory: 'manual' },
        { workerId: 'w-bo', startsOn: '2020-01-01', endsOn: null, workerCategory: 'other' },
      ],
      manualCommittee: [{ committee: '124', startsOn: '2020-01-01' }],
    });
    http.expectOne('/api/v1/working-time/arrangements').flush({ arrangements: [] });
    const saturday = [0, 0, 0, 0, 0, 6 * H, 0];
    for (;;) {
      const pending = http.match((r) => r.url.startsWith('/api/v1/timesheets?week='));
      if (pending.length === 0) break;
      for (const request of pending)
        request.flush({
          timesheets: [
            { workerId: 'w-ann', workerName: 'Ann (demo)', dailyMs: saturday },
            { workerId: 'w-bo', workerName: 'Bo (demo)', dailyMs: saturday },
            { workerId: 'w-cy', workerName: 'Cy (demo)', dailyMs: saturday },
          ],
        });
      await settle(fixture);
    }
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('li[data-worker="w-ann"]')).not.toBeNull();
    expect(root.querySelector('li[data-worker="w-bo"]')).toBeNull();
    expect(root.querySelector('[data-testid="pc124-left-out"]')?.textContent).toContain(
      'Left out: 1 workers',
    );
    expect(root.querySelector('li[data-worker="w-ann"] [data-testid="pc124-if"]')).toBeNull();
    expect(
      root.querySelector('li[data-worker="w-cy"] [data-testid="pc124-if"]')?.textContent,
    ).toContain('If this worker is under PC 124');
  });
});
