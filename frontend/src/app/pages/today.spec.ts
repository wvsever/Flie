import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NO_WORKER_SCREENS, type MyDay, type WorkerScreens } from '../api/models';
import { Session } from '../session/session.service';
import { SignInMethodsService } from '../session/sign-in-methods.service';
import { settle } from '../testing/settle';
import { Today } from './today';

async function render(day: MyDay): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [Today],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  TestBed.inject(Session).user.set({ id: 'u', displayName: 'Robin Worker', role: 'employee' });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Today);
  fixture.detectChanges();
  http.expectOne('/api/v1/me/day').flush(day);
  http.match('/api/v1/health').forEach((request) => {
    request.flush({ status: 'ok' });
  });
  await settle(fixture);
  // The working-time card waits for the day's time before it shows the site and buttons.
  http.match('/api/v1/me/time').forEach((request) => {
    request.flush({ date: day.date, state: 'off', workedTodayMs: 0, sessions: [], events: [] });
  });
  await settle(fixture);
  return fixture.nativeElement as HTMLElement;
}

describe('Today', () => {
  it('shows the single assigned site with its address in the working-time card', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin Worker' },
      assignments: [
        {
          assignmentId: 'a',
          siteRole: 'crew',
          worksite: {
            id: 's',
            label: 'Harbour Lane 12',
            address: '12 Harbour Lane',
            timezone: 'Europe/Brussels',
          },
        },
      ],
    });
    // One crew site: the working-time card names it with its address; no separate site card.
    expect(root.querySelector('#site-heading')).toBeNull();
    const card = root.querySelector('.time-card');
    expect(card?.textContent).toContain('Harbour Lane 12');
    expect(card?.textContent).toContain('12 Harbour Lane');
  });

  it('explains when nothing is planned, without blocking the day', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin' },
      assignments: [],
    });
    expect(root.textContent).toContain('No site is planned for you today');
  });

  it('explains a member without a worker record once, in the working-time card', async () => {
    const root = await render({ date: '2026-11-30', worker: null, assignments: [] });
    expect(root.querySelector('.time-card')?.textContent).toContain(
      'not linked to a worker record',
    );
    expect(root.querySelector('#site-heading')).toBeNull();
    expect(root.textContent.match(/not linked to a worker record/g)).toHaveLength(1);
  });

  it('gives an administrator without a worker record the company, not a time card', async () => {
    TestBed.configureTestingModule({
      imports: [Today],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex Admin', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Today);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/day').flush({ date: '2026-06-10', worker: null, assignments: [] });
    http.match('/api/v1/health').forEach((request) => {
      request.flush({ status: 'ok' });
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    // No working-time card or site card that could only say the account has no worker record.
    expect(root.querySelector('flie-time-card')).toBeNull();
    expect(root.querySelector('[aria-labelledby="site-heading"]')).toBeNull();
    expect(root.querySelector('[aria-labelledby="overview-heading"]')).not.toBeNull();
    const shortcuts = root.querySelector('[aria-labelledby="admin-heading"]');
    expect(
      [...(shortcuts?.querySelectorAll('a') ?? [])].map((a) => a.getAttribute('href')),
    ).toEqual([
      '/people',
      '/workers',
      '/payroll',
      '/vehicles',
      '/official-attendance',
      '/settings',
    ]);
    expect(shortcuts?.textContent).toContain('You have no worker record');
    http
      .match(() => true)
      .forEach((request) => {
        request.flush({});
      });
  });

  it('gives a supervisor today’s obligations per site in the overview, reloaded with it', async () => {
    TestBed.configureTestingModule({
      imports: [Today],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({
      id: 'u',
      displayName: 'Sam Supervisor',
      role: 'supervisor',
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Today);
    fixture.detectChanges();
    const evaluation = (state: string) => ({ obligation: 'ciaw', state, reason: 'x' });
    const compliance = {
      date: '2026-06-10',
      evaluatedAt: '2026-06-10T08:15:00.000Z',
      rules: [],
      sites: [
        {
          worksiteId: 's2',
          worksiteLabel: 'Yard (demo)',
          evaluations: [evaluation('unknown'), evaluation('not-applicable')],
        },
        {
          worksiteId: 's1',
          worksiteLabel: 'Harbour Lane (demo)',
          evaluations: [evaluation('required'), evaluation('unknown'), evaluation('unknown')],
        },
      ],
    };
    http.expectOne('/api/v1/me/day').flush({ date: '2026-06-10', worker: null, assignments: [] });
    http.expectOne('/api/v1/dashboard').flush({
      asOf: '2026-06-10T08:15:00.000Z',
      workingNow: [],
      pendingSites: [],
      awaitingApproval: [],
      awaitingAcceptance: [],
    });
    http.match('/api/v1/health').forEach((request) => {
      request.flush({ status: 'ok' });
    });
    await settle(fixture);
    // The section appears with the figures and then reads today's obligations.
    http.expectOne('/api/v1/compliance').flush(compliance);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const summary = root.querySelector('[aria-labelledby="obligations-today-heading"]');
    // A section of the overview, one line per site in name order, never the whole card.
    expect(summary?.closest('[aria-labelledby="overview-heading"]')).not.toBeNull();
    expect([...(summary?.querySelectorAll('li') ?? [])].map((li) => li.textContent.trim())).toEqual(
      [
        'Harbour Lane (demo) · 1 required, 2 not decided yet',
        'Yard (demo) · 0 required, 1 not decided yet',
      ],
    );
    expect(root.querySelector('flie-compliance-card')).toBeNull();
    expect(root.querySelector('a[href="/obligations"]')).not.toBeNull();

    // Refreshing the overview reloads the obligations too.
    [...root.querySelectorAll<HTMLButtonElement>('button')]
      .find((button) => button.textContent.trim() === 'Refresh')
      ?.click();
    http.expectOne('/api/v1/dashboard');
    http.expectOne('/api/v1/compliance').flush(compliance);
  });

  it('lists each site with its role when someone supervises, beside the working-time card', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin Worker' },
      assignments: [
        {
          assignmentId: 'a',
          siteRole: 'supervisor',
          worksite: {
            id: 's',
            label: 'Harbour Lane 12',
            address: '',
            timezone: 'Europe/Brussels',
          },
        },
        {
          assignmentId: 'b',
          siteRole: 'crew',
          worksite: {
            id: 't',
            label: 'Mill Road 3',
            address: '3 Mill Road',
            timezone: 'Europe/Brussels',
          },
        },
      ],
    });
    const sites = root.querySelector('[aria-labelledby="site-heading"]');
    expect(sites?.querySelector('h2')?.textContent).toContain('Your sites today');
    expect(sites?.querySelectorAll('li')).toHaveLength(2);
    expect(sites?.textContent).toContain('You supervise this site');
    expect(sites?.textContent).toContain('3 Mill Road');
  });

  it('shows no connection row while the service answers, and the work groups in reading order', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin' },
      assignments: [],
    });
    // The row is for trouble only: offline or the service unreachable (health-status.spec.ts).
    expect(root.querySelector('[aria-labelledby="health-heading"]')).toBeNull();
    const groups = [...root.querySelectorAll('.today-own > .col')].map((col) => col.className);
    expect(groups.map((name) => name.split(' ').find((c) => c.startsWith('today-')))).toEqual([
      'today-now',
      'today-work',
      'today-plan',
    ]);
  });

  it('shows a member without a worker record only their status, not the work groups', async () => {
    const root = await render({ date: '2026-11-30', worker: null, assignments: [] });
    expect(root.querySelector('.today-work')).toBeNull();
    expect(root.querySelector('flie-my-schedule')).toBeNull();
  });

  it('asks for the working time only once the day is known, and never without a worker record', async () => {
    async function requestsFor(day: MyDay): Promise<number> {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [Today],
        providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
      });
      TestBed.inject(Session).user.set({ id: 'u', displayName: 'Robin', role: 'employee' });
      const http = TestBed.inject(HttpTestingController);
      const fixture = TestBed.createComponent(Today);
      fixture.detectChanges();
      await settle(fixture);
      // Before today's plan is answered, the card does not ask for the day's time.
      expect(http.match('/api/v1/me/time')).toHaveLength(0);
      http.expectOne('/api/v1/me/day').flush(day);
      await settle(fixture);
      return http.match('/api/v1/me/time').length;
    }
    expect(await requestsFor({ date: '2026-11-30', worker: null, assignments: [] })).toBe(0);
    expect(
      await requestsFor({
        date: '2026-11-30',
        worker: { id: 'w', displayName: 'Robin' },
        assignments: [],
      }),
    ).toBe(1);
  });

  describe('a worker’s cards follow the company’s choices (decision of 6 December 2026)', () => {
    const SITE = {
      assignmentId: 'a',
      siteRole: 'crew' as const,
      worksite: {
        id: 's',
        label: 'Harbour Lane 12',
        address: '12 Harbour Lane',
        timezone: 'Europe/Brussels',
      },
    };
    const ALL_ON: WorkerScreens = {
      expenseReceipts: true,
      timeOff: true,
      snags: true,
      trips: true,
      materials: true,
      signature: true,
    };

    /** Today for a worker, with every request answered: no orders, requests or vehicles. */
    async function worker(over: Partial<MyDay> = {}, development = false) {
      TestBed.configureTestingModule({
        imports: [Today],
        providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
      });
      TestBed.inject(Session).user.set({ id: 'u', displayName: 'Robin', role: 'employee' });
      TestBed.inject(SignInMethodsService).development.set(development);
      const http = TestBed.inject(HttpTestingController);
      const fixture = TestBed.createComponent(Today);
      fixture.detectChanges();
      http.expectOne('/api/v1/me/day').flush({
        date: '2026-11-30',
        worker: { id: 'w', displayName: 'Robin' },
        assignments: [SITE],
        ...over,
      });
      const answers: Record<string, object> = {
        '/api/v1/health': { status: 'ok' },
        '/api/v1/me/time': {
          date: '2026-11-30',
          state: 'off',
          workedTodayMs: 0,
          sessions: [],
          events: [],
        },
        '/api/v1/me/work-orders': { workOrders: [] },
        '/api/v1/me/absence-requests': { requests: [], daysOff: [] },
        '/api/v1/me/vehicles': {
          date: '2026-11-30',
          earliestDate: '2026-11-01',
          vehicles: [
            { id: 'v', label: 'Van 1', plate: null, unit: 'km', lastReading: 1000 },
          ],
        },
        '/api/v1/me/safety-qualifications': { qualifications: [] },
        '/api/v1/me/schedule': { revision: null, shifts: [], changes: [], daysOff: [] },
        '/api/v1/me/crew-messages': { messages: [] },
        '/api/v1/me/site-permits': { permits: [] },
      };
      for (let round = 0; round < 4; round += 1) {
        await settle(fixture);
        // Cards this test is not about keep waiting for their answer, and stay hidden.
        http
          .match((request) => request.url in answers)
          .forEach((request) => {
            request.flush(answers[request.request.url] ?? null);
          });
      }
      await settle(fixture);
      return fixture.nativeElement as HTMLElement;
    }

    const has = (root: HTMLElement, selector: string): boolean =>
      root.querySelector(selector) !== null;

    it('shows none of the extra cards with the defaults, and no empty work-order card', async () => {
      const root = await worker();
      expect(has(root, '#receipt-card-heading')).toBe(false);
      expect(has(root, '#absence-heading')).toBe(false);
      expect(has(root, '#snags-card-heading')).toBe(false);
      expect(has(root, '#trip-heading')).toBe(false);
      expect(has(root, '#my-wo-heading')).toBe(false);
      expect(root.textContent).not.toContain('No work orders for today');
      // Check-in stays one tap: the Start button is there.
      expect(root.querySelector('.time-card .btn-huge')?.textContent).toContain('Start work');
    });

    it('a day cached before the choices existed reads as all off', async () => {
      const root = await worker({ workerScreens: undefined });
      expect(has(root, '#receipt-card-heading')).toBe(false);
      expect(has(root, '#trip-heading')).toBe(false);
    });

    it('shows each extra card once the company switches it on', async () => {
      const root = await worker({
        workerScreens: ALL_ON,
        openSnags: [{ worksiteId: 's', count: 2 }],
      });
      expect(has(root, '#receipt-card-heading')).toBe(true);
      expect(has(root, '#absence-heading')).toBe(true);
      expect(has(root, '#trip-heading')).toBe(true);
      const snags = root.querySelector('[aria-labelledby="snags-card-heading"]');
      expect(snags?.textContent.replace(/\s+/g, ' ')).toContain('Harbour Lane 12 · 2 open');
    });

    it('offers to record a snag on a site without open snags', async () => {
      const root = await worker({ workerScreens: { ...NO_WORKER_SCREENS, snags: true } });
      const snags = root.querySelector('[aria-labelledby="snags-card-heading"]');
      expect(snags?.textContent.replace(/\s+/g, ' ')).toContain('Record snag · Harbour Lane 12');
    });

    it('keeps the way to receipts still to follow with the choice off', async () => {
      const root = await worker({ workerScreens: NO_WORKER_SCREENS, receiptsToFollow: 1 });
      expect(has(root, '#receipt-card-heading')).toBe(true);
    });

    it('puts today’s duties and the official registration right under the time card', async () => {
      const root = await worker();
      const order = [...(root.querySelector('.today-now')?.children ?? [])].map((child) =>
        child.tagName.toLowerCase(),
      );
      expect(order.slice(0, 4)).toEqual([
        'flie-today-sites',
        'flie-time-card',
        'flie-my-duties',
        'flie-official-registration',
      ]);
    });

    it('says the data is synthetic only in a development build or a demo', async () => {
      expect((await worker()).textContent).not.toContain('Development build');
      TestBed.resetTestingModule();
      expect((await worker({}, true)).textContent).toContain(
        'Development build with synthetic data only.',
      );
    });
  });
});
