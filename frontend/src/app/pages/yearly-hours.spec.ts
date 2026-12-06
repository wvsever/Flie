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

  afterEach(() => {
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
    expect(row?.textContent).toContain('More than 1:30 above the day limit on');
    expect(row?.textContent).not.toContain('Above the 96 Saturday hours');
    expect(root.textContent).toContain('Workers: 1');
    expect(root.textContent).toContain('Royal decree no. 213 of 26 September 1983, art. 7');
    expect(root.textContent).toContain('joint committee 124 (construction)');
    // Advice only: no action besides choosing the year.
    expect(root.querySelector('button')).toBeNull();
    expect(root.querySelectorAll('select option').length).toBe(2);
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
});
