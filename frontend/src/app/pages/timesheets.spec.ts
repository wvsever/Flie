import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { TimesheetRow } from '../api/models';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { Timesheets } from './timesheets';

const ROW: TimesheetRow = {
  workerId: 'w1',
  workerName: 'Robin Worker',
  employerName: 'Example Construction',
  state: 'submitted',
  revision: '4.1',
  approvedRevision: null,
  approvedAt: null,
  complete: true,
  dailyMs: [8.5 * 3_600_000, 8 * 3_600_000, 0, 0, 0, 0, 0],
  totalMs: 16.5 * 3_600_000,
  sessionCount: 2,
  openSessions: 0,
  pendingSiteSessions: 0,
};

async function render(role: 'admin' | 'supervisor', rows: TimesheetRow[], link = '/') {
  history.replaceState(null, '', link);
  TestBed.configureTestingModule({
    imports: [Timesheets],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  TestBed.inject(Session).user.set({ id: 'u', displayName: 'Reviewer', role });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Timesheets);
  fixture.detectChanges();
  http
    .expectOne((request) => request.url.startsWith('/api/v1/timesheets?week='))
    .flush({ timesheets: rows });
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}

describe('Timesheets', () => {
  it('shows hours per day as h:mm with the total, and approves at the reviewed revision', async () => {
    const { http, root } = await render('supervisor', [ROW]);
    const cells = [...root.querySelectorAll('tbody td')].map((cell) => cell.textContent.trim());
    expect(cells).toEqual(['8:30', '8:00', '–', '–', '–', '–', '–', '16:30']);
    expect(root.textContent).toContain('Handed in');
    [...root.querySelectorAll('button')]
      .find((button) => button.textContent.includes('Approve week'))
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/timesheets/approve' });
    expect(request.request.body).toMatchObject({ workerId: 'w1', revision: '4.1' });
    expect((request.request.body as { week: string }).week).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it.each([
    [{ openSessions: 1 }, 'still running'],
    [{ pendingSiteSessions: 1 }, 'no site yet'],
    [{ complete: false }, 'an administrator approves it'],
  ])('explains why %j cannot be approved and offers no button', async (change, text) => {
    const { root } = await render('supervisor', [{ ...ROW, ...change }]);
    expect(root.textContent).toContain(text);
    expect(
      [...root.querySelectorAll('button')].some((button) =>
        button.textContent.includes('Approve week'),
      ),
    ).toBe(false);
  });

  it('approves all ready weeks with the per-row request, and leaves the rest as they are', async () => {
    const kim = { ...ROW, workerId: 'w2', workerName: 'Kim Roofer', revision: '7.2' };
    const lee = { ...ROW, workerId: 'w3', workerName: 'Lee Mason', revision: '2.1' };
    const running = { ...ROW, workerId: 'w4', workerName: 'Sam Running', openSessions: 1 };
    const { http, fixture, root } = await render('supervisor', [ROW, kim, lee, running]);
    const all = [...root.querySelectorAll('button')].find((button) =>
      button.textContent.includes('Approve all ready weeks'),
    );
    expect(all?.textContent).toContain('(3)');
    all?.click();
    await settle(fixture);
    for (const [row, status] of [
      [ROW, 200],
      [kim, 409],
      [lee, 200],
    ] as const) {
      const request = http.expectOne({ method: 'POST', url: '/api/v1/timesheets/approve' });
      expect(request.request.body).toMatchObject({
        workerId: row.workerId,
        revision: row.revision,
      });
      if (status === 200) request.flush({});
      else
        request.flush(
          { status: 409, reason: 'stale-revision' },
          { status: 409, statusText: 'Conflict' },
        );
      await settle(fixture);
    }
    http
      .expectOne((request) => request.url.startsWith('/api/v1/timesheets?week='))
      .flush({ timesheets: [{ ...ROW, state: 'approved' }, kim, { ...lee, state: 'approved' }] });
    await settle(fixture);
    expect(root.textContent).toContain('Weeks approved: 2 of 3.');
  });

  it('offers no bulk approval for a single ready week', async () => {
    const { root } = await render('supervisor', [ROW]);
    expect(root.textContent).not.toContain('Approve all ready weeks');
  });

  it('offers the CSV download to administrators only', async () => {
    const admin = await render('admin', [ROW]);
    expect(admin.root.querySelector('a[download]')?.getAttribute('href')).toMatch(
      /^\/api\/v1\/timesheets\/export\?week=\d{4}-\d{2}-\d{2}$/,
    );
    TestBed.resetTestingModule();
    const supervisor = await render('supervisor', [ROW]);
    expect(supervisor.root.querySelector('a[download]')).toBeNull();
  });

  it('names a day recorded as not worked because of the weather that also has time', async () => {
    const kim = { ...ROW, workerId: 'w2', workerName: 'Kim Roofer' };
    const { http, fixture, root } = await render('supervisor', [ROW, kim]);
    const request = http.expectOne((one) => one.url.startsWith('/api/v1/weather-stops?from='));
    const monday = /from=([\d-]+)/.exec(request.request.url)?.[1] ?? '';
    const time = [{ startedAt: `${monday}T06:00:00.000Z`, endedAt: null, here: true }];
    const stop = (kind: string, workerId: string, recorded: typeof time) => ({
      id: crypto.randomUUID(),
      worksiteId: 's1',
      siteLabel: 'Harbour Lane 12',
      date: monday,
      kind,
      weather: 'frost',
      withdrawn: false,
      workers: [{ workerId, workerName: 'x', employerName: null, planned: [], recorded }],
    });
    // Kim's day has no time, and a stop after the work had started is no contradiction.
    request.flush({
      stops: [
        stop('told-not-to-come', 'w1', time),
        stop('could-not-start', 'w2', []),
        stop('stopped', 'w2', time),
      ],
    });
    await settle(fixture);
    const hints = [...root.querySelectorAll('[data-testid="weather-day-hint"]')];
    expect(hints).toHaveLength(1);
    expect(hints[0]?.closest('li')?.textContent).toContain('Robin Worker');
    expect(hints[0]?.textContent).toContain('not worked because of the weather');
    // Advice only: both weeks can still be approved.
    expect(root.textContent).toContain('Approve all ready weeks (2)');
  });

  it('opens the week named in a link from the overview', async () => {
    TestBed.configureTestingModule({
      imports: [Timesheets],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'timesheets', component: Timesheets }]),
      ],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Reviewer', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const { RouterTestingHarness } = await import('@angular/router/testing');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/timesheets?week=2026-06-03');
    http.expectOne('/api/v1/timesheets?week=2026-06-01').flush({ timesheets: [] });
  });
});
