import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { CatchUpRestPage } from './catch-up-rest';

// BC22, ADR 0044 amendment: the catch-up rest ledger, worked out in the browser; synthetic data.
const H = 3_600_000;
const row = (workerId: string, workerName: string, sundayMs: number) => ({
  workerId,
  workerName,
  dailyMs: [0, 0, 0, 0, 0, 0, sundayMs],
});

describe('CatchUpRestPage (BC22)', () => {
  let fixture: ComponentFixture<CatchUpRestPage>;
  let http: HttpTestingController;

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('lists Sunday work as owed, given by a marked rest day, and overdue without one', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CatchUpRestPage);
    fixture.detectChanges();
    await settle(fixture);

    const thisMonday = mondayOf(localToday('Europe/Brussels'));
    const twoWeeksAgo = shiftDays(thisMonday, -14);
    const sunday = shiftDays(twoWeeksAgo, 6);
    for (const request of http.match((r) => r.url.startsWith('/api/v1/timesheets?week='))) {
      const week = request.request.url.split('=')[1];
      request.flush({
        timesheets:
          week === twoWeeksAgo
            ? [
                row('w-ann', 'Ann (demo)', 5 * H),
                row('w-bo', 'Bo (demo)', 3 * H),
                row('w-cis', 'Cis (demo)', 5 * H),
              ]
            : [],
      });
    }
    const plans = http.match((r) => r.url.startsWith('/api/v1/plan?'));
    expect(plans.length).toBe(2);
    plans[0]?.flush({
      absences: [
        // Ann's day off two days after the Sunday, marked as catch-up rest on the plan.
        {
          workerId: 'w-ann',
          date: shiftDays(sunday, 2),
          startsAt: '07:30',
          endsAt: '16:00',
          category: null,
          catchUpRest: true,
        },
        // Cis worked more than four hours, and only an afternoon is planned.
        {
          workerId: 'w-cis',
          date: shiftDays(sunday, 2),
          startsAt: '13:00',
          endsAt: '16:00',
          category: null,
          catchUpRest: true,
        },
        // Bo's ordinary absence does not count.
        { workerId: 'w-bo', date: shiftDays(sunday, 1), category: null, catchUpRest: false },
        // Nor does his construction catch-up rest, which is listed apart.
        {
          workerId: 'w-bo',
          workerName: 'Bo (demo)',
          date: shiftDays(sunday, 3),
          category: 'compensatory-rest',
          catchUpRest: false,
          constructionCatchUp: true,
        },
      ],
    });
    plans[1]?.flush({ absences: [] });
    http.expectOne((r) => r.url.startsWith('/api/v1/calendar?')).flush({ entries: [] });
    await settle(fixture);
    await settle(fixture);

    const root = fixture.nativeElement as HTMLElement;
    const states = [...root.querySelectorAll('li[data-state]')].map((li) => [
      li.querySelector('.row-title')?.textContent.trim().split(' · ')[0],
      li.getAttribute('data-state'),
    ]);
    expect(states).toEqual([
      ['Bo (demo)', 'overdue'],
      ['Cis (demo)', 'overdue'],
      ['Ann (demo)', 'granted'],
    ]);
    expect(root.textContent).toContain('at least half a day of catch-up rest');
    const short = [...root.querySelectorAll('[data-short]')].map((one) => one.textContent);
    expect(short).toHaveLength(1);
    expect(short[0]).toContain('Only half a day of rest is planned');
    expect(root.textContent).toContain('Overdue: 2 · Open: 0 · Given: 1');
    const apart = root.querySelector('[data-construction-rest]');
    expect(apart?.querySelectorAll('li').length).toBe(1);
    expect(apart?.textContent).toContain('Bo (demo)');
    expect(root.querySelector('button')).toBeNull();
  });
});
