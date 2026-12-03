import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { MyDay } from '../api/models';
import { Session } from '../session/session.service';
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

  it('shows the connection in the page header and the work groups in reading order', async () => {
    const root = await render({
      date: '2026-11-30',
      worker: { id: 'w', displayName: 'Robin' },
      assignments: [],
    });
    expect(root.querySelector('.today-header [aria-labelledby="health-heading"]')).not.toBeNull();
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
});
