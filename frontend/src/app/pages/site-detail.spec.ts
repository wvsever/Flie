import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { SiteDetail } from './site-detail';

const SITE = {
  id: 's1',
  projectId: null,
  label: 'Harbour Lane 12',
  address: '12 Harbour Lane',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  state: 'active',
  version: 1,
};
const CREW = [
  {
    id: 'a1',
    workerId: 'w1',
    worksiteId: 's1',
    siteRole: 'supervisor',
    startsOn: '2026-01-05',
    endsOn: null,
    version: 1,
    workerName: 'Sam Supervisor',
  },
  {
    id: 'a2',
    workerId: 'w2',
    worksiteId: 's1',
    siteRole: 'crew',
    startsOn: '2026-01-05',
    endsOn: null,
    version: 2,
    workerName: 'Kim Roofer',
  },
];

async function render(role: 'admin' | 'supervisor') {
  TestBed.configureTestingModule({
    imports: [SiteDetail],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  TestBed.inject(Session).user.set({ id: 'u', displayName: 'Someone', role });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteDetail);
  fixture.componentRef.setInput('id', 's1');
  fixture.detectChanges();
  http.expectOne('/api/v1/worksites/s1').flush(SITE);
  http.expectOne('/api/v1/worksites/s1/assignments').flush({ assignments: CREW });
  if (role === 'admin') {
    http.expectOne('/api/v1/workers').flush({
      workers: [
        {
          id: 'w2',
          displayName: 'Kim Roofer',
          userId: null,
          active: true,
          version: 1,
          engagements: [],
        },
        {
          id: 'w3',
          displayName: 'Lee Gone',
          userId: null,
          active: false,
          version: 1,
          engagements: [],
        },
      ],
    });
  } else {
    http.expectNone('/api/v1/workers');
  }
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}

describe('SiteDetail', () => {
  it('shows a supervisor the crew read-only, without loading the worker list', async () => {
    const { root } = await render('supervisor');
    expect(root.textContent).toContain('Kim Roofer');
    expect(root.textContent).toContain('Supervisor');
    expect(root.querySelector('#assign-worker')).toBeNull();
    expect(root.querySelector('flie-end-date')).toBeNull();
  });

  it('offers only active workers and sends the assignment', async () => {
    const { root, http, fixture } = await render('admin');
    const select = root.querySelector<HTMLSelectElement>('#assign-worker');
    expect([...(select?.options ?? [])].map((option) => option.textContent.trim())).toEqual([
      '—',
      'Kim Roofer',
    ]);
    if (select === null) throw new Error('missing select');
    select.value = 'w2';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    root.querySelector('#assign-worker')?.closest('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'POST', url: '/api/v1/worksites/s1/assignments' });
    expect(request.request.body).toMatchObject({ workerId: 'w2', siteRole: 'crew' });
    expect((request.request.body as { startsOn: string }).startsOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('ends an assignment on the chosen date with its version', async () => {
    const { root, http, fixture } = await render('admin');
    const endButton = root.querySelector<HTMLButtonElement>(
      'button[aria-label="End assignment for Kim Roofer"]',
    );
    endButton?.click();
    await settle(fixture);
    const date = root.querySelector<HTMLInputElement>('input[type="date"][min="2026-01-05"]');
    if (date === null) throw new Error('missing date');
    date.value = '2026-12-31';
    date.dispatchEvent(new Event('input'));
    await settle(fixture);
    [...root.querySelectorAll<HTMLButtonElement>('.end-date button')]
      .find((button) => button.textContent.trim() === 'End')
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/assignments/a2/end' });
    expect(request.request.body).toEqual({ endsOn: '2026-12-31', version: 2 });
  });

  it('shows the project’s customer visits read-only to a supervisor of a site with a project', async () => {
    TestBed.configureTestingModule({
      imports: [SiteDetail],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Someone', role: 'supervisor' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SiteDetail);
    fixture.componentRef.setInput('id', 's1');
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites/s1').flush({ ...SITE, projectId: 'p1' });
    http.expectOne('/api/v1/worksites/s1/assignments').flush({ assignments: CREW });
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/visits').flush({ visits: [] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('#visits-heading')?.textContent).toContain('Customer visits');
    expect(root.querySelector('#visit-date')).toBeNull();
  });

  it('shows no visits section for a site without a project', async () => {
    const { root, http } = await render('supervisor');
    expect(root.querySelector('flie-project-visits')).toBeNull();
    http.expectNone('/api/v1/projects/null/visits');
  });
});
