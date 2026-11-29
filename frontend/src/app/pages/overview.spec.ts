import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { Dashboard } from '../api/models';
import { Session } from '../session/session.service';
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
    expect(root.textContent).toContain('Kim · site not chosen yet · since 08:00');
    expect(root.textContent).toContain('on a break since 07:30');
    expect(root.textContent).toMatch(/Starts without a site\s*1/);
    const links = [...root.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(['/timesheets?week=2026-06-01', '/sites/s1']);
  });

  it('says when there is nothing to do', async () => {
    const { root } = await render({
      ...FIGURES,
      workingNow: [],
      pendingSites: [],
      awaitingApproval: [],
      awaitingAcceptance: [],
    });
    expect(root.textContent).toContain('Nobody is working right now.');
    expect(root.querySelectorAll('li.muted')).toHaveLength(4);
  });

  it('reports a refusal instead of empty figures', async () => {
    const { root } = await render('forbidden');
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.textContent).not.toContain('Working now');
  });
});
