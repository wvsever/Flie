import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { Dashboard } from '../api/models';
import { Session } from '../session/session.service';
import { localToday, shiftDays } from '../shared/today';
import { compliance, readyAnswer, shift, site, worker, worksite } from '../testing/ready-check';
import { settle } from '../testing/settle';
import { Overview } from './overview';

const FIGURES: Dashboard = {
  asOf: '2026-06-10T08:15:00.000Z',
  workingNow: [
    {
      workerId: 'w1',
      workerName: 'Kim',
      state: 'working',
      since: '2026-06-10T06:00:00.000Z',
      worksiteId: null,
      worksiteLabel: null,
    },
    {
      workerId: 'w2',
      workerName: 'Robin',
      state: 'on-break',
      since: '2026-06-10T05:30:00.000Z',
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane 12',
    },
  ],
  pendingSites: [{ workerId: 'w1', workerName: 'Kim', startedAt: '2026-06-10T06:00:00.000Z' }],
  awaitingApproval: [{ workerId: 'w2', workerName: 'Robin', week: '2026-06-01' }],
  awaitingAcceptance: [
    {
      id: 'o1',
      title: 'Replace gutter',
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane 12',
      assigneeName: 'Robin',
    },
  ],
};

describe('Overview', () => {
  async function render(figures: Dashboard | 'forbidden') {
    TestBed.configureTestingModule({
      imports: [Overview],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Sam', role: 'supervisor' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/dashboard');
    if (figures === 'forbidden')
      request.flush({ status: 403 }, { status: 403, statusText: 'Forbidden' });
    else request.flush(figures);
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('shows each figure with its count, the as-of time and links to resolve it', async () => {
    const { root } = await render(FIGURES);
    expect(root.textContent).toContain('As of 10:15');
    expect(root.textContent).toMatch(/Working now\s*2/);
    const rows = [...root.querySelectorAll('[aria-labelledby="overview-working-heading"] li')].map(
      (li) => li.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(rows).toEqual([
      'Kim site not chosen yet · since 08:00',
      'Robin Harbour Lane 12 · on a break since 07:30',
    ]);
    expect(root.textContent).toMatch(/Starts without a site\s*1/);
    const links = [...root.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    // Each figure's link, then today's obligations, the trips, the expense receipts and the purchases.
    expect(links).toEqual([
      '/timesheets?week=2026-06-01',
      '/sites/s1',
      '/obligations',
      '/trips',
      '/expense-receipts',
      '/purchases',
    ]);
  });

  it('says when there is nothing to do', async () => {
    const { root } = await render({
      ...FIGURES,
      workingNow: [],
      pendingSites: [],
      awaitingApproval: [],
      awaitingAcceptance: [],
    });
    expect(root.textContent).toContain('Nobody is working right now and nothing is waiting.');
    // The four counts still show, each at zero, without an empty list under them.
    expect([...root.querySelectorAll('.tile .count')].map((n) => n.textContent)).toEqual([
      '0',
      '0',
      '0',
      '0',
    ]);
    expect(root.querySelector('.rows')).toBeNull();
  });

  it('reports a refusal instead of empty figures', async () => {
    const { root } = await render('forbidden');
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.textContent).not.toContain('Working now');
  });

  describe('rate-limit alerts', () => {
    async function renderAs(
      role: 'admin' | 'supervisor',
      refusals: unknown[] | 'error' | null,
    ): Promise<{ root: HTMLElement; http: HttpTestingController }> {
      TestBed.configureTestingModule({
        imports: [Overview],
        providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
      });
      TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role });
      const http = TestBed.inject(HttpTestingController);
      const fixture = TestBed.createComponent(Overview);
      fixture.detectChanges();
      await settle(fixture);
      if (refusals !== null) {
        const request = http.expectOne('/api/v1/rate-limit-alerts');
        if (refusals === 'error')
          request.flush({ status: 500 }, { status: 500, statusText: 'Server Error' });
        else
          request.flush({
            asOf: '2026-06-10T08:15:00.000Z',
            since: '2026-06-09T08:15:00.000Z',
            refusals,
          });
      }
      http.expectOne('/api/v1/dashboard').flush(FIGURES);
      await settle(fixture);
      return { root: fixture.nativeElement as HTMLElement, http };
    }

    it('shows an administrator each limit hit in the last day, in words', async () => {
      const { root } = await renderAs('admin', [
        {
          kind: 'mutation',
          userId: 'u2',
          memberName: 'Robin',
          minutes: 3,
          lastAt: '2026-06-10T07:41:00.000Z',
        },
        {
          kind: 'auth',
          userId: null,
          memberName: null,
          minutes: 1,
          lastAt: '2026-06-10T06:02:00.000Z',
        },
      ]);
      const alert = root.querySelector('[aria-labelledby="rate-limit-heading"]');
      expect(alert?.getAttribute('role')).toBe('status');
      expect(alert?.textContent).toContain('Requests refused for coming too fast');
      expect(alert?.textContent).toContain(
        'Changes from Robin: refused in 3 minute(s) of the last 24 hours, last at 09:41.',
      );
      expect(alert?.textContent).toContain('Sign-in: refused in 1 minute(s)');
      expect(alert?.textContent).toContain('last at 08:02.');
      // The rest of the overview is there as usual.
      expect(root.textContent).toMatch(/Working now\s*2/);
    });

    it('shows nothing when no limit was hit, or the alert cannot be read', async () => {
      for (const refusals of [[], 'error'] as const) {
        const { root } = await renderAs('admin', refusals === 'error' ? 'error' : []);
        expect(root.querySelector('[aria-labelledby="rate-limit-heading"]')).toBeNull();
        expect(root.textContent).toMatch(/Working now\s*2/);
        TestBed.resetTestingModule();
      }
    });

    it('does not ask for it as a supervisor', async () => {
      const { http } = await renderAs('supervisor', null);
      http.expectNone('/api/v1/rate-limit-alerts');
      // Today's obligations per site are a section of the overview and load once.
      http.expectOne('/api/v1/compliance');
      http.expectOne('/api/v1/missing-sign-rounds');
      http.expectOne('/api/v1/running-pumps');
      http.expectOne('/api/v1/street-reminders');
      http.expectOne('/api/v1/vehicle-tachographs');
      http.expectNone('/api/v1/office-reminders');
      http.expectOne('/api/v1/site-reminders');
      // The ready-to-start count reads today and tomorrow (BC11).
      expect(http.match((r) => r.url.startsWith('/api/v1/ready-check?date='))).toHaveLength(2);
      expect(http.match((r) => r.url.startsWith('/api/v1/compliance?date='))).toHaveLength(2);
      http.verify();
    });
  });

  describe('ready-to-start count', () => {
    async function renderAs(role: 'admin' | 'supervisor', gapsToday: boolean) {
      TestBed.configureTestingModule({
        imports: [Overview],
        providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
      });
      TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role });
      const http = TestBed.inject(HttpTestingController);
      const fixture = TestBed.createComponent(Overview);
      fixture.detectChanges();
      await settle(fixture);
      const today = localToday('Europe/Brussels');
      for (const date of [today, shiftDays(today, 1)]) {
        const planned = gapsToday && date === today;
        http.expectOne(`/api/v1/ready-check?date=${date}`).flush(
          readyAnswer({
            date,
            plan: role === 'admin' ? 'draft' : 'published',
            shifts: planned ? [shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane', date)] : [],
            workers: planned ? [worker('w1', 'Ana (synthetic)', 'unknown')] : [],
            worksites: planned ? [worksite('s1', 'Harbour Lane')] : [],
          }),
        );
        http
          .expectOne(`/api/v1/compliance?date=${date}`)
          .flush(compliance(planned ? [site('s1', 'Harbour Lane', null)] : []));
      }
      await settle(fixture);
      return fixture.nativeElement as HTMLElement;
    }

    it('counts what is not ready, only on days with something, linking a supervisor to Obligations', async () => {
      const root = await renderAs('supervisor', true);
      expect(root.textContent).toContain('Not ready to start yet:');
      const links = [...root.querySelectorAll('a[href*="#ready"]')].map((a) => [
        a.getAttribute('href'),
        a.textContent.trim(),
      ]);
      // Tomorrow has nothing to say, so it is not listed.
      expect(links).toEqual([['/obligations#ready-today', 'Today: 1 gaps and 1 open questions']]);
    });

    it('links an administrator to the Plan page, and says nothing when all is ready', async () => {
      const root = await renderAs('admin', true);
      expect(root.querySelector('a[href="/plan#ready-today"]')).not.toBeNull();
      TestBed.resetTestingModule();
      const clear = await renderAs('admin', false);
      expect(clear.textContent).not.toContain('Not ready to start yet');
    });
  });
});
