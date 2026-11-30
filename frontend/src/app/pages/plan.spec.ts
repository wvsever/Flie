import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { PlanPage } from './plan';

describe('PlanPage', () => {
  it('publishes based on the revision it showed and reloads', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({ workers: [] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?from='))
      .flush({
        shifts: [],
        absences: [],
        latestRevision: { number: 3, publishedAt: '2026-06-10T08:00:00.000Z' },
        unpublished: true,
      });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Unpublished changes');
    [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Publish')?.click();
    await settle(fixture);
    const publish = http.expectOne('/api/v1/plan/publish');
    expect(publish.request.body).toMatchObject({ basedOn: 3 });
    publish.flush({ revision: { number: 4 }, replayed: false });
    await settle(fixture);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/plan?from='))
      .flush({
        shifts: [],
        absences: [],
        latestRevision: { number: 4, publishedAt: '2026-06-10T09:00:00.000Z' },
        unpublished: false,
      });
    await settle(fixture);
    expect(root.textContent).toContain('Plan published.');
    expect(root.textContent).toContain('Revision 4 published');
  });

  it('shows the week as people by days, with planned hours, and fills the form from a cell', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PlanPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Robin Worker', active: true },
        { id: 'w2', displayName: 'Kim Roofer', active: true },
      ],
    });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
    const request = http.expectOne((r) => r.url.startsWith('/api/v1/plan?from='));
    const monday = new URL(request.request.url, 'http://x').searchParams.get('from') ?? '';
    const shift = (id: string, startsAt: string, endsAt: string) => ({
      id,
      workerId: 'w1',
      workerName: 'Robin Worker',
      worksiteLabel: 'Harbour Lane 12',
      date: monday,
      startsAt,
      endsAt,
      note: '',
    });
    request.flush({
      shifts: [shift('s1', '07:00', '12:00'), shift('s2', '12:30', '16:00')],
      absences: [],
      latestRevision: null,
      unpublished: true,
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const rows = [...root.querySelectorAll('.week-grid tbody tr')];
    expect(rows.map((row) => row.querySelector('th')?.textContent.trim())).toEqual([
      'Kim Roofer',
      'Robin Worker',
    ]);
    expect(rows[1]?.querySelectorAll('.entry')).toHaveLength(2);
    expect(rows[1]?.querySelector('.col-total')?.textContent.trim()).toBe('8:30');
    expect(rows[0]?.querySelector('.col-total')?.textContent.trim()).toBe('–');
    // Robin's Monday is planned, so it offers no shortcut; Kim's Monday does.
    expect(rows[1]?.querySelectorAll('td')[0]?.querySelector('.cell-add')).toBeNull();
    rows[0]?.querySelector<HTMLButtonElement>('td .cell-add')?.click();
    await settle(fixture);
    expect(root.querySelector<HTMLSelectElement>('#plan-worker')?.value).toBe('w2');
    expect(root.querySelector<HTMLInputElement>('#plan-date')?.value).toBe(monday);
  });
});
