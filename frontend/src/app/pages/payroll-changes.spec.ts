import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { PayrollChanges } from './payroll-changes';
import type { ChangedWeek } from './payroll-given-rules';

// BC35, BC53, ADR 0199: what changed after a week was given to payroll; synthetic people.
const URL = '/api/v1/payroll/given/changes';
const AT = '2026-06-20T08:00:00.000Z';
const week = (workerId: string, weekStart: string, kinds: ChangedWeek['kinds']): ChangedWeek => ({
  workerId,
  weekStart,
  approvedAt: `${weekStart}T09:00:00.000Z`,
  givenAt: '2026-06-19T08:00:00.000Z',
  kinds,
});

async function render(weeks: ChangedWeek[]) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  await TestBed.inject(I18n).loadPages();
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(PayrollChanges);
  fixture.detectChanges();
  http.expectOne(URL).flush({ at: AT, weeks });
  await settle(fixture);
  if (weeks.length > 0)
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Ann Example' },
        { id: 'w2', displayName: 'Bob Example' },
      ],
    });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const press = async (label: string): Promise<void> => {
    root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)?.click();
    await settle(fixture);
  };
  return { http, fixture, root, press };
}

describe('PayrollChanges', () => {
  it('shows nothing while nothing changed', async () => {
    const { root, http } = await render([]);
    expect(root.querySelector('section')).toBeNull();
    http.verify();
  });

  it('names each worker once with the kinds and the weeks, and opens the first', async () => {
    const { root, fixture, press } = await render([
      week('w2', '2026-06-08', ['travel-day']),
      week('w1', '2026-06-08', ['wage-category']),
      week('w1', '2026-06-01', ['leave', 'wage-category']),
    ]);
    const rows = [...root.querySelectorAll('[data-changed]')].map((row) => row.textContent);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain('Ann Example');
    expect(rows[0]).toContain('approved leave');
    expect(rows[0]).toContain('wage category');
    expect(rows[0]).toContain('2 weeks, from the week of 1 Jun 2026 to the week of 8 Jun 2026');
    expect(rows[1]).toContain('Week of 8 Jun 2026');
    const opened: string[] = [];
    fixture.componentInstance.weekChosen.subscribe((one) => opened.push(one));
    await press('Open the first changed week of Ann Example');
    expect(opened).toEqual(['2026-06-01']);
  });

  it('notes that payroll knows, up to the moment the list was read', async () => {
    const { http, fixture, root, press } = await render([
      week('w1', '2026-06-01', ['supplement-hours']),
      week('w2', '2026-06-01', ['travel-day']),
    ]);
    await press('Payroll knows the changes of Ann Example');
    const post = http.expectOne('/api/v1/payroll/given');
    expect(post.request.body).toEqual({
      given: true,
      told: AT,
      approvals: [
        { workerId: 'w1', weekStart: '2026-06-01', approvedAt: '2026-06-01T09:00:00.000Z' },
      ],
    });
    post.flush({ given: true, count: 1 });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Ann Example');
    expect(root.querySelectorAll('[data-changed]')).toHaveLength(1);
    await press('Payroll knows the changes of Bob Example');
    http
      .expectOne('/api/v1/payroll/given')
      .flush({ reason: 'week-changed' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('nothing was noted');
    expect(root.querySelectorAll('[data-changed]')).toHaveLength(1);
  });
});
